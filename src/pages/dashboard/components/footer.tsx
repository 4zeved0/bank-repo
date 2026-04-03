import { Globe, Users, Info } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-6">
        <div className="space-y-2">
          <h4 className="font-semibold text-gray-900">MarkBank</h4>
          <p className="text-sm text-gray-500">
            Seu banco digital, simples, rápido e seguro. Explore suas finanças com facilidade.
          </p>
        </div>

        <div className="space-y-2">
          <h5 className="font-semibold text-gray-900">Serviços</h5>
          <ul className="space-y-1 text-sm text-gray-500">
            <li className="cursor-pointer hover:text-(--primary) transition">Conta Corrente</li>
            <li className="cursor-pointer hover:text-(--primary) transition">Cartão de Crédito</li>
            <li className="cursor-pointer hover:text-(--primary) transition">Investimentos</li>
            <li className="cursor-pointer hover:text-(--primary) transition">Empréstimos</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h5 className="font-semibold text-gray-900">Ajuda</h5>
          <ul className="space-y-1 text-sm text-gray-500">
            <li className="cursor-pointer hover:text-(--primary) transition">FAQ</li>
            <li className="cursor-pointer hover:text-(--primary) transition">Suporte Online</li>
            <li className="cursor-pointer hover:text-(--primary) transition">Contato</li>
            <li className="cursor-pointer hover:text-(--primary) transition">Política de Privacidade</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h5 className="font-semibold text-gray-900">Siga-nos</h5>
          <div className="flex items-center gap-3 text-gray-500">
            <Globe className="w-5 h-5 cursor-pointer hover:text-(--primary) transition" />
            <Users className="w-5 h-5 cursor-pointer hover:text-(--primary) transition" />
            <Info className="w-5 h-5 cursor-pointer hover:text-(--primary) transition" />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 mt-6 text-center py-4 text-xs text-gray-400">
        © 2026 MarkBank. Todos os direitos reservados.
      </div>
    </footer>
  );
}