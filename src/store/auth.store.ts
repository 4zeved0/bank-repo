import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "../types/auth";


export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      token: null,

      login: (token) =>
        set({
          isAuthenticated: true,
          token,
        }),

      logout: () =>
        set({
          isAuthenticated: false,
          token: null,
        }),
    }),
    {
      name: "auth-storage",
    }
  )
);