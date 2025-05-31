import { useAuth } from '@/hooks/use-auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Redirect } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form } from '@/components/ui/form';

const loginSchema = z.object({
  username: z.string().min(1, { message: 'Имя пользователя обязательно' }),
  password: z.string().min(1, { message: 'Пароль обязателен' }),
});

// Закомментировал схему регистрации, но оставил её для возможного использования в будущем
const registerSchema = z.object({
  username: z.string().min(3, { message: 'Имя пользователя должно содержать минимум 3 символа' }),
  email: z.string().email({ message: 'Введите корректный email' }),
  password: z.string().min(6, { message: 'Пароль должен содержать минимум 6 символов' }),
  confirmPassword: z.string().min(1, { message: 'Подтверждение пароля обязательно' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Пароли не совпадают",
  path: ["confirmPassword"],
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AuthPage() {
  // Закомментировал управление активной вкладкой, т.к. теперь она всегда "login"
  // const [activeTab, setActiveTab] = useState<string>('login');
  const { user, loginMutation, registerMutation } = useAuth();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onLoginSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values);
  };

  // Перенаправляем на главную страницу, если пользователь уже вошел
  if (user) {
    return <Redirect to="/" />;
  }

  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="min-w-[600px] p-8 lg:p-12">
          <h1 className="text-3xl font-bold text-primary mb-4">Система учёта</h1>
          <p className="text-neutral-600 mb-8">
            Войдите в систему.
          </p>

          <Card>
            <CardHeader>
              <CardTitle>Вход в систему</CardTitle>
              <CardDescription>
                Введите ваши учетные данные для входа
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                  <div className="mb-4">
                    <Label htmlFor="username">Имя пользователя или email</Label>
                    <Input 
                      id="username"
                      placeholder="Введите имя пользователя или email" 
                      value={loginForm.watch("username")}
                      onChange={(e) => loginForm.setValue("username", e.target.value)}
                    />
                    {loginForm.formState.errors.username && (
                      <p className="text-red-500 text-sm mt-1">{loginForm.formState.errors.username.message}</p>
                    )}
                  </div>
                  
                  <div className="mb-4">
                    <Label htmlFor="password">Пароль</Label>
                    <Input 
                      id="password"
                      type="password" 
                      placeholder="Введите пароль" 
                      value={loginForm.watch("password")}
                      onChange={(e) => loginForm.setValue("password", e.target.value)}
                    />
                    {loginForm.formState.errors.password && (
                      <p className="text-red-500 text-sm mt-1">{loginForm.formState.errors.password.message}</p>
                    )}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending ? 'Вход...' : 'Войти'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}