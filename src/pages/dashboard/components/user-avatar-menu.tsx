import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "../../../store/auth.store";
import { useBankStore } from "../../../store/bank.store";
import { Wallet, CreditCard, Clock } from "lucide-react";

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
    email: "admin@email.com",
    accountType: "Conta Corrente",
    lastLogin: new Date().toLocaleDateString(),
    balance,
    creditLimit: 5000,
    availableCredit: 3715,
    lastTransactions: transactions
      .slice(0, 3)
      .map((t) => ({
        id: t.id,
        description: t.type === "deposit" ? "Pix recebido" : "Transferência enviada",
        amount: t.amount,
        type: t.type === "deposit" ? "in" : "out",
      })),
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="cursor-pointer w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold hover:scale-105 transition-all"
      >
        {userData.name[0]}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white shadow-md text-gray-900 z-50 overflow-hidden animate-fade-in">
          <div className="p-4 flex items-center gap-3 bg-linear-to-r from-gray-100 to-white">
            <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg">
              {userData.name[0]}
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900">{userData.name}</span>
              <span className="text-sm text-gray-500">{userData.email}</span>
            </div>
          </div>

          <div className="p-4 border-b border-gray-200 space-y-2 text-sm text-gray-700">
            <div>
              <strong>Conta:</strong> {userData.accountType}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-gray-500" />
              <span>Último login: {userData.lastLogin}</span>
            </div>
          </div>

          <div className="p-4 border-b border-gray-200 flex flex-col gap-2 text-sm text-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Wallet className="w-4 h-4 text-gray-500" />
                Saldo disponível
              </div>
              <span className="font-semibold text-gray-900">
                R$ {userData.balance.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <CreditCard className="w-4 h-4 text-gray-500" />
                Limite de crédito
              </div>
              <span className="font-semibold text-gray-900">
                R$ {userData.availableCredit.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="p-4 border-b border-gray-200 space-y-2 text-sm text-gray-700">
            <span className="font-medium text-gray-900">Últimas transações</span>
            {userData.lastTransactions.map((t) => (
              <div
                key={t.id}
                className="flex justify-between items-center p-2 rounded-md bg-gray-50"
              >
                <span>{t.description}</span>
                <span
                  className={`font-semibold ${t.type === "in" ? "text-green-600" : "text-red-600"
                    }`}
                >
                  {t.type === "in" ? "+" : "-"} R$ {t.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={logout}
            className="w-full py-2 cursor-pointer text-white bg-(--primary) hover:brightness-90 transition-colors font-medium"
          >
            Sair
          </button>
        </div>
      )}
    </div>
  );
}