import z from "zod";
import { colorsKeys, iconsKeys } from "../shared/constants";

export const categoryZodSchema = z.object({
  _id: z.string().optional(),
  name: z
    .string({ error: "The name needs to be a string" })
    .min(3, { error: "The name must have at least 3 characters" })
    .trim(),
  icon: z.enum(iconsKeys, {
    error: `The icon keys must be one of: ${iconsKeys.join(", ")}.`,
  }),
  color: z.enum(colorsKeys, {
    error: `The color keys must be one of: ${colorsKeys.join(", ")}.`,
  }),
  type: z.enum(["expense", "income", "transfer"], {
    error: `The type keys must be one of: expense, income, transfer.`,
  }),
});

export type CategoryZodTypes = z.infer<typeof categoryZodSchema>;
