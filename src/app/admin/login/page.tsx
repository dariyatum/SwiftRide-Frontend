import Image from "next/image";
import AdminLoginForm from "./login-form";

export default function AdminLoginPage() {
  return (
    // Covers the shared header and footer, which this design doesn't have
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-page">
      <div className="mx-auto grid min-h-full max-w-[1440px] content-center items-start gap-8 px-4 py-10 lg:grid-cols-[minmax(0,664px)_minmax(0,480px)] lg:gap-[92px] lg:px-16">
        <section className="hidden rounded-3xl bg-hero p-10 pb-8 lg:block">
          <h2 className="text-5xl font-bold uppercase leading-[64px]">
            Make room for
            <br />
            what’s next.
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-6 text-muted">
            A new city. A familiar face. A fresh perspective. Your next good
            journey starts with SwiftRide.
          </p>
          <Image
            src="/hero.png"
            alt="A blue shuttle driving along a coastal road"
            width={584}
            height={371}
            className="mt-20 h-auto w-full"
          />
          <p className="mt-9 font-bold text-navy">
            ★ 4.9 / 5 from 2,400+ happy riders
          </p>
        </section>

        <section className="rounded-2xl border border-line bg-white p-6 md:p-10 lg:min-h-[640px]">
          <h1 className="text-3xl font-bold">Welcome back, Admin</h1>
          <p className="mt-4 text-sm text-muted">
            Log in and pick up where you left off.
          </p>
          <AdminLoginForm />
        </section>
      </div>
    </div>
  );
}
