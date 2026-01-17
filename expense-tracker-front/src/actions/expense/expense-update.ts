"use server";

import { updateExpense } from "@/src/api/expense";
import { expenseZodSchema } from "@/src/schemas/expense-schema";
import { ExpenseFormState, ExpenseInterface } from "@/src/types/expense-type";
import z from "zod";

export async function expenseUpdateAction(
  prevState: ExpenseFormState,
  formData: FormData
): Promise<ExpenseFormState> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      message: "Dados inválidos",
      state: prevState.state,
    };
  }

  const formExpenseData = Object.fromEntries(formData);
  const isValidData = expenseZodSchema.safeParse(formExpenseData);

  if (!isValidData.success) {
    return {
      success: false,
      errors: z.flattenError(isValidData.error).fieldErrors,
      state: prevState.state,
    };
  }

  const { _id, ...prev } = isValidData.data as ExpenseInterface;

  try {
    const result = await updateExpense({ _id, data: prev });

    return {
      success: true,
      state: result,
      message: `Expense [${result.description}] updated successfully.`,
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        success: false,
        state: isValidData.data,
        errors: { other: [error.message] },
      };
    }
    console.error("unknown error:", error);
    return {
      success: false,
      state: isValidData.data,
      errors: { other: ["Unknown error updating expense"] },
    };
  }
}
