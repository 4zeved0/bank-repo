export type LoginRequestDTO = {
  email: string;
  password: string;
};

export type LoginResponseDTO = {
  token: string;
};