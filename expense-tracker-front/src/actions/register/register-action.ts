import { registerZodSchema } from "@/src/schemas/register-schema";
import { RegisterFormState } from "@/src/types/register-types";
import z from "zod";

export async function registerAction(
  prevState: RegisterFormState,
  formData: FormData
): Promise<RegisterFormState> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invalid data"] },
    };
  }

  const username = formData.get("username") as string;
  const email = formData.get("email") as string;

  const returnState = {
    username,
    email,
    password: "",
  };

  const dataFormRegister = Object.fromEntries(formData);
  const isValidData = registerZodSchema.safeParse(dataFormRegister);

  if (!isValidData.success) {
    return {
      success: false,
      state: returnState,
      errors: z.flattenError(isValidData.error).fieldErrors,
    };
  }

  try {
    const response = await fetch("http://localhost:3001/user", {
      method: "POST",
      body: JSON.stringify(dataFormRegister),
      headers: { "Content-Type": "application/json" },
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        state: returnState,
        errors: { other: [result.message] },
      };
    }

    return {
      success: true,
      message: "Account created successfully.",
      state: {
        username: "",
        email: "",
        password: "",
      },
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        success: false,
        state: returnState,
        errors: { other: [error.message] },
      };
    }
    console.error("unknown error:", error);
    return {
      success: false,
      state: returnState,
      errors: { other: ["unknown error when registering user"] },
    };
  }
}
