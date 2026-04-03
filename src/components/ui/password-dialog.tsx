import { Dialog } from "radix-ui";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./input";
import { Button } from "./button";

const schema = z.object({
  password: z.string().min(1, "Digite sua senha"),
});

type FormData = z.infer<typeof schema>;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (password: string) => void;
};

export function PasswordDialog({ open, onOpenChange, onConfirm }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  function onSubmit(data: FormData) {
    onConfirm(data.password);
    onOpenChange(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

        <Dialog.Content className="fixed top-1/2 left-1/2 w-[90%] max-w-sm -translate-x-1/2 -translate-y-1/2 bg-(--background) border border-(--border) rounded-md p-6 shadow-xl space-y-4">

          <Dialog.Title className="text-lg font-semibold">
            Confirmar senha
          </Dialog.Title>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <Input
              type="password"
              placeholder="Digite sua senha"
              {...register("password")}
            />

            {errors.password && (
              <p className="text-red-400 text-sm">
                {errors.password.message}
              </p>
            )}

            <Button type="submit" className="w-full">
              Confirmar
            </Button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}