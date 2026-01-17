import z from "zod";

export const expenseZodSchema = z.object({
  _id: z.string().trim().optional(),
  description: z
    .string()
    .min(3, { error: "Description must have at least 3 characters" })
    .trim(),
  account: z.string({ error: "Account id must be a string" }).trim().optional(),
  category: z
    .string({ error: "Category id must be a string" })
    .trim()
    .optional(),
  value: z.coerce
    .number({ error: "The value must be a number" })
    .positive({ error: "The value must be a positive" }),
  limitDate: z.iso.date({ error: "Date invalid" }),
  status: z.enum(["completed", "pending", "cancelled"], {
    error: "The choices are: [pending, completed, cancelled]",
  }),
});

export type ExpenseZodTypes = z.infer<typeof expenseZodSchema>;
