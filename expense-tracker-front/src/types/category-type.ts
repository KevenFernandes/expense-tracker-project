import { CategoryZodTypes } from "../schemas/category-schema";
import { colorsStyleMap, iconsMap } from "../shared/constants";

export type IconsCategoryTypes = keyof typeof iconsMap;
export type ColorCategoryTypes = keyof typeof colorsStyleMap;
export type ExpenseCategoryTypes = "expense" | "income" | "transfer";

export interface CategoryInterface {
  _id: string;
  name: string;
  type: ExpenseCategoryTypes;
  icon: IconsCategoryTypes;
  color: ColorCategoryTypes;
}

export type CategoryFormState = {
  success: boolean;
  state: CategoryInterface | CategoryZodTypes;
  errors?: {
    name?: string[];
    type?: string[];
    icon?: string[];
    color?: string[];
    other?: string[];
  };
  message?: string;
};

export const initialStateCategory: CategoryInterface = {
  _id: "",
  name: "",
  type: "expense",
  icon: "food",
  color: "red",
};
