"use client";

import { useActionState } from "react";
import { register } from "@/app/actions/auth";

const inputClass = "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2";

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  defaultValue,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  error?: string[];
}) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700">
        {label}
        <input
          name={name}
          type={type}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          className={inputClass}
        />
      </label>
      {error && <p className="mt-1 text-sm text-red-600">{error[0]}</p>}
    </div>
  );
}

export default function RegisterForm() {
  const [state, action, pending] = useActionState(register, undefined);
  const v = state?.values;
  const e = state?.errors;

  return (
    <form action={action} className="flex flex-col gap-4">
      <Field
        label="Full name"
        name="fullName"
        autoComplete="name"
        defaultValue={v?.fullName}
        error={e?.fullName}
      />
      <Field
        label="Email address"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={v?.email}
        error={e?.email}
      />
      <Field
        label="Phone number"
        name="phone"
        type="tel"
        autoComplete="tel"
        defaultValue={v?.phone}
        error={e?.phone}
      />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        error={e?.password}
      />
      <Field
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        error={e?.confirmPassword}
      />

      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input type="checkbox" name="terms" /> I agree to the Terms and Privacy
        Policy
      </label>
      {e?.terms && <p className="text-sm text-red-600">{e.terms[0]}</p>}

      {state?.message && (
        <p className="text-sm text-red-600" role="alert">
          {state.message}
        </p>
      )}

      <button
        disabled={pending}
        className="rounded-lg bg-blue-600 py-2.5 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
