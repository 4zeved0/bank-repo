import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "../../../store/auth.store";
import { useBankStore } from "../../../store/bank.store";
import { Wallet, CreditCard, Clock, LogOut, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { cn } from "../../../app/libs/utils";

export function UserAvatarMenu() {
  const logout = useAuthStore((s) => s.logout);
  const balance = useBankStore((s) => s.balance);
  const transactions = useBankStore((s) => s.transactions);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const userData = {
    name: "Admin",
    email: "admin@markbank.com.br",
    accountType: "Premium",
    lastLogin: new Date().toLocaleDateString(),
    balance,
    availableCredit: 3715,
    lastTransactions: transactions.slice(0, 2)
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "relative cursor-pointer w-11 h-11 rounded-full flex items-center justify-center font-bold transition-all border-2",
          open ? "border-indigo-500 scale-95 shadow-inner" : "border-transparent hover:border-slate-200"
        )}
      >
        <div className="w-full h-full rounded-full bg-linear-to-tr from-indigo-600 to-purple-500 flex items-center justify-center text-white shadow-lg">
          {userData.name[0]}
        </div>
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 rounded-3xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">

          <div className="p-6 bg-slate-50/50 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-indigo-200 shadow-lg">
                {userData.name[0]}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 leading-tight">{userData.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-[10px] font-black text-indigo-600 uppercase tracking-tighter">
                    {userData.accountType}
                  </span>
                </div>
                <span className="text-xs text-slate-500 mt-0.5">{userData.email}</span>
              </div>
            </div>
          </div>

          <div className="p-5 grid grid-cols-2 gap-3 border-b border-slate-50">
            <div className="p-3 rounded-2xl bg-indigo-50/30 border border-indigo-50">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Wallet className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Saldo</span>
              </div>
              <p className="font-bold text-slate-900 text-sm">R$ {userData.balance.toLocaleString()}</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <CreditCard className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Crédito</span>
              </div>
              <p className="font-bold text-slate-900 text-sm">R$ {userData.availableCredit.toLocaleString()}</p>
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="flex justify-between items-center px-1">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Atividade Recente</span>
              <button className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer">Ver todas</button>
            </div>

            <div className="space-y-2">
              {userData.lastTransactions.map((t) => (
                <div key={t.id} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      t.type === "deposit" ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                    )}>
                      {t.type === "deposit" ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{t.type === "deposit" ? "Pix Recebido" : "Pagamento"}</p>
                      <p className="text-[10px] text-slate-400 font-medium">Hoje às 14:30</p>
                    </div>
                  </div>
                  <span className={cn(
                    "text-xs font-black",
                    t.type === "deposit" ? "text-emerald-600" : "text-slate-900"
                  )}>
                    {t.type === "deposit" ? "+" : "-"} R$ {t.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-slate-50/80 mt-2">
            <button
              onClick={logout}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-rose-600 bg-white border border-rose-100 hover:bg-rose-600 hover:text-white transition-all font-bold text-sm shadow-sm active:scale-95 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sair da conta
            </button>
            <div className="flex items-center justify-center gap-1.5 mt-3 text-[10px] text-slate-400 font-medium tracking-tight">
              <Clock className="w-3 h-3" />
              Último acesso em {userData.lastLogin}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}