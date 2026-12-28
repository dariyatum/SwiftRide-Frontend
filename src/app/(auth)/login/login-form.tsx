"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { login } from "@/app/actions/auth";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  const next = useSearchParams().get("next") ?? "";

  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />

      <label className="text-sm font-medium text-slate-700">
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state?.values?.email}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
        />
      </label>
      {state?.errors?.email && (
        <p className="text-sm text-red-600">{state.errors.email[0]}</p>
      )}

      <label className="text-sm font-medium text-slate-700">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
        />
      </label>
      {state?.errors?.password && (
        <p className="text-sm text-red-600">{state.errors.password[0]}</p>
      )}

      <Link href="/forgot-password" className="self-end text-sm text-blue-600">
        Forgot password?
      </Link>
      {state?.message && (
        <p className="text-sm text-red-600" role="alert">
          {state.message}
        </p>
      )}

      <button
        disabled={pending}
        className="rounded-lg bg-blue-600 py-2.5 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
