import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../hooks/useAuth";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useState } from "react";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();
  const { mutateAsync, isPending } = useLogin();
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");

  const formError =
    typeof errors.email?.message === "string"
      ? errors.email.message
      : typeof errors.password?.message === "string"
        ? errors.password.message
        : error;

  async function onSubmit(data: LoginFormData) {
    try {
      setError("");
      await mutateAsync(data);
      navigate("/dashboard");
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Erro ao fazer login");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md p-10 space-y-6 ">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-800">Bem-vindo ao <span className="text-(--primary)">MarkBank</span></h1>
          <p className="text-sm text-gray-500">
            Faça login para acessar sua conta
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            placeholder="Email"
            {...register("email", { required: "Preencha o email" })}
          />
          <Input
            type="password"
            placeholder="Senha"
            {...register("password", { required: "Preencha a senha" })}
          />

          {formError && (
            <div className="text-sm text-red-500 bg-red-50 border border-red-100 p-2 rounded-md text-center">
              {formError}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-(--primary) text-white hover:brightness-90 cursor-pointer
             transition"
            disabled={isPending}
          >
            {isPending ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <p className="text-center text-xs text-gray-400">
          © 2026 • Miguel Santos
        </p>
      </Card>
    </div>
  );
}