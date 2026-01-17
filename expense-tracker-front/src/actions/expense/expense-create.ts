"use server";

import { createExpense } from "@/src/api/expense";
import { expenseZodSchema } from "@/src/schemas/expense-schema";
import { ExpenseFormState, ExpenseInterface } from "@/src/types/expense-type";
import z from "zod";

export async function expenseCreateAction(
  prevState: ExpenseFormState,
  formData: FormData
): Promise<ExpenseFormState> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invalid Data"] },
    };
  }

  const expenseFormData = Object.fromEntries(formData);
  const isValidExpenseData = expenseZodSchema.safeParse(expenseFormData);

  const objectValues: Omit<ExpenseInterface, "_id"> = {
    description: formData.get("description") as string,
    account: formData.get("account") as string,
    category: formData.get("category") as string,
    value: Number(formData.get("value") as string),
    limitDate: formData.get("limitDate") as string,
    status: formData.get("status") as "pending" | "completed" | "cancelled",
  };

  if (!isValidExpenseData.success) {
    console.log(isValidExpenseData.data);
    return {
      success: false,
      state: objectValues,
      errors: z.flattenError(isValidExpenseData.error).fieldErrors,
    };
  }

  try {
    const result = await createExpense(objectValues);
    console.log(result);

    return {
      success: true,
      state: result,
      message: `Expense [${result.description}] created successfully.`,
    };
  } catch (error) {
    console.error(error);
    if (error instanceof Error) {
      return {
        success: false,
        errors: { other: [error.message] },
        state: objectValues,
      };
    }
    return {
      success: false,
      errors: { other: ["unknown error when creating expense"] },
      state: objectValues,
    };
  }
}
