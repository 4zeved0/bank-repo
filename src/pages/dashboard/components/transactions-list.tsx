import { Card } from "../../../components/ui/card";
import { useBankStore } from "../../../store/bank.store";

export function TransactionsList() {
  const transactions = useBankStore((s) => s.transactions);

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  yesterday.setHours(14, 30);

  const defaultTransaction = {
    id: "default-1",
    type: "deposit",
    amount: 1000,
    date: yesterday.toISOString(),
    senderName: "Empresa Fictícia XYZ", // adiciona o remetente
  };

  const allTransactions = [defaultTransaction, ...transactions];

  return (
    <Card className="p-5 rounded-md bg-white shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Transações</h3>

      {allTransactions.length === 0 && (
        <p className="text-sm text-gray-500">Nenhuma transação ainda</p>
      )}

      <div className="space-y-3">
        {allTransactions.map((t) => {
          const isDeposit = t.type === "deposit";

          return (
            <div
              key={t.id}
              className="flex justify-between items-center p-4 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:scale-[1.01] transition-all"
            >
              <div className="flex flex-col">
                <span className="text-sm text-gray-700 capitalize">{t.type}</span>
                <span className="text-xs text-gray-500">
                  {new Date(t.date).toLocaleString()}
                </span>

                {isDeposit && "senderName" in t && (
                  <span className="text-xs text-gray-500">
                    Recebido de: {t.senderName}
                  </span>
                )}

                {!isDeposit && "recipientName" in t && (
                  <span className="text-xs text-gray-500">
                    Enviado para: {t.recipientName}
                  </span>
                )}
              </div>

              <span
                className={`font-semibold text-lg md:text-start text-end ${isDeposit ? "text-green-500" : "text-red-500"}`}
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