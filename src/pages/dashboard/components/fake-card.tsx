import { Wifi } from "lucide-react";

interface FakeCardProps {
  userName?: string;
  lastFourDigits?: string;
  expiryDate?: string;
  tier?: "Platinum" | "Gold" | "Black";
}

const CardChip = () => (
  <div className="w-12 h-9 bg-linear-to-br from-amber-200 to-amber-500 rounded-md opacity-80 shadow-inner relative overflow-hidden">
    <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1 opacity-20">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="border border-black rounded-sm" />
      ))}
    </div>
  </div>
);

export function FakeCard({
  userName = "Miguel Santos",
  lastFourDigits = "1234",
  expiryDate = "12/30",
  tier = "Platinum"
}: FakeCardProps) {
  return (
    <div className="relative w-full aspect-[1.58/1] min-h-80 p-8 rounded-4xl flex flex-col justify-between overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 hover:shadow-indigo-500/20 group bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">

      <div className="relative z-10 flex justify-between items-start">
        <div className="space-y-1">
          <h3 className="text-sm font-black uppercase tracking-[0.3em] text-indigo-400">MarkBank</h3>
          <p className="text-[10px] font-medium opacity-50 uppercase tracking-widest">Premium {tier}</p>
        </div>
        <div className="flex flex-col items-end gap-4">
          <Wifi className="w-6 h-6 rotate-90 text-indigo-300/80" />
          <CardChip />
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex gap-4 text-xl md:text-2xl font-bold tracking-[0.25em] text-slate-100 drop-shadow-md">
          {["••••", "••••", "••••"].map((dot, i) => (
            <span key={i}>{dot}</span>
          ))}
          <span className="text-white">{lastFourDigits}</span>
        </div>
      </div>

      <div className="relative z-10 flex justify-between items-end">
        <div className="space-y-1">
          <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-indigo-300/60">Card Holder</span>
          <span className="text-sm font-bold tracking-widest uppercase truncate max-w-50 block">
            {userName}
          </span>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="flex -space-x-3 opacity-90">
            <div className="w-8 h-8 rounded-full bg-rose-500/80 blur-[0.5px]" />
            <div className="w-8 h-8 rounded-full bg-amber-500/80 blur-[0.5px]" />
          </div>
          <div className="text-right">
            <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-indigo-300/60">Expires</span>
            <span className="text-xs font-bold tracking-widest">{expiryDate}</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.15),transparent)]" />
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] group-hover:bg-indigo-500/20 transition-colors duration-700" />
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px]" />
        <div className="absolute inset-0 w-full h-full opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>
    </div>
  );
}