import z from "zod";

export const loginZodSchema = z.object({
  email: z
    .email({ error: "Email is invalid" })
    .min(1, { error: "Email is required." })
    .trim(),
  password: z
    .string()
    .min(6, { error: "The password must be at least 6 characters long." }),
});

export type LoginZodType = z.infer<typeof loginZodSchema>;
