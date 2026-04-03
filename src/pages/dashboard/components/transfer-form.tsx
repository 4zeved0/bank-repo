import { useState } from "react";
import { useForm } from "react-hook-form";
import { useBankStore } from "../../../store/bank.store";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { toast } from "sonner";
import { PasswordDialog } from "../../../components/ui/password-dialog";
import { Send, Info, AlertCircle } from "lucide-react";
import { cn } from "../../../app/libs/utils";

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
    formState: { isSubmitting, errors },
  } = useForm<FormData>({
    defaultValues: { amount: 0 }
  });

  const amount = watch("amount");

  function onSubmit(data: FormData) {
    setPendingData(data);
    setOpen(true);
  }

  function handleConfirm(password: string) {
    if (password !== "123456") {
      toast.error("Senha incorreta", {
        description: "Tente novamente ou recupere sua senha."
      });
      return;
    }

    if (pendingData) {
      transfer(pendingData.amount, pendingData.recipientName, pendingData.pixKey);
      toast.success("PIX enviado!", {
        description: `R$ ${pendingData.amount.toFixed(2)} enviado para ${pendingData.recipientName}`
      });
      reset();
      setPendingData(null);
      setOpen(false);
    }
  }

  return (
    <>
      <Card className="p-8 rounded-3xl shadow-xl shadow-slate-200/50 border-none bg-white space-y-6">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Área PIX</h3>
            <p className="text-sm text-slate-500 font-medium">Faça sua transferência</p>
          </div>
          <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
            <Send className="w-6 h-6 text-white" />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="group space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Destinatário</label>
            <Input
              type="text"
              placeholder="Ex: João Silva"
              className={cn(
                "h-14 bg-slate-50 border-none focus:ring-2 transition-all text-base",
                errors.recipientName ? "ring-2 ring-red-500" : "focus:ring-indigo-500/20"
              )}
              {...register("recipientName", { required: "Nome é obrigatório" })}
            />
            {errors.recipientName && (
              <span className="text-xs text-red-500 flex items-center gap-1 ml-1 font-medium">
                <AlertCircle className="w-3 h-3" /> {errors.recipientName.message}
              </span>
            )}
          </div>

          <div className="group space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Chave PIX</label>
            <Input
              type="text"
              placeholder="CPF, E-mail ou Celular"
              className={cn(
                "h-14 bg-slate-50 border-none focus:ring-2 transition-all text-base",
                errors.pixKey ? "ring-2 ring-red-500" : "focus:ring-indigo-500/20"
              )}
              {...register("pixKey", { required: "A chave é necessária" })}
            />
          </div>

          <div className="group space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Quanto deseja enviar?</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">R$</span>
              <Input
                type="number"
                step="0.01"
                placeholder="0,00"
                className="h-16 pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500/20 font-bold text-2xl text-indigo-600"
                {...register("amount", {
                  required: true,
                  min: { value: 0.01, message: "Valor mínimo R$ 0,01" },
                  valueAsNumber: true
                })}
              />
            </div>
          </div>

          {amount > 0 && !errors.amount && (
            <div className="p-5 rounded-2xl bg-indigo-600 text-white animate-in zoom-in-95 duration-300 shadow-lg shadow-indigo-100">
              <p className="text-[10px] uppercase font-black opacity-70 tracking-widest">Confirmação do valor</p>
              <div className="flex justify-between items-end">
                <span className="text-3xl font-black">
                  R$ {amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
                <span className="text-xs font-medium opacity-80">Sem taxas</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800 text-xs font-medium">
            <Info className="w-4 h-4 text-amber-500 shrink-0" />
            <p>O envio de PIX é irreversível após a confirmação com senha.</p>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-16 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-xl shadow-slate-200 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
          >
            {isSubmitting ? "Processando..." : "Prosseguir para senha"}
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