import { useAuth } from "@/hooks/use-auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form } from "@/components/ui/form";

const loginSchema = z.object({
  username: z.string().min(1, { message: "Имя пользователя обязательно" }),
  password: z.string().min(1, { message: "Пароль обязателен" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginForm = () => {
  const { loginMutation } = useAuth();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onLoginSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values);
  };

  return (
    <Form {...loginForm}>
      <form
        onSubmit={loginForm.handleSubmit(onLoginSubmit)}
        className="space-y-4 mt-2"
      >
        <div className="mb-4 h-[70px]">
          <Input
            id="username"
            className="h-12"
            placeholder="Введите имя пользователя или email"
            value={loginForm.watch("username")}
            onChange={(e) =>
              loginForm.setValue("username", e.target.value, {
                shouldValidate: true,
              })
            }
          />
          {loginForm.formState.errors.username && (
            <p className="text-red-500 text-sm mt-1">
              {loginForm.formState.errors.username.message}
            </p>
          )}
        </div>

        <div className="mb-4 h-[70px]">
          <Input
            className="h-12"
            id="password"
            type="password"
            placeholder="Введите пароль"
            value={loginForm.watch("password")}
            onChange={(e) =>
              loginForm.setValue("password", e.target.value, {
                shouldValidate: true,
              })
            }
          />
          {loginForm.formState.errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {loginForm.formState.errors.password.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full bg-green-800 hover:bg-green-800/90"
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? "Вход..." : "Войти"}
        </Button>
      </form>
    </Form>
  );
};
