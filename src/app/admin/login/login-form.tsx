"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { adminLogin } from "@/app/actions/auth";

const inputClass =
  "mt-2 h-13 w-full rounded-lg border border-line bg-white px-4 text-sm font-normal placeholder:text-muted focus:outline-2 focus:outline-primary";

export default function AdminLoginForm() {
  const [state, action, pending] = useActionState(adminLogin, undefined);
  const [email, setEmail] = useState("");

  return (
    <form action={action} className="mt-10">
      <label className="block text-sm font-bold text-navy">
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="alex.morgan@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </label>
      {state?.errors?.email && (
        <p className="mt-1 text-sm text-danger">{state.errors.email[0]}</p>
      )}

      <label className="mt-7 block text-sm font-bold text-navy">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••••••"
          className={inputClass}
        />
      </label>
      {state?.errors?.password && (
        <p className="mt-1 text-sm text-danger">{state.errors.password[0]}</p>
      )}

      <label className="mt-7 flex items-center gap-1 text-sm text-muted">
        <input type="checkbox" name="remember" defaultChecked />
        Remember me
      </label>
      <Link
        href="/forgot-password"
        className="mt-3 inline-block text-sm font-bold text-primary"
      >
        Forgot password?
      </Link>

      {state?.message && (
        <p className="mt-4 text-sm text-danger" role="alert">
          {state.message}
        </p>
      )}

      <button
        disabled={pending}
        className="mt-8 h-12 w-full rounded-lg bg-primary font-bold text-white hover:bg-primary-hover disabled:opacity-60"
      >
        {pending ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
