"use server";

import { createAccount } from "@/src/api/account";
import { accountZodSchema } from "@/src/schemas/account-schema";
import { AccountFormState } from "@/src/types/account-type";
import z from "zod";

export async function createActionAccount(
  prevState: AccountFormState,
  formData: FormData
): Promise<AccountFormState> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invalid Data"] },
    };
  }

  const formAccountData = Object.fromEntries(formData);
  const isValidAccountData = accountZodSchema.safeParse(formAccountData);

  if (!isValidAccountData.success) {
    return {
      success: false,
      state: prevState.state,
      errors: z.flattenError(isValidAccountData.error).fieldErrors,
    };
  }

  const result = await createAccount(isValidAccountData.data);

  try {
    return {
      success: true,
      state: prevState.state,
      message: `Account [${result.name}] created successfully`,
    };
  } catch (error) {
    console.error(error);
    if (error instanceof Error) {
      return {
        success: false,
        errors: { other: [error.message] },
        state: isValidAccountData.data,
      };
    }
    return {
      success: false,
      errors: { other: ["unknown error when creating account"] },
      state: isValidAccountData.data,
    };
  }
}
