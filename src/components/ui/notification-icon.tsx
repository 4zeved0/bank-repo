import { useState, useRef, useEffect } from "react";
import { Bell } from "lucide-react";
import { useBankStore } from "../../store/bank.store";

export function NotificationIcon() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const transactions = useBankStore((s) => s.transactions);

  const toggleOpen = () => setOpen(!open);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const newCount = transactions.slice(0, 5).length;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={toggleOpen}
        className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 backdrop-blur-xl border border-white/10 cursor-pointer hover:bg-gray-300 transition"
      >
        <Bell className="w-6 h-6 text-zinc-900" />
        {newCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border border-white text-[10px] flex items-center justify-center text-white font-semibold">
            {newCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
          <div className="relative">
            <div className="absolute -top-2 right-5 w-3 h-3 bg-white rotate-45 border-t border-l border-gray-200"></div>
          </div>
          <div className="p-3 border-b font-semibold text-gray-700">Notificações</div>
          <div className="max-h-64 overflow-y-auto">
            {transactions.length === 0 && (
              <div className="p-4 text-gray-500 text-center">Sem notificações</div>
            )}
            {transactions.slice(0, 5).map((tx) => {
              const date = new Date(tx.date);
              return (
                <div
                  key={tx.id}
                  className="flex justify-between items-center px-4 py-3 hover:bg-gray-100 transition rounded-lg"
                >
                  <div className="flex flex-col">
                    <span
                      className={`font-medium ${tx.type === "deposit" ? "text-green-600" : "text-red-600"
                        }`}
                    >
                      {tx.type === "deposit" ? "+" : "-"} R$ {tx.amount.toFixed(2)}
                    </span>
                    <span className="text-gray-500 text-xs">
                      {tx.type === "transfer"
                        ? `Para ${tx.recipientName} (${tx.pixKey})`
                        : "Depósito"}
                    </span>
                  </div>
                  <div className="text-gray-400 text-xs text-right">
                    {date.toLocaleDateString()}{" "}
                    {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}