import { createContext, ReactNode, useContext, useState } from "react";
import {
  useQuery,
  useMutation,
  UseMutationResult,
} from "@tanstack/react-query";
import { getQueryFn, apiRequest, queryClient } from "../lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from 'wouter';

interface UserReponse {
  status: string;
  data: User;
}

interface User {
  id: number;
  username: string;
  user?: string;
  email: string;
  roles: string[];
}

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
  loginMutation: UseMutationResult<UserReponse, Error, LoginData>;
  logoutMutation: UseMutationResult<void, Error, void>;
  registerMutation: UseMutationResult<UserReponse, Error, RegisterData>;
};

type LoginData = {
  username: string;
  password: string;
};

type RegisterData = {
  username: string;
  email: string;
  password: string;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);
  const {
    data: user,
    error,
    isLoading,
  } = useQuery<UserReponse | undefined, Error>({
    queryKey: ['/api/user'],
    queryFn: getQueryFn({ on401: "returnNull" }),
  }, queryClient);

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginData) => {
      setLoading(true);
      
      const res = await apiRequest("POST", "/api/login", credentials);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Ошибка входа");
      }
      const data = await res.json();
      return data;
    },
    onSuccess: (user: UserReponse) => {
      setLoading(false);

      queryClient.setQueryData(['/api/user'], user);
      toast({
        title: "Успешный вход",
        description: `Добро пожаловать, ${user.data.username}!`,
      });
      // После входа перенаправляем на страницу административной панели
      navigate('/home');
    },
    onError: (error: Error) => {
      setLoading(false);

      toast({
        title: "Ошибка входа",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (userData: RegisterData) => {
      const res = await apiRequest("POST", "/api/register", userData);
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Ошибка регистрации");
      }
      const data = await res.json();
      return data.data;
    },
    onSuccess: (user: UserReponse) => {
      queryClient.setQueryData(['/api/user'], user);
      toast({
        title: "Успешная регистрация",
        description: "Ваш аккаунт был успешно создан",
      });
      // После регистрации перенаправляем на страницу административной панели
      navigate('/home');
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка регистрации",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      setLoading(true);

      await apiRequest("GET", "/api/logout");
    },
    onSuccess: () => {
      setLoading(false);

      queryClient.setQueryData(['/api/user'], null);
      toast({
        title: "Выход из системы",
        description: "Вы успешно вышли из системы",
      });
      // После выхода перенаправляем на главную страницу
      navigate('/');
    },
    onError: (error: Error) => {
      setLoading(false);

      toast({
        title: "Ошибка при выходе",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return (
    <AuthContext.Provider
      value={{
        user: user ? user.data : null,
        isLoading: isLoading || loading,
        error: error,
        loginMutation,
        logoutMutation,
        registerMutation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}