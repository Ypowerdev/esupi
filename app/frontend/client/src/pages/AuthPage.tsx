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

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AuthPage() {
  const { user, loginMutation, isLoading } = useAuth();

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
    return <Redirect to="/home" />;
  }

  return (
    <div className={`flex items-center justify-center${isLoading ? ' hidden' : ''}`}>
      <div className="flex w-full max-w-6xl bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="min-w-[600px] lg:w-1/2 p-8 lg:p-12">
          <h1 className="text-3xl font-bold text-black-500 mb-4">Система учёта</h1>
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
                    className="w-full bg-sky-700 hover:bg-sky-800" 
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending ? 'Вход...' : 'Войти'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="hidden lg:block lg:w-1/2 bg-sky-700 p-12 text-white">
          <div className="h-full flex flex-col justify-center">
            <h2 className="text-4xl font-bold mb-6">Система учёта исследований на полиграфе</h2>
            <p className="text-lg mb-8">
              Эффективный инструмент для планирования, учёта и анализа результатов полиграфных исследований.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="h-6 w-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Единый календарь для всех ролей</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Управление кандидатами и записями по слотам</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Все необходимые роли для полного цикла</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Учёт результатов и заключений</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}