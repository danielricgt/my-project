import { create } from "zustand";

interface AuthState {
  status: "authenticated" | "unauthenticated" | "checking";
  token?: string;
  user?: {
    name: string;
    email: string;
  };
  password?: string;
  login: (email: string, password: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  status: "checking",
  token: undefined,
  user: undefined,
  password: undefined,
  login: (email: string, password: string) => {
    set({
      status: "authenticated",
      token: "abcn123",
      user: {
        name: "123",
        email: 'daniel@gmail.com',    
      },
      password: 'daniel123',
    });
  },
  logout: () => {
    set({
        status: 'unauthenticated', token: undefined, user: undefined
    })
  },
}));
