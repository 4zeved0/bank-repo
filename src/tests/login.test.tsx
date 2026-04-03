import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as authHook from "../hooks/useAuth";
import { BrowserRouter } from "react-router-dom";
import LoginPage from "../pages/login";

vi.mock("../hooks/useAuth");

describe("LoginPage - Login", () => {
  it("deve logar com credenciais corretas", async () => {
    const mutateAsyncMock = vi.fn().mockResolvedValue({ token: "fake-token" });

    (authHook.useLogin as unknown as vi.Mock).mockReturnValue({
      mutateAsync: mutateAsyncMock,
      isPending: false,
    });

    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );

    await userEvent.type(screen.getByPlaceholderText("Email"), "admin@email.com");
    await userEvent.type(screen.getByPlaceholderText("Senha"), "123456");
    await userEvent.click(screen.getByRole("button", { name: /entrar/i }));

    expect(mutateAsyncMock).toHaveBeenCalledWith({
      email: "admin@email.com",
      password: "123456",
    });
  });
});