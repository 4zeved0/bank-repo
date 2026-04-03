import { Card } from "../../../components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useBankStore } from "../../../store/bank.store";
import { TrendingDown } from "lucide-react";

export function ExpensesChart() {
  const transactions = useBankStore((s) => s.transactions);

  const transfers = transactions.filter((t) => t.type === "transfer");

  const monthlyData: Record<string, number> = {};
  transfers.forEach((t) => {
    const date = new Date(t.date);
    const month = date.toLocaleString("pt-BR", {
      month: "short",
      year: "numeric",
    });
    if (!monthlyData[month]) monthlyData[month] = 0;
    monthlyData[month] += t.amount;
  });

  const data = Object.entries(monthlyData).map(([month, total]) => ({
    month,
    total,
  }));

  const totalSpent = transfers.reduce((acc, t) => acc + t.amount, 0);

  return (
    <Card className="relative h-80 p-6 bg-linear-to-r from-slate-900 to-slate-800 text-white shadow-md rounded-md overflow-hidden">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-semibold">Gastos Mensais</h3>
          <span className="text-sm text-white/70">
            Total: R$ {totalSpent.toFixed(2)}
          </span>
        </div>
        <TrendingDown className="w-5 h-5 text-red-300" />
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
          <YAxis stroke="rgba(255,255,255,0.7)" />
          <Tooltip
            content={({ payload, label }) => {
              if (!payload || payload.length === 0) return null;
              const value = payload[0].value as number;
              return (
                <div className="p-2 text-gray-900 bg-white shadow rounded">
                  <div>Mês: {label}</div>
                  <div>Gasto: R$ {value.toFixed(2)}</div>
                </div>
              );
            }}
            cursor={{ fill: "rgba(255,255,255,0.05)" }}
          />
          <Bar dataKey="total" fill="#f87171" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
    </Card>
  );
}