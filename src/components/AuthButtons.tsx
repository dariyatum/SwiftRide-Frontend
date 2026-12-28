import Link from "next/link";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { logout } from "@/app/actions/auth";

export function GuestButtons() {
  return (
    <>
      <Link
        href="/login"
        className="rounded-lg border border-slate-200 px-5 py-2 text-[#133b70] hover:bg-slate-50"
      >
        Log in
      </Link>
      <Link
        href="/register"
        className="rounded-lg bg-blue-600 px-7 py-2 text-white hover:bg-blue-700"
      >
        Sign up
      </Link>
    </>
  );
}

export default async function AuthButtons() {
  const session = await decrypt((await cookies()).get("session")?.value);
  if (!session) return <GuestButtons />;

  return (
    <>
      {session.role === "admin" && (
        <Link href="/admin/dashboard" className="px-3 py-2 text-[#133b70]">
          Admin
        </Link>
      )}
      <form action={logout}>
        <button className="rounded-lg border border-slate-200 px-5 py-2 text-[#133b70] hover:bg-slate-50">
          Log out
        </button>
      </form>
    </>
  );
}
