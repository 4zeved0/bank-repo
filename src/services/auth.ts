import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/auth.store";
import type { LoginDTO, LoginResponse } from "../types/auth";

export function useLogin() {
  const login = useAuthStore((s) => s.login);

  return useMutation<LoginResponse, Error, LoginDTO>({
    mutationFn: async (data) => {
      if (data.email === "admin@email.com" && data.password === "123456") {
        return { token: "fake-token" };
      }

      throw new Error("Email ou senha inválidos");
    },

    onSuccess: (data) => {
      login(data.token);
    },
  });
}