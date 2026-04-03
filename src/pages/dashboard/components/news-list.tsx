import { Card } from "../../../components/ui/card";
import { ArrowUpRight } from "lucide-react";

const news = [
  {
    title: "Selic pode cair este mês",
    desc: "Economistas apontam redução da taxa básica com impacto no crédito e consumo",
    tag: "Economia",
    date: "02 Abr 2026",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "PIX bate recorde no Brasil",
    desc: "Sistema ultrapassa bilhões em transações e cresce entre empresas",
    tag: "Finanças",
    date: "01 Abr 2026",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dólar recua no mercado",
    desc: "Moeda sofre impacto de cenário externo e decisões políticas",
    tag: "Mercado",
    date: "31 Mar 2026",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
  },
];

export function NewsList() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">
          Notícias financeiras
        </h3>
        <span className="text-sm text-gray-500">
          Atualizado hoje
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {news.map((item, i) => (
          <Card
            key={i}
            className="group overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100 transition-transform duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer"
          >
            <div className="relative h-48 overflow-hidden rounded-t-xl">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent rounded-t-xl" />
              <span className="absolute top-3 left-3 text-[10px] bg-white/80 text-gray-900 px-2 py-1 rounded-md font-semibold">
                {item.tag}
              </span>
            </div>

            <div className="p-4 flex flex-col justify-between h-40">
              <div className="space-y-1">
                <span className="text-xs text-gray-400">{item.date}</span>
                <h4 className="text-base font-semibold text-gray-900 group-hover:text-violet-700 transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {item.desc}
                </p>
              </div>

              <div className="flex justify-between items-center mt-3">
                <span className="text-sm text-violet-700 font-medium">
                  Ler mais
                </span>
                <ArrowUpRight className="w-4 h-4 text-violet-700 opacity-80 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}