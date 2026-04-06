import type { LoginRequestDTO, LoginResponseDTO } from "./service.type";

export async function loginRequest(
  data: LoginRequestDTO
): Promise<LoginResponseDTO> {
  if (data.email === "admin@email.com" && data.password === "123456") {
    return { token: "fake-token" };
  }

  throw new Error("Credenciais inválidas");
}