import { z } from "zod";

export const sendVerificationEmailSchema = z.object({
  email: z.string().email(),
});

export const verifyEmailSchema = z.object({
  code: z.string(),
  email: z.string().email(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters long."),
    passwordConfirmation: z.string().min(6, "Password must be at least 6 characters long."),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "Password and confirmation must match.",
    path: ["passwordConfirmation"],
  });
