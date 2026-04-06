import { useState, useRef, useEffect, useMemo } from "react";
import { useAuthStore } from "../../../store/auth.store";
import { useBankStore } from "../../../store/bank.store";
import { Wallet, CreditCard, Clock, LogOut, ArrowUpRight, ArrowDownLeft, ChevronDown } from "lucide-react";
import { cn } from "../../../app/libs/utils";
import type { Transaction } from "../../../types/bank";

export function UserAvatarMenu() {
  const logout = useAuthStore((s) => s.logout);
  const transactions = useBankStore((s) => s.transactions) as Transaction[];

  const balance = useMemo(() => {
    return transactions.reduce((acc, t) =>
      t.type === "deposit" ? acc + t.amount : acc - t.amount, 0
    );
  }, [transactions]);

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const userData = {
    name: "Admin User",
    email: "admin@markbank.com.br",
    accountType: "Premium",
    lastLogin: new Date().toLocaleDateString("pt-BR"),
    availableCredit: 3715,
    lastTransactions: transactions.slice(0, 2)
  };

  const formatCurrency = (val: number) =>
    val.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      {/* Trigger do Menu */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "group flex items-center gap-3 p-1.5 pr-4 rounded-full transition-all duration-300 cursor-pointer",
          isOpen ? "bg-slate-100 shadow-inner" : "hover:bg-slate-50"
        )}
      >
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-linear-to-tr from-indigo-600 to-purple-500 flex items-center justify-center text-white font-black shadow-md group-hover:scale-105 transition-transform">
            {userData.name[0]}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
        </div>
        <div className="hidden sm:flex flex-col items-start">
          <span className="text-xs font-black text-slate-900 leading-none">{userData.name}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Conta {userData.accountType}</span>
        </div>
        <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform duration-300", isOpen && "rotate-180")} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-4 w-85 rounded-4xl bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-300">

          {/* User Header */}
          <div className="p-6 bg-linear-to-b from-slate-50 to-white border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black text-2xl shadow-xl shadow-indigo-100">
                {userData.name[0]}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-black text-slate-900 text-lg leading-tight">{userData.name}</span>
                </div>
                <span className="text-xs font-bold text-indigo-600/70 uppercase tracking-widest">{userData.accountType} Account</span>
                <span className="text-[11px] text-slate-400 font-medium mt-1">{userData.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Balance Grid */}
          <div className="p-4 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-100/50 group/item">
              <div className="flex items-center gap-2 text-indigo-400 mb-1">
                <Wallet className="w-3.5 h-3.5" />
                <span className="text-[9px] font-black uppercase tracking-[0.15em]">Saldo Total</span>
              </div>
              <p className="font-black text-slate-900 text-sm">R$ {formatCurrency(balance)}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <CreditCard className="w-3.5 h-3.5" />
                <span className="text-[9px] font-black uppercase tracking-[0.15em]">Limite Lib.</span>
              </div>
              <p className="font-black text-slate-900 text-sm">R$ {formatCurrency(userData.availableCredit)}</p>
            </div>
          </div>

          {/* Activity Preview */}
          <div className="px-6 py-4 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Últimos Movimentos</h4>
              <button className="text-[10px] font-black text-indigo-600 uppercase hover:opacity-70 transition-opacity">Ver Tudo</button>
            </div>

            <div className="space-y-2">
              {userData.lastTransactions.length > 0 ? (
                userData.lastTransactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
                        t.type === "deposit" ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                      )}>
                        {t.type === "deposit" ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-800">{t.type === "deposit" ? "Recebido" : "Transferido"}</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase">{new Date(t.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={cn(
                      "text-xs font-black",
                      t.type === "deposit" ? "text-emerald-600" : "text-slate-900"
                    )}>
                      {t.type === "deposit" ? "+" : "-"} R$ {t.amount.toLocaleString()}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-[10px] text-slate-400 italic text-center py-2">Nenhuma atividade recente.</p>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <footer className="p-6 bg-slate-50/80 border-t border-slate-100 space-y-4">
            <button
              onClick={logout}
              className="group flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-rose-600 bg-white border border-rose-100 hover:bg-rose-600 hover:text-white transition-all font-black text-xs uppercase tracking-widest shadow-sm active:scale-95 cursor-pointer"
            >
              <LogOut className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Encerrar Sessão
            </button>

            <div className="flex flex-col items-center gap-1 opacity-40">
              <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-black uppercase tracking-tighter">
                <Clock className="w-3 h-3" />
                Acesso em {userData.lastLogin}
              </div>
              <span className="text-[8px] font-bold text-slate-400 uppercase">MarkBank Security System v3.0</span>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}