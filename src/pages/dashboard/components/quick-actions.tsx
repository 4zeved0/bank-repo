import { Card } from "../../../components/ui/card";
import { Send, CreditCard, BarChart3, Settings, PieChart, UserPlus, ShieldCheck, Gift } from "lucide-react";

const actions = [
  { icon: Send, label: "Transferir" },
  { icon: CreditCard, label: "Cartões" },
  { icon: BarChart3, label: "Investimentos" },
  { icon: Settings, label: "Configurações" },
  { icon: PieChart, label: "Extrato" },
  { icon: UserPlus, label: "Adicionar Conta" },
  { icon: ShieldCheck, label: "Segurança" },
  { icon: Gift, label: "Promoções" },
];

export function QuickActions() {
  return (
    <Card className="relative overflow-hidden rounded-md bg-linear-to-r from-indigo-500 to-purple-600 text-white shadow-md p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold opacity-90">Ações rápidas</h3>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {actions.map((item, i) => (
          <button
            key={i}
            className="flex flex-col items-center justify-center gap-2 p-3 rounded-md bg-white/10 hover:bg-white/20 cursor-pointer hover:text-(--primary) transition"
          >
            <item.icon className="w-5 h-5 text-white" />
            <span className="text-[11px] text-white/90">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
    </Card>
  );
}