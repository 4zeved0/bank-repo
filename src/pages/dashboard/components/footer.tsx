import { Globe, MessageSquare, Share2, ShieldCheck } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Serviços",
    links: ["Conta Corrente", "Cartão Platinum", "Investimentos", "Crypto"],
  },
  {
    title: "Institucional",
    links: ["Sobre nós", "Carreiras", "Blog", "Imprensa"],
  },
  {
    title: "Suporte",
    links: ["Central de Ajuda", "Segurança", "Ouvidoria", "Contatos"],
  },
] as const;

const SOCIAL_ICONS = [
  { Icon: MessageSquare, label: "Chat" },
  { Icon: Share2, label: "Compartilhar" },
  { Icon: Globe, label: "Website" },
] as const;

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 mt-20">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2 group cursor-default">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-6">
                <span className="text-white font-black text-sm">M</span>
              </div>
              <h4 className="text-xl font-black text-slate-900 tracking-tighter">MarkBank</h4>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Redefinindo sua experiência financeira com tecnologia de ponta e segurança intransigente. O banco do futuro, hoje.
            </p>

            <div className="flex items-center gap-4 text-slate-400">
              {SOCIAL_ICONS.map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="p-1 hover:text-indigo-600 transition-all hover:-translate-y-1 cursor-pointer outline-hidden focus-visible:text-indigo-600"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title} className="md:col-span-2 space-y-4">
              <h5 className="text-xs font-black text-slate-900 uppercase tracking-widest">
                {group.title}
              </h5>
              <ul className="space-y-3 text-sm text-slate-500 font-medium">
                {group.links.map((link) => (
                  <li key={link}>
                    <button className="hover:text-indigo-600 transition-colors cursor-pointer outline-hidden focus-visible:text-indigo-600 text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2 space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3 transition-colors hover:bg-slate-100/50">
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
            © {new Date().getFullYear()} MarkBank S.A. CNPJ 00.000.000/0001-00
          </p>

          <nav className="flex gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            {["Privacidade", "Termos de uso", "Cookies"].map((item) => (
              <button key={item} className="cursor-pointer hover:text-slate-900 transition-colors outline-hidden focus-visible:text-slate-900">
                {item}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}