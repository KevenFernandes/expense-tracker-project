"use server";

import { updateCategory } from "@/src/api/category";
import { categoryZodSchema } from "@/src/schemas/category-schema";
import {
  CategoryFormState,
  CategoryInterface,
} from "@/src/types/category-type";
import z from "zod";

export async function updateCategoryAction(
  prevState: CategoryFormState,
  formData: FormData
): Promise<CategoryFormState> {
  if (!(formData instanceof FormData)) {
    return {
      success: false,
      state: prevState.state,
      errors: { other: ["Invalid Data"] },
    };
  }

  const formCategoryData = Object.fromEntries(formData);
  const isValidData = categoryZodSchema.safeParse(formCategoryData);

  if (!isValidData.success) {
    return {
      success: false,
      errors: z.flattenError(isValidData.error).fieldErrors,
      state: prevState.state,
    };
  }

  const { _id, ...updatedData } = isValidData.data as CategoryInterface;

  try {
    const result = await updateCategory({ _id, data: updatedData });

    return {
      success: true,
      message: `Category [${result.name}] updated successfully.`,
      state: result,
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
      errors: { other: ["Unknown error updating category"] },
    };
  }
}
