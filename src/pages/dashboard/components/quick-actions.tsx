import { Card } from "../../../components/ui/card";
import { Send, CreditCard, BarChart3, Settings, PieChart, UserPlus, ShieldCheck, Gift } from "lucide-react";

const actions = [
  { icon: Send, label: "Transferir", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: CreditCard, label: "Cartões", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: BarChart3, label: "Investimentos", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Settings, label: "Ajustes", color: "text-slate-600", bg: "bg-slate-50" },
  { icon: PieChart, label: "Extrato", color: "text-orange-600", bg: "bg-orange-50" },
  { icon: UserPlus, label: "Indicar", color: "text-pink-600", bg: "bg-pink-50" },
  { icon: ShieldCheck, label: "Segurança", color: "text-cyan-600", bg: "bg-cyan-50" },
  { icon: Gift, label: "Mimos", color: "text-red-600", bg: "bg-red-50" },
];

export function QuickActions() {
  return (
    <Card className="p-8 rounded-4xl shadow-sm border border-slate-100 bg-white space-y-6 relative overflow-hidden">
      <div className="flex justify-between items-center px-1">
        <div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">Ações rápidas</h3>
          <p className="text-xs text-slate-500 font-medium">O que você deseja fazer agora?</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {actions.map((item, i) => (
          <button
            key={i}
            className="group flex flex-col items-center justify-center gap-3 p-4 rounded-2xl transition-all duration-300 hover:bg-slate-50 cursor-pointer active:scale-95"
          >
            <div className={`p-4 rounded-2xl ${item.bg} ${item.color} transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1`}>
              <item.icon className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold text-slate-600 group-hover:text-slate-900 transition-colors text-center leading-tight">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="absolute -right-20 -bottom-20 w-48 h-48 bg-slate-50 rounded-full blur-3xl pointer-events-none opacity-50" />
    </Card>
  );
}