import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/auth.store";
import type { LoginDTO, LoginResponse } from "../types/auth";
import { loginRequest } from "../pages/login/service";

export function useLogin() {
  const login = useAuthStore((s) => s.login);

  return useMutation<LoginResponse, Error, LoginDTO>({
    mutationFn: loginRequest,

    onSuccess: (data) => {
      login(data.token);
    },
  });
}