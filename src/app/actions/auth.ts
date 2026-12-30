"use server";

import { redirect } from "next/navigation";
import { LoginSchema, RegisterSchema, type FormState } from "@/lib/definitions";
import { createSession, deleteSession } from "@/lib/session";
import { authApi } from "@/services/auth-api";
import { z } from "zod";

// Only allow redirects back to our own pages
const safeNext = (v: FormDataEntryValue | null, fallback: string) =>
  typeof v === "string" && v.startsWith("/") && !v.startsWith("//")
    ? v
    : fallback;

export async function login(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = LoginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return { errors: z.flattenError(parsed.error).fieldErrors };

  try {
    const { user, accessToken } = await authApi.login(
      parsed.data.email,
      parsed.data.password,
    );
    await createSession({ userId: user.id, role: user.role, accessToken });
  } catch {
    return {
      message: "Email or password is incorrect.",
      values: { email: parsed.data.email },
    };
  }
  redirect(safeNext(formData.get("next"), "/my-bookings"));
}

export async function adminLogin(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = LoginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return { errors: z.flattenError(parsed.error).fieldErrors };

  try {
    const { user, accessToken } = await authApi.login(
      parsed.data.email,
      parsed.data.password,
    );
    if (user.role !== "admin")
      return { message: "This account does not have admin access." };
    await createSession({ userId: user.id, role: user.role, accessToken });
  } catch {
    return { message: "Email or password is incorrect." };
  }
  redirect("/admin/dashboard");
}

export async function register(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = {
    fullName: String(formData.get("fullName") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  };
  const parsed = RegisterSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return { errors: z.flattenError(parsed.error).fieldErrors, values };

  const { confirmPassword, terms, ...data } = parsed.data;
  try {
    const { user, accessToken } = await authApi.register(data);
    await createSession({ userId: user.id, role: user.role, accessToken });
  } catch (e) {
    return {
      message:
        e instanceof Error ? e.message : "Could not create your account.",
      values,
    };
  }
  redirect("/");
}

export async function forgotPassword(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = z.email().safeParse(formData.get("email"));
  if (!email.success) return { errors: { email: ["Enter a valid email."] } };

  await authApi.forgotPassword(email.data).catch(() => {});
  // Same answer whether or not the email exists, so no one can probe for accounts
  return {
    message: "If that email has an account, a reset link is on its way.",
  };
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
