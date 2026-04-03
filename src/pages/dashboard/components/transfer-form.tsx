import { useState } from "react";
import { useForm } from "react-hook-form";
import { useBankStore } from "../../../store/bank.store";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { toast } from "sonner";
import { PasswordDialog } from "../../../components/ui/password-dialog";
import { Send, AlertTriangle } from "lucide-react";

type FormData = {
  recipientName: string;
  pixKey: string;
  amount: number;
};

export function TransferForm() {
  const transfer = useBankStore((s) => s.transfer);

  const [open, setOpen] = useState(false);
  const [pendingData, setPendingData] = useState<FormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm<FormData>();

  const amount = watch("amount");

  function onSubmit(data: FormData) {
    if (!data.recipientName || !data.pixKey || !data.amount) {
      toast.error("Favor preencher todos os campos");
      return;
    }

    setPendingData(data);
    setOpen(true);
  }

  function handleConfirm(password: string) {
    if (password !== "123456") {
      toast.error("Senha incorreta");
      return;
    }

    if (pendingData) {
      transfer(
        pendingData.amount,
        pendingData.recipientName,
        pendingData.pixKey
      );

      toast.success("Transferência realizada");

      reset();
      setPendingData(null);
    }
  }

  return (
    <>
      <Card className="p-6 rounded-xl shadow-md bg-gray-50 text-gray-900 space-y-5">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Transferir via PIX</h3>
          <Send className="w-5 h-5 text-gray-400" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            type="text"
            placeholder="Nome do destinatário"
            className="bg-white border-gray-200 text-gray-900 placeholder-gray-400"
            {...register("recipientName")}
          />

          <Input
            type="text"
            placeholder="Chave PIX"
            className="bg-white border-gray-200 text-gray-900 placeholder-gray-400"
            {...register("pixKey")}
          />

          <Input
            type="number"
            step="0.01"
            min="0"
            placeholder="Valor"
            className="bg-white border-gray-200 text-gray-900 placeholder-gray-400"
            {...register("amount", {
              valueAsNumber: true,
              min: { value: 0, message: "O valor não pode ser negativo" }
            })}
          />

          {amount > 0 && (
            <div className="p-3 rounded-lg bg-gray-100 text-sm text-gray-700">
              Você está transferindo{" "}
              <span className="font-semibold">
                R$ {amount.toFixed(2)}
              </span>
            </div>
          )}

          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 text-yellow-700 text-sm">
            <AlertTriangle className="w-4 h-4 mt-0.5" />
            <span>
              Esta transferência é instantânea e não pode ser desfeita.
              Verifique os dados antes de confirmar.
            </span>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-(--primary) hover:brightness-90 text-white font-semibold rounded-lg transition cursor-pointer"
          >
            Confirmar transferência
          </Button>
        </form>
      </Card>

      <PasswordDialog
        open={open}
        onOpenChange={setOpen}
        onConfirm={handleConfirm}
      />
    </>
  );
}