export type LoginDTO = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};