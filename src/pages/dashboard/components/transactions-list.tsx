import { Card } from "../../../components/ui/card";
import { useBankStore } from "../../../store/bank.store";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export function TransactionsList() {
  const transactions = useBankStore((s) => s.transactions);

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  yesterday.setHours(14, 30);
  const fakeDate = new Date(2026, 1, 31);

  const defaultTransaction = {
    id: "default-1",
    type: "deposit",
    amount: 1350,
    date: yesterday.toISOString(),
    senderName: "Empresa Fictícia XYZ",
  };

  const allTransactions = [defaultTransaction, ...transactions];

  return (
    <Card className="p-6 rounded-md shadow-md bg-linear-to-r from-slate-900 to-slate-800 text-white">
      <div className="flex justify-between items-center">
        <h3 className="text-sm opacity-80">Transações</h3>
        <span className="text-xs bg-white/10 px-2 py-1 rounded-full">
          {allTransactions.length} itens
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {allTransactions.map((t) => {
          const isDeposit = t.type === "deposit";

          return (
            <div
              key={t.id}
              className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-md ${isDeposit ? "bg-green-500/20" : "bg-red-500/20"
                    }`}
                >
                  {isDeposit ? (
                    <ArrowDownLeft className="w-4 h-4 text-green-400" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-red-400" />
                  )}
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-medium">
                    {isDeposit
                      ? defaultTransaction.senderName || "Entrada"
                      : "Pagamento"}
                  </span>

                  <span className="text-xs text-white/60">
                    {new Date(t.date).toLocaleDateString()} •{" "}
                    {new Date(t.date).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>

              <span
                className={`font-semibold text-sm ${isDeposit ? "text-green-400" : "text-red-400"
                  }`}
              >
                {isDeposit ? "+" : "-"} R$ {t.amount.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}