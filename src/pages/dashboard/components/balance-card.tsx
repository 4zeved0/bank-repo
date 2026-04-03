import { Card } from "../../../components/ui/card";
import { useBankStore } from "../../../store/bank.store";
import { useState } from "react";
import { Eye, EyeOff, ArrowUpRight, ArrowDownLeft } from "lucide-react";

export function BalanceCard() {
  const balance = useBankStore((s) => s.balance);
  const transactions = useBankStore((s) => s.transactions);
  const [showBalance, setShowBalance] = useState(false);

  const income = transactions
    .filter((t) => t.type === "deposit")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "transfer")
    .reduce((sum, t) => sum + t.amount, 0);

  const [integerPart, decimalPart] = balance.toFixed(2).split(".");

  return (
    <Card className="relative overflow-hidden rounded-xl w-full bg-linear-to-r from-purple-600 to-violet-500 text-white shadow-md p-6 space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-sm opacity-80">Saldo disponível</p>
          <h2
            className={`text-4xl font-bold tracking-tight ${showBalance
              ? balance < 0
                ? "text-red-200"
                : "text-white"
              : "text-white/50"
              } flex items-start`}
          >
            {showBalance ? (
              <div className="flex items-start">
                <span className="text-5xl">{integerPart}</span>
                <span className="text-2xl -mt-2 ml-1">,{decimalPart}</span>
              </div>
            ) : (
              "•••••"
            )}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowBalance(!showBalance)}
          className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition cursor-pointer"
        >
          {showBalance ? (
            <EyeOff className="w-5 h-5 text-white" />
          ) : (
            <Eye className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      <div className="flex flex-row lg:flex-col justify-between text-sm space-x-4 lg:space-x-0 lg:space-y-2">
        <div className="flex items-center gap-2">
          <ArrowUpRight className="w-4 h-4 text-green-200" />
          <span className="opacity-80">Entradas</span>
          <span className="font-medium">
            {showBalance ? `R$ ${income.toFixed(2)}` : "••••"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ArrowDownLeft className="w-4 h-4 text-red-200" />
          <span className="opacity-80">Saídas</span>
          <span className="font-medium">
            {showBalance ? `R$ ${expenses.toFixed(2)}` : "••••"}
          </span>
        </div>
      </div>

      <div className="flex justify-between text-xs opacity-70">
        <span>Última atualização: hoje</span>
        <span>Conta principal</span>
      </div>

      <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
    </Card>
  );
}