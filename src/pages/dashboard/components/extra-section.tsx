import { ArrowUpRight, Users, ShieldCheck, Zap } from "lucide-react";
import { Card } from "../../../components/ui/card";

export function ExtraSection() {
  const features = [
    {
      icon: Zap,
      title: "Transferências Rápidas",
      desc: "Envie dinheiro instantaneamente para qualquer banco sem taxas escondidas.",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      icon: Users,
      title: "Gestão de Contas",
      desc: "Controle múltiplas contas e cartões de forma simples e segura.",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      icon: ShieldCheck,
      title: "Segurança Total",
      desc: "Tecnologia avançada de criptografia para proteger seus dados e transações.",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="text-center space-y-4 mb-16">
        <h3 className="text-4xl font-black text-slate-900 tracking-tighter sm:text-5xl">
          Funcionalidades do <span className="text-indigo-600">MarkBank</span>
        </h3>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg">
          Tudo o que você precisa para uma vida financeira inteligente em um só lugar.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {features.map((f, i) => (
          <Card
            key={i}
            className="group p-10 flex flex-col items-center text-center gap-6 border-none shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 rounded-[2.5rem] bg-white relative overflow-hidden active:scale-[0.98]"
          >
            <div className={`relative z-10 p-6 rounded-3xl ${f.bg} ${f.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
              <f.icon className="w-8 h-8" />
            </div>

            <div className="relative z-10 space-y-3">
              <h4 className="text-2xl font-bold text-slate-900 tracking-tight">
                {f.title}
              </h4>
              <p className="text-slate-500 leading-relaxed font-medium">
                {f.desc}
              </p>
            </div>

            <div className="relative z-10 pt-4">
              <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-indigo-600 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 cursor-pointer">
                Saiba mais
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-slate-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700" />
          </Card>
        ))}
      </div>
    </section>
  );
}