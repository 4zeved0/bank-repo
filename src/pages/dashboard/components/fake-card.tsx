import { Wifi } from "lucide-react";

export function FakeCard() {
  return (
    <div className="relative w-full aspect-[1.58/1] rounded-4xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl overflow-hidden p-8 flex flex-col justify-between border border-white/10 group transition-all duration-500 hover:shadow-indigo-500/20 min-h-80">

      <div className="relative z-10 flex justify-between items-start">
        <div className="space-y-1">
          <h3 className="text-sm font-black uppercase tracking-[0.3em] text-indigo-400">MarkBank</h3>
          <p className="text-[10px] font-medium opacity-50 uppercase tracking-widest">Premium Platinum</p>
        </div>
        <div className="flex flex-col items-end gap-4">
          <Wifi className="w-6 h-6 rotate-90 text-indigo-300/80" />
          <div className="w-12 h-9 bg-linear-to-br from-amber-200 to-amber-500 rounded-md opacity-80 shadow-inner relative overflow-hidden">
            <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1 opacity-20">
              <div className="border border-black rounded-sm" />
              <div className="border border-black rounded-sm" />
              <div className="border border-black rounded-sm" />
              <div className="border border-black rounded-sm" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-1">
        <div className="flex gap-4 text-1xl md:text-2xl font-bold tracking-[0.25em] text-slate-100 drop-shadow-md">
          <span>••••</span>
          <span>••••</span>
          <span>••••</span>
          <span className="text-white">1234</span>
        </div>
      </div>

      <div className="relative z-10 flex justify-between items-end">
        <div className="space-y-1">
          <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-indigo-300/60">Card Holder</span>
          <span className="text-sm font-bold tracking-widest uppercase">Miguel Santos</span>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="flex -space-x-3 opacity-90">
            <div className="w-8 h-8 rounded-full bg-rose-500/80 blur-[1px]" />
            <div className="w-8 h-8 rounded-full bg-amber-500/80 blur-[1px]" />
          </div>
          <div className="text-right">
            <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-indigo-300/60">Expires</span>
            <span className="text-xs font-bold tracking-widest">12/30</span>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.15),transparent)] pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-indigo-500/20 transition-colors duration-700" />
      <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </div>
  );
}