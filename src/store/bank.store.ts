import { create } from "zustand";
import { persist } from "zustand/middleware";

type Transaction = {
  id: string;
  type: "deposit" | "transfer";
  amount: number;
  date: Date;
  recipientName?: string;
  pixKey?: string;
};

type BankState = {
  balance: number;
  transactions: Transaction[];
  deposit: (amount: number) => void;
  transfer: (amount: number, recipientName: string, pixKey: string) => void;
};

export const useBankStore = create<BankState>()(
  persist(
    (set) => ({
      balance: 1000,
      transactions: [],

      deposit: (amount) =>
        set((state) => ({
          balance: state.balance + amount,
          transactions: [
            {
              id: crypto.randomUUID(),
              type: "deposit",
              amount,
              date: new Date(),
            },
            ...state.transactions,
          ],
        })),

      transfer: (amount, recipientName, pixKey) =>
        set((state) => ({
          balance: state.balance - amount,
          transactions: [
            {
              id: crypto.randomUUID(),
              type: "transfer",
              amount,
              date: new Date(),
              recipientName,
              pixKey,
            },
            ...state.transactions,
          ],
        })),
    }),
    {
      name: "bank-storage",
      storage: {
        getItem: (name) => {
          const item = localStorage.getItem(name);
          return item ? JSON.parse(item) : null;
        },
        setItem: (name, value) => {
          localStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: (name) => {
          localStorage.removeItem(name);
        },
      },
    }
  )
);