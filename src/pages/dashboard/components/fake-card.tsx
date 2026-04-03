export function FakeCard() {
  return (
    <div className="relative w-full h-full rounded-md bg-linear-to-r from-violet-500 via-purple-600 to-indigo-500 text-white shadow-2xl overflow-hidden">

      <div className="flex justify-between items-center px-6 pt-5">
        <span className="text-sm opacity-80 tracking-wider">
          Banco Digital
        </span>
        <span className="text-2xl">💳</span>
      </div>

      <div className="px-6 mt-8 text-xl font-mono tracking-widest">
        <span>**** **** **** </span><span className="text-2xl">1234</span>
      </div>

      <div className="px-6 flex justify-between items-center my-4 sm:mt-10 text-sm opacity-90">
        <div className="flex flex-col">
          <span className="uppercase tracking-wide font-semibold text-xs opacity-90">Titular</span>
          <span>MIGUEL DE A. SANTOS</span>
        </div>

        <div className="flex flex-col text-right">
          <span className="uppercase tracking-wide font-semibold text-xs opacity-90">Validade</span>
          <span>12/30</span>
        </div>
      </div>
    </div>
  );
}