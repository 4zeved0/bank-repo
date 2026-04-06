import { Card } from "../../../components/ui/card";
import { ArrowUpRight, Newspaper } from "lucide-react";

interface NewsItem {
  title: string;
  desc: string;
  tag: string;
  date: string;
  image: string;
}

const MARKET_NEWS: NewsItem[] = [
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
    <section className="space-y-8 py-6" aria-labelledby="news-heading">
      {/* Header da Seção */}
      <header className="flex justify-between items-end px-1">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-600">
            <Newspaper className="w-5 h-5" aria-hidden="true" />
            <h3 id="news-heading" className="text-xl font-black text-slate-900 tracking-tight uppercase">
              Market Insights
            </h3>
          </div>
          <p className="text-sm text-slate-500 font-medium">As últimas do mercado para suas decisões</p>
        </div>
        <button
          type="button"
          className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:bg-indigo-100 transition-colors cursor-pointer bg-indigo-50 px-5 py-2.5 rounded-xl outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Ver todas
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MARKET_NEWS.map((item) => (
          <Card
            key={item.title}
            className="group flex flex-col overflow-hidden rounded-[2.5rem] bg-white border-none shadow-sm hover:shadow-2xl hover:shadow-slate-200/60 transition-all duration-500 cursor-pointer"
          >
            <div className="relative h-52 w-full overflow-hidden">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 bg-white/95 backdrop-blur-md text-slate-900 text-[9px] font-black uppercase tracking-[0.15em] rounded-lg shadow-lg">
                  {item.tag}
                </span>
              </div>
            </div>

            {/* Conteúdo */}
            <div className="p-7 flex flex-col flex-1 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {item.date}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
              </div>

              {/* Footer do Card */}
              <div className="mt-auto pt-5 border-t border-slate-50 flex justify-between items-center">
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">
                  Explorar conteúdo
                </span>
                <div className="w-9 h-9 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center transition-all duration-500 group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}