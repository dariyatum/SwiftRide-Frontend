import { z } from "zod";

export const LoginSchema = z.object({
  email: z.email({ error: "Enter a valid email." }),
  password: z.string().min(1, { error: "Enter your password." }),
});

export const RegisterSchema = z
  .object({
    fullName: z.string().trim().min(2, { error: "Enter your full name." }),
    email: z.email({ error: "Enter a valid email." }),
    phone: z.string().trim().min(6, { error: "Enter your phone number." }),
    password: z.string().min(8, { error: "Use at least 8 characters." }),
    confirmPassword: z.string(),
    terms: z.literal("on", { error: "Accept the terms to continue." }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    error: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type FormState =
  | {
      errors?: Record<string, string[] | undefined>;
      message?: string;
      values?: Record<string, string>;
    }
  | undefined;
