import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAuthStore } from "../store/auth.store";

describe("Auth Store", () => {
  beforeEach(() => {
    localStorage.clear();
    act(() => {
      useAuthStore.getState().logout();
    });
  });

  it("deve autenticar o usuário e persistir o token no storage", () => {
    const { result } = renderHook(() => useAuthStore());
    const mockToken = "token-valido-123";

    act(() => {
      result.current.login(mockToken);
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.token).toBe(mockToken);

    const storedData = JSON.parse(localStorage.getItem("auth-storage") || "{}");
    expect(storedData.state.token).toBe(mockToken);
  });

  it("deve remover as credenciais ao deslogar", () => {
    const { result } = renderHook(() => useAuthStore());

    act(() => {
      result.current.login("token");
      result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.token).toBeNull();

    const storedData = JSON.parse(localStorage.getItem("auth-storage") || "{}");
    expect(storedData.state.token).toBeNull();
  });
});