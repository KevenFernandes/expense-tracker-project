import { getSession } from "@/src/lib/session";
import { deleteUserZodSchema } from "@/src/schemas/delete-user";
import { StateFormDeleteUser } from "@/src/types/user-type";
import z from "zod";

export async function deleteUserAction(
  prevState: StateFormDeleteUser,
  formData: FormData
): Promise<StateFormDeleteUser> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invali data"] },
    };
  }

  const deleteFormData = Object.fromEntries(formData);
  const isValidData = deleteUserZodSchema.safeParse(deleteFormData);

  if (!isValidData.success) {
    return {
      success: false,
      state: prevState.state,
      errors: z.flattenError(isValidData.error).fieldErrors,
    };
  }

  try {
    const token = await getSession();

    const response = await fetch("http://localhost:3001/user/delete", {
      method: "DELETE",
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
        errors: { other: [result.mesage || "Unknow error deleting user."] },
      };
    }

    return {
      success: true,
      state: prevState.state,
      message: "User deleted successfully.",
    };
  } catch (error) {
    if (error instanceof Error) {
      return {
        success: false,
        state: prevState.state,
        errors: { other: [error.message] },
      };
    }

    console.error("unknown error:", error);
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["unknown error when deleting user"] },
    };
  }
}
