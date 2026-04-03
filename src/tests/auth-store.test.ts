import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAuthStore } from "../store/auth.store";

describe("Auth Store", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("deve logar corretamente", () => {
    const { result } = renderHook(() => useAuthStore());

    act(() => {
      result.current.login("meu-token");
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.token).toBe("meu-token");
  });

  it("deve deslogar corretamente", () => {
    const { result } = renderHook(() => useAuthStore());

    act(() => {
      result.current.login("meu-token");
      result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.token).toBeNull();
  });
});