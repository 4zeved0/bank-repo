import { Globe, MessageSquare, Share2, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 mt-20">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm">M</span>
              </div>
              <h4 className="text-xl font-black text-slate-900 tracking-tighter">MarkBank</h4>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Redefinindo sua experiência financeira com tecnologia de ponta e segurança intransigente. O banco do futuro, hoje.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <MessageSquare className="w-5 h-5 cursor-pointer hover:text-indigo-600 transition-all hover:-translate-y-1" />
              <Share2 className="w-5 h-5 cursor-pointer hover:text-indigo-600 transition-all hover:-translate-y-1" />
              <Globe className="w-5 h-5 cursor-pointer hover:text-indigo-600 transition-all hover:-translate-y-1" />
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-black text-slate-900 uppercase tracking-widest">Serviços</h5>
            <ul className="space-y-3 text-sm text-slate-500 font-medium">
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Conta Corrente</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Cartão Platinum</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Investimentos</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Crypto</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-black text-slate-900 uppercase tracking-widest">Institucional</h5>
            <ul className="space-y-3 text-sm text-slate-500 font-medium">
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Sobre nós</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Carreiras</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Blog</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Imprensa</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-black text-slate-900 uppercase tracking-widest">Suporte</h5>
            <ul className="space-y-3 text-sm text-slate-500 font-medium">
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Central de Ajuda</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Segurança</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Ouvidoria</li>
              <li className="cursor-pointer hover:text-indigo-600 transition-colors">Contatos</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="flex items-center gap-2 text-indigo-600">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-tighter">Segurança Mark</span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold leading-tight uppercase tracking-tight">
                Seus dados são protegidos por criptografia de nível militar 256-bit.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            © 2026 MarkBank S.A. CNPJ 00.000.000/0001-00
          </p>
          <div className="flex gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            <span className="cursor-pointer hover:text-slate-900 transition-colors">Privacidade</span>
            <span className="cursor-pointer hover:text-slate-900 transition-colors">Termos de uso</span>
            <span className="cursor-pointer hover:text-slate-900 transition-colors">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}