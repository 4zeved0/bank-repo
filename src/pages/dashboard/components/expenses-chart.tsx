import { Card } from "../../../components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useBankStore } from "../../../store/bank.store";
import { TrendingDown, Activity } from "lucide-react";

export function ExpensesChart() {
  const transactions = useBankStore((s) => s.transactions);

  const transfers = transactions.filter((t) => t.type === "transfer");

  const monthlyData: Record<string, number> = {};
  transfers.forEach((t) => {
    const date = new Date(t.date);
    const month = date.toLocaleString("pt-BR", {
      month: "short",
    }).replace(".", "");

    if (!monthlyData[month]) monthlyData[month] = 0;
    monthlyData[month] += t.amount;
  });

  const data = Object.entries(monthlyData).map(([month, total]) => ({
    month: month.toUpperCase(),
    total,
  }));

  const totalSpent = transfers.reduce((acc, t) => acc + t.amount, 0);

  return (
    <Card className="relative h-full min-h-96 p-8 bg-slate-950 border-none shadow-2xl rounded-4xl overflow-hidden group">
      <div className="relative z-10 flex justify-between items-start">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-rose-500">
            <Activity className="w-4 h-4" />
            <h3 className="text-xs font-black uppercase tracking-[0.2em]">Análise de Fluxo</h3>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Gastos Mensais</h2>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-3xl font-black text-white tracking-tighter">
              R$ {totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20">
              <TrendingDown className="w-3 h-3 text-rose-500" />
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-tighter">Saídas</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 h-55 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fb7185" stopOpacity={1} />
                <stop offset="100%" stopColor="#e11d48" stopOpacity={0.8} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800 }}
              dy={15}
            />

            <YAxis
              hide={true}
            />

            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.03)" }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                        Competência
                      </p>
                      <p className="text-sm font-bold text-slate-900 mb-2">{payload[0].payload.month}</p>
                      <div className="pt-2 border-t border-slate-50">
                        <p className="text-xs font-black text-rose-600">
                          R$ {Number(payload[0].value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />

            <Bar
              dataKey="total"
              radius={[8, 8, 8, 8]}
              barSize={32}
              fill="url(#barGradient)"
              className="transition-all duration-500 hover:opacity-80"
            >
              {data.map((index) => (
                <Cell
                  key={`cell-${index}`}
                  fill="url(#barGradient)"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="absolute top-0 right-0 p-8">
        <div className="flex gap-1">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-slate-800" />
          ))}
        </div>
      </div>

      <div className="absolute -right-20 -top-20 w-64 h-64 bg-rose-500/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-rose-500/15 transition-all duration-700" />
      <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
    </Card>
  );
}