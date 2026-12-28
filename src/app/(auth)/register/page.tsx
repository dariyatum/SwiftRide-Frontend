import Link from "next/link";
import RegisterForm from "./register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-2">
      <section className="hidden rounded-2xl bg-blue-50 p-10 md:block">
        <h2 className="text-3xl font-extrabold uppercase text-[#133b70]">
          Make room for what's next.
        </h2>
        {/* illustration from the design goes here */}
      </section>
      <section className="rounded-2xl border border-slate-100 bg-white p-8">
        <h1 className="text-xl font-bold text-[#133b70]">
          Create your account
        </h1>
        <p className="mb-6 text-sm text-slate-500">
          Book faster and keep all your trips in one place.
        </p>
        <RegisterForm />
        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-blue-600">
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
