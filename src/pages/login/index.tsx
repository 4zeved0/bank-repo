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
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>();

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
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro ao fazer login");
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900">

      <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center gap-8 p-6">

        {/* Card do Login */}
        <Card className="flex-1 w-full max-w-md p-8 space-y-6 border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl rounded-3xl">
          <div className="text-center space-y-3">
            <h1 className="text-3xl font-bold text-white">
              MarkBank
            </h1>
            <p className="text-sm text-zinc-300">
              Faça login para acessar sua conta e explorar funcionalidades exclusivas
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
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-2 rounded-md text-center">
                {formError}
              </div>
            )}

            <Button className="w-full mt-2 hover:bg-indigo-700 transition" disabled={isPending}>
              {isPending ? "Entrando..." : "Entrar"}
            </Button>
          </form>

          <p className="text-center text-xs text-zinc-400">
            © 2026 • Miguel Santos
          </p>
        </Card>

        {/* Lado de propaganda e funcionalidades */}
        <div className="hidden md:flex flex-1 flex-col gap-6">

          {/* Banner 1 */}
          <div className="bg-gradient-to-r from-purple-700 to-indigo-700 p-4 rounded-2xl text-white shadow-xl hover:scale-105 transition">
            <h2 className="text-lg font-semibold">Investimentos Inteligentes</h2>
            <p className="text-sm text-zinc-200">
              Faça seu dinheiro render com nossa carteira de investimentos personalizada.
            </p>
          </div>

          {/* Banner 2 */}
          <div className="bg-gradient-to-r from-pink-600 to-purple-600 p-4 rounded-2xl text-white shadow-xl hover:scale-105 transition">
            <h2 className="text-lg font-semibold">Cartão Premium</h2>
            <p className="text-sm text-zinc-200">
              Benefícios exclusivos, cashback e atendimento VIP para clientes MarkBank.
            </p>
          </div>

          {/* Banner 3 */}
          <div className="bg-gradient-to-r from-indigo-800 to-purple-800 p-4 rounded-2xl text-white shadow-xl hover:scale-105 transition">
            <h2 className="text-lg font-semibold">Transferências Rápidas</h2>
            <p className="text-sm text-zinc-200">
              Envie dinheiro instantaneamente para qualquer banco sem taxas escondidas.
            </p>
          </div>

        </div>
      </div>

      {/* Efeitos de fundo abstratos */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute -top-20 -left-40 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-40 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>
      </div>

    </div>
  );
}