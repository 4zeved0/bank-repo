import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "../../../store/auth.store";

export function UserAvatarMenu() {
  const logout = useAuthStore((s) => s.logout);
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

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="cursor-pointer w-10 h-10 rounded-full bg-(--primary) text-(--primary-foreground) flex items-center justify-center font-bold hover:scale-105 transition-all"
      >
        U
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-xl bg-(--background) shadow-xl text-(--foreground) z-50 overflow-hidden animate-fade-in">
          <div className="p-4 flex items-center gap-3 bg-linear-to-r from-(--muted) to-(--background)">
            <div className="w-12 h-12 rounded-full bg-(--primary) text-(--primary-foreground) flex items-center justify-center font-bold text-lg">
              U
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-(--foreground)">Admin</span>
              <span className="text-sm text-(--muted-foreground)">
                admin@email.com
              </span>
            </div>
          </div>

          <div className="p-4 border-b border-(--border) space-y-1 text-sm text-(--foreground)">
            <div>
              <strong>Conta:</strong> Select
            </div>
            <div>
              <strong>Último login:</strong> {new Date().toLocaleDateString()}
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full py-2 cursor-pointer text-white bg-red-500 hover:opacity-90 transition-colors font-medium"
          >
            Sair
          </button>
        </div>
      )}
    </div>
  );
}