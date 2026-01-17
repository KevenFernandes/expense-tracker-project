"use server";

import { updateAccount } from "@/src/api/account";
import { accountZodSchema } from "@/src/schemas/account-schema";
import { AccountFormState } from "@/src/types/account-type";
import z from "zod";

export async function updateActionAccount(
  prevState: AccountFormState,
  formData: FormData
): Promise<AccountFormState> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      errors: { other: ["Invalid data."] },
      state: prevState.state,
    };
  }

  const accountDataForm = Object.fromEntries(formData);
  const isValidDataForm = accountZodSchema.safeParse(accountDataForm);

  if (!isValidDataForm.success) {
    return {
      success: false,
      errors: z.flattenError(isValidDataForm.error).fieldErrors,
      state: prevState.state,
    };
  }

  try {
    const result = await updateAccount(isValidDataForm.data);

    return {
      success: true,
      message: "Account updated successfully.",
      state: result,
    };
  } catch (error) {
    if (error instanceof Error) {
      return {
        success: false,
        state: isValidDataForm.data,
        errors: { other: [error.message] },
      };
    }
    console.error("unknown error:", error);
    return {
      success: false,
      state: isValidDataForm.data,
      errors: { other: ["Unknown error updating account"] },
    };
  }
}
