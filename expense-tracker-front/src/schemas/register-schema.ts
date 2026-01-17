import z from "zod";

export const registerZodSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "The name must be at least 3 characters long."),
  email: z.email("Email is invalid").trim(),
  password: z
    .string()
    .trim()
    .min(6, "The password must be at least 6 characters long."),
});

export type RegisterZodType = z.infer<typeof registerZodSchema>;
