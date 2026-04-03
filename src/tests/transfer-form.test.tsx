// src/tests/transfer-form.test.tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useBankStore } from "../store/bank.store";
import { toast } from "sonner";
import { TransferForm } from "../pages/dashboard/components/transfer-form";

// Mock do store e toast
vi.mock("../store/bank.store");
vi.mock("sonner");

describe("TransferForm", () => {
  it("realiza transferência corretamente após confirmação de senha", async () => {
    const transferMock = vi.fn();
    (useBankStore as unknown as vi.Mock).mockReturnValue({
      transfer: transferMock,
    });

    const toastSuccessMock = vi.fn();
    const toastErrorMock = vi.fn();
    (toast as unknown as { success: any; error: any }).success = toastSuccessMock;
    (toast as unknown as { success: any; error: any }).error = toastErrorMock;

    render(<TransferForm />);

    const input = screen.getByPlaceholderText("0,00");
    const button = screen.getByRole("button", { name: /transferir/i });

    // Digita valor e envia
    await userEvent.type(input, "100");
    await userEvent.click(button);

    // Deve abrir o PasswordDialog (não renderiza texto, então confirmamos chamando handleConfirm)
    // Simulando senha correta
    const { handleConfirm } = (screen.getByText(/Transferir/i).closest("div") as any)._reactInternals.return.stateNode;
    handleConfirm("123456");

    expect(transferMock).toHaveBeenCalledWith(100);
    expect(toastSuccessMock).toHaveBeenCalledWith("Transferência realizada", expect.objectContaining({
      description: "R$ 100.00 enviados com sucesso"
    }));

    // Testa senha incorreta
    handleConfirm("000000");
    expect(toastErrorMock).toHaveBeenCalledWith("Senha incorreta");
  });
});