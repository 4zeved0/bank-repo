import { cn } from "../../../app/libs/utils";
import { Card } from "../../../components/ui/card";
import { useBankStore } from "../../../store/bank.store";
import { ArrowDownLeft, ArrowUpRight, ReceiptText } from "lucide-react";

export function TransactionsList() {
  const transactions = useBankStore((s) => s.transactions);

  const defaultTransaction = {
    id: "default-1",
    type: "deposit",
    amount: 1350,
    date: new Date(2026, 1, 22, 14, 30).toISOString(),
    senderName: "Empresa Fictícia XYZ",
  };

  const allTransactions = [defaultTransaction, ...transactions];

  return (
    <Card className="p-8 rounded-4xl shadow-2xl bg-slate-950 border-none text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <ReceiptText className="w-24 h-24" />
      </div>

      <div className="relative flex justify-between items-end mb-8">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">Transações</h3>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest mt-1">Histórico recente</p>
        </div>
        <span className="text-[10px] font-black bg-indigo-500 px-3 py-1 rounded-full uppercase">
          {allTransactions.length} Itens
        </span>
      </div>

      <div className="relative space-y-4">
        {allTransactions.map((t) => {
          const isDeposit = t.type === "deposit";
          const date = new Date(t.date);

          return (
            <div
              key={t.id}
              className="group flex justify-between items-center p-4 rounded-2xl bg-white/3
              border border-white/5 hover:bg-white/8 hover:border-white/10 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "p-3 rounded-xl transition-transform group-hover:scale-110",
                    isDeposit ? "bg-emerald-500/10" : "bg-rose-500/10"
                  )}
                >
                  {isDeposit ? (
                    <ArrowDownLeft className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-rose-400" />
                  )}
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-100 group-hover:text-white transition-colors">
                    {isDeposit ? (defaultTransaction.senderName || "Pix Recebido") : "Pagamento Realizado"}
                  </span>

                  <span className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">
                    {date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} •{" "}
                    {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span
                  className={cn(
                    "text-base font-black tracking-tight",
                    isDeposit ? "text-emerald-400" : "text-red-400"
                  )}
                >
                  {isDeposit ? "+" : "-"} R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-tighter">Efetivado</p>
              </div>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-6 py-3 text-xs font-bold text-slate-400 hover:text-white transition-colors border-t border-white/5 cursor-pointer">
        Ver extrato completo
      </button>
    </Card>
  );
}