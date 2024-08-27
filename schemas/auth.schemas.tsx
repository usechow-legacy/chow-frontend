import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email must be a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters long."),
});

export const signupSchema = z.object({
  code: z.string({ message: "Enter a valid invite code." }).length(6, "Invite code must be exactly 6 digits."),
  email: z.string().email("Email must be a valid email address."),
  firstname: z
    .string({ message: "First name must be a valid string." })
    .min(2, "First name must be at least 2 characters long."),
  lastname: z
    .string({ message: "Last name must be a valid string." })
    .min(2, "Last name must be at least 2 characters long."),
  password: z
    .string({ message: "Password must be a valid string." })
    .min(6, "Password must be at least 6 characters long."),
});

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
