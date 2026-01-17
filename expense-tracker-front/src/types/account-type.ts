import { AccountZodTypes } from "../schemas/account-schema";

export type TypesAccount = "debit" | "credit";
export type CurrencyAccount = "BRL" | "USD" | "EUR" | "JPY" | "ARS";

export interface AccountInterface {
  _id: string;
  name: string;
  balance: number;
  type: TypesAccount;
  currency: CurrencyAccount;
}

export type AccountFormState = {
  success: boolean;
  state: AccountInterface | AccountZodTypes;
  errors?: {
    name?: string[];
    balance?: string[];
    type?: string[];
    currency?: string[];
    other?: string[];
  };
  message?: string;
};

export const initialStateAccount: AccountInterface = {
  _id: "",
  name: "",
  balance: 0,
  type: "debit",
  currency: "BRL",
};
