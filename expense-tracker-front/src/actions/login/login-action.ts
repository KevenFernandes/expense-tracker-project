"use server";
import { loginZodSchema } from "@/src/schemas/login-schema";
import { LoginFormState } from "@/src/types/login-types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import z from "zod";

export async function loginAction(
  prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invalid data."] },
    };
  }

  const dataForm = Object.fromEntries(formData);
  const isValidData = loginZodSchema.safeParse(dataForm);

  const email = dataForm.email as string;

  const returnState = { email, password: "" };

  if (!isValidData.success) {
    return {
      success: false,
      errors: z.flattenError(isValidData.error).fieldErrors,
      state: returnState,
    };
  }

  try {
    const response = await fetch("http://localhost:3001/auth/login", {
      method: "POST",
      body: JSON.stringify(isValidData.data),
      headers: { "Content-Type": "application/json" },
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        state: returnState,
        success: false,
        errors: { other: [result.message] },
      };
    } else {
      const { access_token } = result;

      const cookiesStore = await cookies();
      cookiesStore.set({
        name: "auth_token",
        value: access_token,
        httpOnly: true,
        path: "/",
        maxAge: 60 * 60 * 24,
        secure: process.env.NODE_ENV === "production",
      });
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        success: false,
        errors: { other: [error.message] },
        state: returnState,
      };
    }
    console.error("unknown error:", error);
    return {
      success: false,
      errors: { other: ["Unknown erro when login user."] },
      state: returnState,
    };
  }

  redirect("/dashboard");
}
