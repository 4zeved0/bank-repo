import { ArrowUpRight, Users, ShieldCheck, Zap } from "lucide-react";
import { Card } from "../../../components/ui/card";

const FEATURES = [
  {
    Icon: Zap,
    title: "Transferências Rápidas",
    desc: "Envie dinheiro instantaneamente para qualquer banco sem taxas escondidas.",
    theme: {
      text: "text-amber-600",
      bg: "bg-amber-50",
    },
  },
  {
    Icon: Users,
    title: "Gestão de Contas",
    desc: "Controle múltiplas contas e cartões de forma simples e segura.",
    theme: {
      text: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  },
  {
    Icon: ShieldCheck,
    title: "Segurança Total",
    desc: "Tecnologia avançada de criptografia para proteger seus dados e transações.",
    theme: {
      text: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  },
] as const;

export function ExtraSection() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4 mb-16">
        <h3 className="text-4xl font-black text-slate-900 tracking-tighter sm:text-5xl">
          Funcionalidades do <span className="text-indigo-600">MarkBank</span>
        </h3>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg">
          Tudo o que você precisa para uma vida financeira inteligente em um só lugar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {FEATURES.map(({ Icon, title, desc, theme }) => (
          <Card
            key={title}
            className="group relative p-10 flex flex-col items-center text-center gap-6 overflow-hidden border-none bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 active:scale-[0.98]"
          >
            <div
              className={`relative z-10 p-6 rounded-3xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${theme.bg} ${theme.text}`}
            >
              <Icon className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="relative z-10 space-y-3">
              <h4 className="text-2xl font-bold text-slate-900 tracking-tight">
                {title}
              </h4>
              <p className="text-slate-500 leading-relaxed font-medium">
                {desc}
              </p>
            </div>

            <div className="relative z-10 pt-4">
              <button
                type="button"
                className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-indigo-600 opacity-0 translate-y-2 cursor-pointer transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 focus:opacity-100 focus:translate-y-0 outline-hidden"
              >
                Saiba mais
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className="absolute -right-8 -bottom-8 w-32 h-32 bg-slate-50 rounded-full opacity-50 transition-transform duration-700 pointer-events-none group-hover:scale-150"
              aria-hidden="true"
            />
          </Card>
        ))}
      </div>
    </section>
  );
}