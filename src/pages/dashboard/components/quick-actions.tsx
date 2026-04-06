import { Card } from "../../../components/ui/card";
import {
  Send, CreditCard, BarChart3, Settings,
  PieChart, UserPlus, ShieldCheck, Gift,
  type LucideIcon
} from "lucide-react";

interface ActionItem {
  icon: LucideIcon;
  label: string;
  color: string;
  bg: string;
  hoverBg: string;
}

const QUICK_ACTIONS: ActionItem[] = [
  { icon: Send, label: "Transferir", color: "text-blue-600", bg: "bg-blue-50", hoverBg: "hover:bg-blue-100/50" },
  { icon: CreditCard, label: "Cartões", color: "text-purple-600", bg: "bg-purple-50", hoverBg: "hover:bg-purple-100/50" },
  { icon: BarChart3, label: "Investimentos", color: "text-emerald-600", bg: "bg-emerald-50", hoverBg: "hover:bg-emerald-100/50" },
  { icon: Settings, label: "Ajustes", color: "text-slate-600", bg: "bg-slate-50", hoverBg: "hover:bg-slate-100/50" },
  { icon: PieChart, label: "Extrato", color: "text-orange-600", bg: "bg-orange-50", hoverBg: "hover:bg-orange-100/50" },
  { icon: UserPlus, label: "Indicar", color: "text-pink-600", bg: "bg-pink-50", hoverBg: "hover:bg-pink-100/50" },
  { icon: ShieldCheck, label: "Segurança", color: "text-cyan-600", bg: "bg-cyan-50", hoverBg: "hover:bg-cyan-100/50" },
  { icon: Gift, label: "Mimos", color: "text-red-600", bg: "bg-red-50", hoverBg: "hover:bg-red-100/50" },
];

export function QuickActions() {
  return (
    <Card className="p-8 rounded-[2.5rem] shadow-sm border border-slate-100 bg-white space-y-8 relative overflow-hidden group/card">
      <header className="flex justify-between items-center px-1">
        <div className="space-y-1">
          <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">
            Ações rápidas
          </h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Atalhos para sua rotina
          </p>
        </div>
      </header>

      <nav className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
        {QUICK_ACTIONS.map(({ icon: Icon, label, color, bg, hoverBg }) => (
          <button
            key={label}
            type="button"
            className={`group flex flex-col items-center justify-center gap-3 p-5 rounded-3xl transition-all duration-300 cursor-pointer active:scale-90 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-500 ${hoverBg}`}
          >
            <div className={`p-4 rounded-2xl ${bg} ${color} transition-all duration-500 group-hover:shadow-lg group-hover:shadow-current/10 group-hover:-translate-y-2`}>
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>

            <span className="text-[10px] font-black text-slate-500 group-hover:text-slate-900 transition-colors text-center leading-tight uppercase tracking-wider">
              {label}
            </span>
          </button>
        ))}
      </nav>

      <div
        className="absolute -right-16 -bottom-16 w-48 h-48 bg-slate-50 rounded-full blur-3xl pointer-events-none opacity-40 group-hover/card:bg-indigo-50 transition-colors duration-1000"
        aria-hidden="true"
      />
    </Card>
  );
}