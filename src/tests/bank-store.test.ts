import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useBankStore } from "../store/bank.store";

describe("Bank Store", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("deve depositar corretamente", () => {
    const { result } = renderHook(() => useBankStore());

    const initialBalance = result.current.balance;

    act(() => {
      result.current.deposit(500);
    });

    expect(result.current.balance).toBe(initialBalance + 500);
    expect(result.current.transactions[0]).toMatchObject({
      type: "deposit",
      amount: 500,
    });
  });

  it("deve transferir corretamente", () => {
    const { result } = renderHook(() => useBankStore());

    const initialBalance = result.current.balance;

    act(() => {
      result.current.transfer(200, "João", "joao@pix");
    });

    expect(result.current.balance).toBe(initialBalance - 200);
    expect(result.current.transactions[0]).toMatchObject({
      type: "transfer",
      amount: 200,
      recipientName: "João",
      pixKey: "joao@pix",
    });
  });
});