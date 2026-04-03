import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../hooks/useAuth";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useState } from "react";
import { LayoutDashboard, Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();
  const { mutateAsync, isPending } = useLogin();
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");

  const formError = errors.email?.message || errors.password?.message || error;

  async function onSubmit(data: LoginFormData) {
    try {
      setError("");
      await mutateAsync(data);
      navigate("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Credenciais inválidas");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 relative overflow-hidden font-sans text-slate-900">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500 opacity-10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500 opacity-10 rounded-full blur-3xl" />
      </div>

      <Card className="w-full max-w-110 p-10 border-none relative z-10">
        <div className="text-center space-y-6 mb-10">
          <div className="flex justify-center">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 rotate-3 hover:rotate-0 transition-transform duration-500">
              <LayoutDashboard className="w-8 h-8 text-white" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tighter">
              Acesse o <span className="text-indigo-600">MarkBank</span>
            </h1>
            <p className="text-slate-500 font-medium text-sm tracking-tight">
              A inteligência financeira que você merece.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-1.5">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
              <Input
                placeholder="Seu melhor email"
                className="h-14 pl-11 pr-4 bg-slate-100/50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium text-slate-900"
                {...register("email", { required: "O email é obrigatório" })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
              <Input
                type="password"
                placeholder="Sua senha secreta"
                className="h-14 pl-11 pr-4 bg-slate-100/50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium text-slate-900"
                {...register("password", { required: "A senha é obrigatória" })}
              />
            </div>
            <div className="flex justify-end px-1">
              <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer">
                Esqueceu a senha?
              </button>
            </div>
          </div>

          {formError && (
            <div className="flex items-center gap-2 p-4 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold rounded-2xl">
              <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
              {formError}
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-14 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 hover:shadow-lg shadow-indigo-200 transition-all active:scale-95 cursor-pointer disabled:opacity-70"
            disabled={isPending}
          >
            {isPending ? "Validando..." : (
              <span className="flex items-center gap-2">
                Acessar conta <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </Button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-50 text-center">
          <p className="text-sm text-slate-500 font-medium">
            Ainda não é Mark?{" "}
            <button className="text-indigo-600 font-black hover:underline cursor-pointer">
              Abra sua conta
            </button>
          </p>
        </div>

        <div className="mt-8 flex justify-center items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-300">
          <ShieldCheck className="w-3 h-3" />
          Conexão Segura 256-bit
        </div>
      </Card>

      <footer className="absolute bottom-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
        © 2026 • MarkBank por Miguel Santos
      </footer>
    </div>
  );
}