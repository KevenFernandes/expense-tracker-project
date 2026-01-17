import z from "zod";
import { loginZodSchema } from "./login-schema";

export const deleteUserZodSchema = loginZodSchema.pick({
  password: true,
});

export type DeleteUserZodTypes = z.infer<typeof deleteUserZodSchema>;
