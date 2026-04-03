export async function loginRequest(data: {
  email: string;
  password: string;
}) {
  if (data.email === "admin@email.com" && data.password === "123456") {
    return { token: "fake-token" };
  }

  throw new Error("Credenciais inválidas");
}