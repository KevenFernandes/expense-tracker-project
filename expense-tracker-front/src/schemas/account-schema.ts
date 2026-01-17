import z from "zod";

export const accountZodSchema = z.object({
  _id: z.string().optional(),
  name: z
    .string({ error: "The name needs to be a string." })
    .min(1, { error: "The name is required" }),
  type: z
    .enum(["debit", "credit"], {
      error: "Invalid choice, choose between: [debit or credit]",
    })
    .default("debit"),
  currency: z
    .enum(["BRL", "USD", "EUR", "JPY", "ARS"], {
      error: "Invalid choice, choose between: [BRL, USD, EUR, JPY, ARS]",
    })
    .default("BRL"),
  balance: z.coerce
    .number()
    .positive({ error: "The number must be greater than 0." }),
});

export type AccountZodTypes = z.infer<typeof accountZodSchema>;
