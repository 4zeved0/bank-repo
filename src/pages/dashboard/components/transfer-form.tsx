import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useBankStore } from "../../../store/bank.store";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { toast } from "sonner";
import { PasswordDialog } from "../../../components/ui/password-dialog";

const schema = z.object({
  recipientName: z.string().min(1, "Nome do destinatário é obrigatório"),
  pixKey: z.string().min(1, "Chave PIX é obrigatória"),
  amount: z.number().min(0.01, "Valor inválido"),
});

type FormData = z.infer<typeof schema>;

export function TransferForm() {
  const transfer = useBankStore((s) => s.transfer);

  const [open, setOpen] = useState(false);
  const [pendingData, setPendingData] = useState<FormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: FormData) {
    setPendingData(data);
    setOpen(true);
  }

  function handleConfirm(password: string) {
    if (password !== "123456") {
      toast.error("Senha incorreta");
      return;
    }

    if (pendingData) {
      // Passando os 3 parâmetros necessários
      transfer(pendingData.amount, pendingData.recipientName, pendingData.pixKey);

      toast.success("Transferência realizada", {
        description: `R$ ${pendingData.amount.toFixed(2)} enviados para ${pendingData.recipientName} (${pendingData.pixKey})`,
      });

      reset();
      setPendingData(null);
    }
  }

  return (
    <>
      <Card className="p-6 rounded-md bg-white shadow-md space-y-5 h-full">
        <h3 className="text-lg font-semibold text-gray-800">Transferir</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Nome do destinatário"
              {...register("recipientName")}
            />
            {errors.recipientName && (
              <p className="px-2 py-2 rounded-md bg-red-100 text-red-600 border border-red-200">
                {errors.recipientName.message}
              </p>
            )}

            <Input
              type="text"
              placeholder="Chave PIX"
              {...register("pixKey")}
            />
            {errors.pixKey && (
              <p className="px-2 py-2 rounded-md bg-red-100 text-red-600 border border-red-200">
                {errors.pixKey.message}
              </p>
            )}

            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                R$
              </span>

              <Input
                type="number"
                step="0.01"
                min={0}
                placeholder="0,00"
                className="pl-10 h-12 text-lg"
                {...register("amount", { valueAsNumber: true })}
              />
            </div>
            {errors.amount && (
              <p className="px-2 py-2 rounded-md bg-red-100 text-red-600 border border-red-200">
                Por favor verifique as informações.
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 cursor-pointer"
          >
            Transferir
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