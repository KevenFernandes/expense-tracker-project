import z from "zod";

export const updatePasswordZodSchema = z.object({
  currentPassword: z
    .string({ error: "Current password must be a string" })
    .min(6, { error: "Current password must have at least 6 characters" })
    .trim(),

  newPassword: z
    .string({ error: "New password must be a string" })
    .min(6, { error: "New password must have at least 6 characters" })
    .trim(),
});

export type UpdatePasswordZodTypes = z.infer<typeof updatePasswordZodSchema>;
