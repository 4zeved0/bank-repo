export interface Transaction {
  id: string;
  type: "deposit" | "transfer";
  amount: number;
  date: Date;
  senderName?: string;
  pixKey?: string;
}

export type BankState = {
  balance: number;
  transactions: Transaction[];
  deposit: (amount: number) => void;
  transfer: (amount: number, recipientName: string, pixKey: string) => void;
};