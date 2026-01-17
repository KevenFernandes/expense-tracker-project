import { getSession } from "@/src/lib/session";
import { updatePasswordZodSchema } from "@/src/schemas/password-update-schema";
import { StateFormUpdatePassword } from "@/src/types/user-type";
import z from "zod";

export async function updatePasswordAction(
  prevState: StateFormUpdatePassword,
  formData: FormData
): Promise<StateFormUpdatePassword> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invalid data"] },
    };
  }

  const updateFormData = Object.fromEntries(formData);
  const isValidData = updatePasswordZodSchema.safeParse(updateFormData);

  if (!isValidData.success) {
    return {
      success: false,
      state: prevState.state,
      errors: z.flattenError(isValidData.error).fieldErrors,
    };
  }

  try {
    const token = await getSession();
    const response = await fetch("http://localhost:3001/user/update/password", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(isValidData.data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        state: prevState.state,
        errors: { other: [result.message || "unknowm erro updating password"] },
      };
    }

    return {
      success: true,
      state: prevState.state,
      message: "Password updating successfully",
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        success: false,
        state: prevState.state,
        errors: { other: [error.message] },
      };
    }
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Unknown erro updating password"] },
    };
  }
}
