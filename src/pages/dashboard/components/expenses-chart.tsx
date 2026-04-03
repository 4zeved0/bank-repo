// components/expenses-chart.tsx
import { Card } from "../../../components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useBankStore } from "../../../store/bank.store";

export function ExpensesChart() {
  const transactions = useBankStore((s) => s.transactions);

  const transfers = transactions.filter((t) => t.type === "transfer");

  const monthlyData: Record<string, number> = {};
  transfers.forEach((t) => {
    const date = new Date(t.date);
    const month = date.toLocaleString("pt-BR", { month: "short", year: "numeric" });
    if (!monthlyData[month]) monthlyData[month] = 0;
    monthlyData[month] += t.amount;
  });

  const data = Object.entries(monthlyData).map(([month, total]) => ({ month, total }));

  const totalSpent = transfers.reduce((acc, t) => acc + t.amount, 0);

  return (
    <Card className="h-80 p-6 bg-white shadow-md rounded-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Gastos Mensais</h3>
        <span className="text-sm text-gray-500">Total: R$ {totalSpent.toFixed(2)}</span>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
          <XAxis dataKey="month" stroke="rgba(0,0,0,0.7)" />
          <YAxis stroke="rgba(0,0,0,0.7)" />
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
            cursor={{ fill: "rgba(139, 92, 246, 0.1)" }}
          />
          <Bar dataKey="total" fill="#8b5cf6" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}