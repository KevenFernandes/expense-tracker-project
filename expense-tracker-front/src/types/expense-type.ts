import { ExpenseZodTypes } from "../schemas/expense-schema";
import { AccountInterface } from "./account-type";
import { CategoryInterface } from "./category-type";

export type ExpenseStatusTypes = "pending" | "completed" | "cancelled";

export interface ExpenseInterface {
  _id: string;
  description: string;
  account: string;
  category: string;
  value: number;
  limitDate: string;
  status: ExpenseStatusTypes;
}

export interface ExpensePopulateInterface {
  _id: string;
  description: string;
  account: AccountInterface;
  category: CategoryInterface;
  value: number;
  limitDate: string;
  status: ExpenseStatusTypes;
}

export type ExpenseFormState = {
  success: boolean;
  state: ExpenseInterface | ExpenseZodTypes;
  errors?: {
    description?: string[];
    account?: string[];
    category?: string[];
    value?: string[];
    limitDate?: string[];
    status?: string[];
    other?: string[];
  };
  message?: string;
};

export const initialStateExpense: ExpenseInterface = {
  _id: "",
  description: "",
  account: "",
  category: "",
  value: 0,
  limitDate: "",
  status: "pending",
};
