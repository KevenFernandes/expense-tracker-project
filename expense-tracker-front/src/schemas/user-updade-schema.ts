import z from "zod";

export const updateUserInfoZodSchema = z.object({
  username: z
    .string()
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" ? undefined : val)),

  email: z
    .email()
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" ? undefined : val)),
});

export type UpdateInfoUserZodTypes = z.infer<typeof updateUserInfoZodSchema>;
