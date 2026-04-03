import { CreditCard, Wifi } from "lucide-react";

export function FakeCard() {
  return (
    <div className="relative w-full h-full rounded-md bg-linear-to-r from-indigo-500 via-purple-600 to-violet-500 text-white shadow-2xl overflow-hidden p-6 flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <span className="text-sm opacity-80 tracking-wider">
          Banco Digital
        </span>
        <div className="flex items-center gap-2">
          <Wifi className="w-5 h-5 rotate-90 opacity-80" />
          <CreditCard className="w-6 h-6 opacity-90" />
        </div>
      </div>

      <div className="text-xl font-mono tracking-widest mt-6">
        <span>**** **** **** </span>
        <span className="text-2xl">1234</span>
      </div>

      <div className="flex justify-between items-end text-sm opacity-90 mt-6">
        <div className="flex flex-col">
          <span className="uppercase tracking-wide text-xs opacity-80">
            Titular
          </span>
          <span className="font-medium">MIGUEL SANTOS</span>
        </div>

        <div className="flex flex-col text-right">
          <span className="uppercase tracking-wide text-xs opacity-80">
            Validade
          </span>
          <span className="font-medium">12/30</span>
        </div>
      </div>

      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
    </div>
  );
}