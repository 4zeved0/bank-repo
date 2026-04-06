import { useMemo } from "react";
import { Card } from "../../../components/ui/card";
import { CreditCard, CalendarDays, ArrowRight } from "lucide-react";

interface InvoiceCardProps {
  limit?: number;
  used?: number;
  dueDateDays?: number;
  cardType?: string;
}

export function InvoiceCard({
  limit = 5000,
  used = 1284.90,
  dueDateDays = 10,
  cardType = "Mastercard Platinum"
}: InvoiceCardProps) {

  const { available, percentage, isCritical } = useMemo(() => {
    const calcPercentage = (used / limit) * 100;
    return {
      available: limit - used,
      percentage: Math.min(calcPercentage, 100),
      isCritical: calcPercentage > 85
    };
  }, [limit, used]);

  return (
    <Card className="relative h-full p-8 flex flex-col justify-between overflow-hidden border-none rounded-4xl bg-linear-to-br from-rose-500 to-rose-600 text-white shadow-2xl shadow-rose-200/50 transition-all duration-500 hover:scale-[1.01]">

      <div className="relative z-10 flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
            <CreditCard className="w-5 h-5 text-rose-100" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <h3 className="text-sm font-black uppercase tracking-widest text-rose-100/80">Fatura</h3>
            <p className="text-[10px] font-medium text-rose-100/60 mt-0.5">{cardType}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-700/30 backdrop-blur-sm rounded-full border border-white/10">
          <CalendarDays className="w-3 h-3 text-rose-200" />
          <span className="text-[10px] font-bold uppercase tracking-tight text-rose-100">
            Vence em {dueDateDays} dias
          </span>
        </div>
      </div>

      <div className="relative z-10 my-8">
        <span className="text-xs font-bold text-rose-200/80 uppercase tracking-tighter">Valor total</span>
        <h2 className="text-4xl font-black tracking-tighter mt-1 drop-shadow-sm">
          R$ {used.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </h2>
      </div>

      <div className="relative z-10 space-y-5">
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-rose-100/70">
            <span>Limite Utilizado</span>
            <span className={isCritical ? "text-rose-200 animate-pulse" : ""}>
              {percentage.toFixed(0)}%
            </span>
          </div>

          <div className="h-2 w-full bg-rose-900/20 rounded-full overflow-hidden border border-white/5 backdrop-blur-sm">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,255,255,0.4)] ${isCritical ? "bg-amber-300" : "bg-white"
                }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between items-center gap-4">
          <div className="flex flex-col min-w-fit">
            <span className="text-[10px] text-rose-200/60 font-black uppercase tracking-wider">Disponível</span>
            <span className="text-sm font-bold text-white">
              R$ {available.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>

          <button className="flex-1 max-w-35 flex items-center justify-center gap-2 bg-white text-rose-600 px-4 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-50 transition-all shadow-xl active:scale-95 cursor-pointer">
            Pagar
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-4xl">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-rose-400/20 rounded-full blur-3xl" />
      </div>
    </Card>
  );
}