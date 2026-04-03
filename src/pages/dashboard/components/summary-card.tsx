import { Card } from "../../../components/ui/card";
import { ArrowUpRight, ArrowDownLeft, Wallet } from "lucide-react";
import { useBankStore } from "../../../store/bank.store";

export function SummaryCard() {
  const { transactions } = useBankStore();

  const entries = transactions
    .filter((t) => t.type === "deposit")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "transfer")
    .reduce((sum, t) => sum + t.amount, 0);

  const total = entries - expenses;

  return (
    <Card className="relative overflow-hidden rounded-4xl bg-linear-to-br from-teal-600 via-teal-700 to-emerald-900 text-white border-none shadow-2xl shadow-teal-900/20 p-8">

      <div className="relative z-10 flex justify-between items-start mb-8">
        <div className="space-y-1">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-teal-200/70">Performance</h3>
          <p className="text-2xl font-bold tracking-tight">Resumo do mês</p>
        </div>
        <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
          <Wallet className="w-6 h-6 text-emerald-300" />
        </div>
      </div>

      <div className="relative z-10 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-emerald-500/20 rounded-lg">
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-100/60">Entradas</span>
            </div>
            <span className="text-lg font-bold text-white">
              + R$ {entries.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-rose-500/20 rounded-lg">
                <ArrowDownLeft className="w-4 h-4 text-rose-400" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-100/60">Saídas</span>
            </div>
            <span className="text-lg font-bold text-white">
              - R$ {expenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-linear-to-r from-white/10 to-transparent border-l-4 border-emerald-400 shadow-inner">
          <div className="flex justify-between items-end">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-emerald-300">Saldo Líquido</span>
              <p className="text-3xl font-black tracking-tighter">
                R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-medium text-teal-200/50 block italic">fechamento</span>
              <span className="text-xs font-bold text-teal-100">100% seguro</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-teal-200/40">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span>Sincronizado</span>
        </div>
        <span>{new Date().toLocaleString("pt-BR", { month: "long", year: "numeric" })}</span>
      </div>

      <div className="absolute -right-16 -top-16 w-64 h-64 bg-emerald-400/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-teal-300/10 rounded-full blur-[100px] pointer-events-none" />
    </Card>
  );
}