import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Please enter a valid email."),
  password: z.string().min(1, "Please enter your password."),
});

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Name needs at least 2 letters."),
  email: z.email("Please enter a valid email."),
  password: z.string().min(8, "Password needs at least 8 characters."),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
