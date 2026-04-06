import { useMemo } from "react";
import { Card } from "../../../components/ui/card";
import { ArrowUpRight, ArrowDownLeft, Wallet } from "lucide-react";
import { useBankStore } from "../../../store/bank.store";

export function SummaryCard() {
  const transactions = useBankStore((s) => s.transactions);

  const { entries, expenses, total } = useMemo(() => {
    return transactions.reduce(
      (acc, t) => {
        if (t.type === "deposit") {
          acc.entries += t.amount;
        } else if (t.type === "transfer") {
          acc.expenses += t.amount;
        }
        acc.total = acc.entries - acc.expenses;
        return acc;
      },
      { entries: 0, expenses: 0, total: 0 }
    );
  }, [transactions]);

  const formatCurrency = (value: number) =>
    value.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <Card className="relative h-full p-8 flex flex-col justify-between overflow-hidden border-none rounded-4xl bg-linear-to-br from-teal-600 via-teal-700 to-emerald-900 text-white shadow-2xl shadow-teal-900/30 group">

      {/* Header: Status e Ícone */}
      <div className="relative z-10 flex justify-between items-start mb-8">
        <div className="space-y-1">
          <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-teal-200/60">Performance</h3>
          <p className="text-2xl font-bold tracking-tight">Resumo do mês</p>
        </div>
        <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 transition-transform group-hover:scale-110 group-hover:rotate-6">
          <Wallet className="w-6 h-6 text-emerald-300" aria-hidden="true" />
        </div>
      </div>

      {/* Grid de Balanço (Entradas/Saídas) */}
      <div className="relative z-10 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {/* Card de Entradas */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-emerald-500/20 rounded-lg">
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-teal-100/60">Entradas</span>
            </div>
            <span className="text-lg font-bold text-white whitespace-nowrap">
              + R$ {formatCurrency(entries)}
            </span>
          </div>

          {/* Card de Saídas */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-rose-500/20 rounded-lg">
                <ArrowDownLeft className="w-4 h-4 text-rose-400" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-teal-100/60">Saídas</span>
            </div>
            <span className="text-lg font-bold text-white whitespace-nowrap">
              - R$ {formatCurrency(expenses)}
            </span>
          </div>
        </div>

        {/* Saldo Líquido em Destaque */}
        <div className="p-6 rounded-2xl bg-linear-to-r from-white/10 to-transparent border-l-4 border-emerald-400 shadow-inner group/balance">
          <div className="flex justify-between items-end">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-300">Saldo Líquido</span>
              <p className="text-3xl font-black tracking-tighter group-hover/balance:translate-x-1 transition-transform">
                R$ {formatCurrency(total)}
              </p>
            </div>
            <div className="text-right hidden sm:block">
              <span className="text-[9px] font-medium text-teal-200/40 block italic">fechamento</span>
              <span className="text-xs font-bold text-teal-100/80 tracking-tighter">100% seguro</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer: Sincronismo */}
      <footer className="relative z-10 mt-8 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-teal-200/40">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
          <span>Sincronizado</span>
        </div>
        <span className="font-bold">
          {new Date().toLocaleString("pt-BR", { month: "long", year: "numeric" })}
        </span>
      </footer>

      {/* Camadas Decorativas (Ambient Light) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-emerald-400/20 rounded-full blur-[80px]" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-teal-300/10 rounded-full blur-[100px]" />
      </div>
    </Card>
  );
}