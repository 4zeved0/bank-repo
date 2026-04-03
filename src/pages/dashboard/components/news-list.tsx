import { Card } from "../../../components/ui/card";
import { ArrowUpRight, Newspaper } from "lucide-react";

const news = [
  {
    title: "Selic pode cair este mês",
    desc: "Economistas apontam redução da taxa básica com impacto no crédito e consumo nacional.",
    tag: "Economia",
    date: "02 Abr 2026",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "PIX bate recorde no Brasil",
    desc: "Sistema ultrapassa bilhões em transações e cresce exponencialmente entre grandes empresas.",
    tag: "Finanças",
    date: "01 Abr 2026",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dólar recua no mercado",
    desc: "Moeda sofre impacto de cenário externo favorável e novas decisões políticas locais.",
    tag: "Mercado",
    date: "31 Mar 2026",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
  },
];

export function NewsList() {
  return (
    <div className="space-y-8 py-4">
      <div className="flex justify-between items-end px-1">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-600">
            <Newspaper className="w-5 h-5" />
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Market Insights</h3>
          </div>
          <p className="text-sm text-slate-500 font-medium">As últimas do mercado para suas decisões</p>
        </div>
        <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer bg-indigo-50 px-4 py-2 rounded-xl">
          Ver todas
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {news.map((item, i) => (
          <Card
            key={i}
            className="group overflow-hidden rounded-4xl bg-white border-none shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 cursor-pointer flex flex-col"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 rounded-4xl"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent opacity-60 rounded-4xl" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-sm">
                  {item.tag}
                </span>
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{item.date}</span>
              </div>

              <h4 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors mb-2">
                {item.title}
              </h4>

              <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-6">
                {item.desc}
              </p>

              <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-50">
                <span className="text-xs font-black text-indigo-600 uppercase tracking-wider">
                  Explorar
                </span>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}