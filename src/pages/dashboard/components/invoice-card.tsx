import { Card } from "../../../components/ui/card";

export function InvoiceCard() {
  return (
    <Card className="p-6 rounded-md shadow-md bg-linear-to-r from-red-500 to-pink-500 text-white">
      <div className="flex justify-between items-center">
        <p className="text-sm opacity-80">Fatura atual</p>
        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
          Vence em 10 dias
        </span>
      </div>

      <h2 className="text-3xl font-bold mt-4">R$ 1.284,90</h2>

      <div className="mt-4 flex justify-between text-sm opacity-90">
        <span>Limite: R$ 5.000</span>
        <span>Disponível: R$ 3.715</span>
      </div>

      <button className="mt-4 w-full bg-white text-red-500 font-semibold py-2 rounded-lg hover:bg-gray-100 transition cursor-pointer">
        Pagar fatura
      </button>
    </Card>
  );
}