"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AccountType = "asset" | "liability" | "equity" | "revenue" | "expense";

export interface Account {
  id: string;
  code: string;
  name: string;
  type: AccountType;
}

export interface EntryLine {
  accountId: string;
  debit: number;
  credit: number;
}

export interface Entry {
  id: string;
  date: string; // ISO YYYY-MM-DD
  description: string;
  lines: EntryLine[];
}

interface AccountingState {
  accounts: Account[];
  entries: Entry[];
  addAccount: (a: Account) => void;
  updateAccount: (a: Account) => void;
  deleteAccount: (id: string) => void;
  addEntry: (e: Entry) => void;
  deleteEntry: (id: string) => void;
}

export const useAccountingStore = create<AccountingState>()(
  persist(
    (set) => ({
      accounts: [
        { id: "1000", code: "1000", name: "???????", type: "asset" },
        { id: "2000", code: "2000", name: "????????", type: "liability" },
        { id: "3000", code: "3000", name: "??? ?????", type: "equity" },
        { id: "4000", code: "4000", name: "????????", type: "revenue" },
        { id: "5000", code: "5000", name: "?????????", type: "expense" },
      ],
      entries: [],
      addAccount: (a) => set((s) => ({ accounts: [...s.accounts, a] })),
      updateAccount: (a) =>
        set((s) => ({
          accounts: s.accounts.map((x) => (x.id === a.id ? a : x)),
        })),
      deleteAccount: (id) =>
        set((s) => ({ accounts: s.accounts.filter((x) => x.id !== id) })),
      addEntry: (e) => set((s) => ({ entries: [...s.entries, e] })),
      deleteEntry: (id) => set((s) => ({ entries: s.entries.filter((x) => x.id !== id) })),
    }),
    { name: "accounting-state" }
  )
);
