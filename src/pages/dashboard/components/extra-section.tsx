import { ArrowUpRight, Users, Info } from "lucide-react";
import { Card } from "../../../components/ui/card";

export function ExtraSection() {
  const features = [
    {
      icon: ArrowUpRight,
      title: "Transferências Rápidas",
      desc: "Envie dinheiro instantaneamente para qualquer banco sem taxas escondidas.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Users,
      title: "Gestão de Contas",
      desc: "Controle múltiplas contas e cartões de forma simples e segura.",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Info,
      title: "Segurança Total",
      desc: "Tecnologia avançada de criptografia para proteger seus dados e transações.",
      color: "bg-blue-100 text-blue-600",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
        Funcionalidades do <span className="text-(--primary)">MarkBank</span>
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <Card
            key={i}
            className="p-8 flex flex-col items-center gap-6 border-0 shadow-md hover:shadow-xl transition-transform duration-300 rounded-2xl hover:-translate-y-1 bg-white"
          >
            <div className={`p-4 rounded-full ${f.color} mb-3`}>
              <f.icon className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-semibold text-gray-900">{f.title}</h4>
            <p className="text-gray-500 text-base text-center">{f.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}