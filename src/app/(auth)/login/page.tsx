import Link from "next/link";
import { Suspense } from "react";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-2">
      <section className="hidden rounded-2xl bg-blue-50 p-10 md:block">
        <h2 className="text-3xl font-extrabold uppercase text-[#133b70]">
          Make room for what's next.
        </h2>
        {/* illustration from the design goes here */}
      </section>
      <section className="rounded-2xl border border-slate-100 bg-white p-8">
        <h1 className="text-xl font-bold text-[#133b70]">Welcome back</h1>
        <p className="mb-6 text-sm text-slate-500">
          Log in to manage your trips.
        </p>
        <Suspense>
          <LoginForm />
        </Suspense>
        <p className="mt-6 text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <Link href="/register" className="font-semibold text-blue-600">
            Create one
          </Link>
        </p>
      </section>
    </main>
  );
}
