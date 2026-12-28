import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decrypt } from "./session";

export const verifySession = cache(async () => {
  const session = await decrypt((await cookies()).get("session")?.value);
  if (!session) redirect("/login");
  return session;
});

export const requireAdmin = cache(async () => {
  const session = await verifySession();
  if (session.role !== "admin") redirect("/admin/login");
  return session;
});
