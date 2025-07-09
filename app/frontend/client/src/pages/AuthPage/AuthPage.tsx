import { useAuth } from "@/hooks/use-auth";
import { Redirect } from "wouter";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginDescription } from "@/components/LoginDescription/LoginDescription";
import { LoginForm } from "@/components/LoginForm/LoginForm";

export default function AuthPage() {
  const { user, isLoading } = useAuth();
  // Перенаправляем на главную страницу, если пользователь уже вошел
  if (user) {
    return <Redirect to="/home" />;
  }

  return (
    <div
      className={`flex items-center justify-center  ${
        isLoading ? " hidden" : ""
      }`}
    >
      <div className="relative flex w-full max-w-7.5xl bg-white rounded-xl">
        <div className="w-[1340px] h-[420px] rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.1)]">
          <div className="min-w-[600px] lg:w-1/3 p-8 lg:p-12 ">
            <Card>
              <CardHeader>
                <CardTitle>Вход</CardTitle>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </Card>
          </div>
        </div>
        <LoginDescription />
      </div>
    </div>
  );
}
