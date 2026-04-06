import { Card } from "../../../components/ui/card";
import { useBankStore } from "../../../store/bank.store";
import { useMemo, useState } from "react";
import { Eye, EyeOff, ArrowUpRight, ArrowDownLeft, Sparkles } from "lucide-react";

export function BalanceCard() {
  const balance = useBankStore((s) => s.balance);
  const transactions = useBankStore((s) => s.transactions);
  const [showBalance, setShowBalance] = useState(false);

  const income = useMemo(() =>
    transactions.filter(t => t.type === "deposit").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const expenses = useMemo(() =>
    transactions.filter(t => t.type === "transfer").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const [integerPart, decimalPart] = Math.abs(balance).toFixed(2).split(".");

  return (
    <Card className="relative overflow-hidden rounded-4xl w-full bg-linear-to-br from-indigo-600 via-violet-600 to-purple-700 text-white shadow-2xl shadow-indigo-200 border-none p-8 h-full flex flex-col justify-between group">

      <div className="relative z-10 flex justify-between items-start">
        <div className="space-y-2">
          <div className="flex items-center gap-2 opacity-80">
            <Sparkles className="w-4 h-4 text-indigo-200" />
            <p className="text-xs font-black uppercase tracking-[0.2em]">Saldo Total</p>
          </div>

          <div className="flex items-baseline">
            <span className="text-2xl font-medium mr-2 opacity-70 mb-8">R$</span>
            <h2 className={`text-6xl font-black tracking-tighter transition-all duration-500 ${showBalance ? "blur-0" : "blur-md opacity-40 select-none"
              }`}>
              {showBalance ? (
                <>
                  {balance < 0 && "-"}
                  {integerPart}
                  <span className="text-2xl opacity-60">,{decimalPart}</span>
                </>
              ) : (
                "88.888"
              )}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowBalance(!showBalance)}
          className="p-4 rounded-2xl bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/10 transition-all active:scale-90 cursor-pointer"
        >
          {showBalance ? (
            <EyeOff className="w-5 h-5 text-white" />
          ) : (
            <Eye className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1 bg-emerald-400/20 rounded-md">
              <ArrowUpRight className="w-3 h-3 text-emerald-300" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-100/60">Ganhos</span>
          </div>
          <p className={`font-bold text-lg tracking-tight transition-all ${!showBalance && "blur-sm opacity-50"}`}>
            {showBalance ? `R$ ${income.toLocaleString()}` : "••••••"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-1">
            <div className="p-1 bg-rose-400/20 rounded-md">
              <ArrowDownLeft className="w-3 h-3 text-rose-300" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-100/60">Gastos</span>
          </div>
          <p className={`font-bold text-lg tracking-tight transition-all ${!showBalance && "blur-sm opacity-50"}`}>
            {showBalance ? `R$ ${expenses.toLocaleString()}` : "••••••"}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex justify-between items-center pt-2 text-[10px] font-bold uppercase tracking-widest text-indigo-200/50">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          Atualizado agora
        </span>
        <span className="bg-white/10 px-2 py-0.5 rounded-md">Conta Corrente</span>
      </div>

      <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-white/20 transition-all duration-700" />
      <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-indigo-400/20 rounded-full blur-[80px] pointer-events-none" />
    </Card>
  );
}