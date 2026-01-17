"use server";

import { createCategory } from "@/src/api/category";
import { categoryZodSchema } from "@/src/schemas/category-schema";
import {
  CategoryFormState,
  CategoryInterface,
} from "@/src/types/category-type";
import z from "zod";

export async function createCategoryAction(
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

  console.log(formData);

  if (!isValidData.success) {
    return {
      success: false,
      errors: z.flattenError(isValidData.error).fieldErrors,
      state: prevState.state,
    };
  }

  const { _id: _, ...prevData } = isValidData.data as CategoryInterface;

  try {
    const result = await createCategory(prevData);

    return {
      success: true,
      message: `Category [${result.name}] created successfully.`,
      state: result,
    };
  } catch (error) {
    console.error(error);
    if (error instanceof Error) {
      return {
        success: false,
        errors: { other: [error.message] },
        state: isValidData.data,
      };
    }
    return {
      success: false,
      errors: { other: ["unknown error when creating category"] },
      state: isValidData.data,
    };
  }
}
