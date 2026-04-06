export type LoginDTO = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type AuthState = {
  isAuthenticated: boolean;
  token: string | null;

  login: (token: string) => void;
  logout: () => void;
};