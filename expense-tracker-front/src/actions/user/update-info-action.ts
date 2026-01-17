import { updateInfoUser } from "@/src/api/user";
import { updateUserInfoZodSchema } from "@/src/schemas/user-updade-schema";
import { StateFormUserInfo, UserInfoInterface } from "@/src/types/user-type";
import z from "zod";

export async function updateInfoAction(
  prevState: StateFormUserInfo,
  formData: FormData
): Promise<StateFormUserInfo> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invalid data."] },
    };
  }

  console.log(formData);

  const userInfoFormData = Object.fromEntries(formData);
  const isValidData = updateUserInfoZodSchema.safeParse(userInfoFormData);

  if (!isValidData.success) {
    return {
      success: false,
      state: prevState.state,
      errors: z.flattenError(isValidData.error).fieldErrors,
    };
  }

  const { ...user } = isValidData.data as UserInfoInterface;

  try {
    const result = await updateInfoUser(user);

    return {
      success: true,
      state: result,
      mesage: "User info updating successfully",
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
      errors: { other: ["Unknown erro updating user info"] },
    };
  }
}
