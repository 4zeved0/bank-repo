import { Card } from "../../../components/ui/card";
import { CreditCard, CalendarDays, ArrowRight } from "lucide-react";

export function InvoiceCard() {
  const limit = 5000;
  const used = 1284.90;
  const available = limit - used;
  const percentage = (used / limit) * 100;

  return (
    <Card className="relative overflow-hiddenrounded-4xl bg-linear-to-br from-rose-500 to-rose-600 text-white border-none shadow-2xl shadow-rose-200 p-8 flex flex-col justify-between h-full rounded-4xl">

      <div className="relative z-10 flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
            <CreditCard className="w-5 h-5 text-rose-100" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-rose-100/80 leading-none">Fatura</h3>
            <p className="text-xs font-medium text-rose-100/60 mt-1">Mastercard Platinum</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-700/30 backdrop-blur-sm rounded-full border border-white/10">
          <CalendarDays className="w-3 h-3 text-rose-200" />
          <span className="text-[10px] font-bold uppercase tracking-tight text-rose-100">
            Vence em 10 dias
          </span>
        </div>
      </div>

      <div className="relative z-10 my-6">
        <span className="text-xs font-bold text-rose-200/80 uppercase tracking-tighter">Valor total</span>
        <h2 className="text-4xl font-black tracking-tighter mt-1">
          R$ {used.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </h2>
      </div>

      <div className="relative z-10 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-rose-100/70">
            <span>Limite Utilizado</span>
            <span>{percentage.toFixed(0)}%</span>
          </div>
          <div className="h-2 w-full bg-rose-900/20 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-1000"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between items-center text-xs">
          <div className="flex flex-col">
            <span className="text-rose-200/60 font-medium">Disponível</span>
            <span className="font-bold text-white">R$ {available.toLocaleString('pt-BR')}</span>
          </div>
          <button className="flex items-center gap-2 bg-white text-rose-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-50 transition-all shadow-lg active:scale-95 cursor-pointer">
            Pagar
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-rose-400/20 rounded-full blur-3xl pointer-events-none" />
    </Card>
  );
}