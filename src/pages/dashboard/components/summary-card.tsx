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
    <Card className="relative overflow-hidden rounded-xl bg-linear-to-r from-blue-600 to-teal-500 text-white shadow-md p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">Resumo do mês</h3>
        <Wallet className="w-5 h-5 text-white/80" />
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm">
            <ArrowUpRight className="w-4 h-4 text-green-200" />
            <span className="opacity-80">Entradas</span>
          </div>
          <span className="font-medium">+ R$ {entries.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-sm">
            <ArrowDownLeft className="w-4 h-4 text-red-200" />
            <span className="opacity-80">Saídas</span>
          </div>
          <span className="font-medium">- R$ {expenses.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-white/20 text-sm">
          <span className="opacity-80">Total</span>
          <span className="font-bold text-lg">R$ {total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-between text-xs opacity-70">
        <span>Atualizado hoje</span>
        <span>{new Date().toLocaleString("pt-BR", { month: "long", year: "numeric" })}</span>
      </div>

      <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
    </Card>
  );
}