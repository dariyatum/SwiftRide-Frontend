"use server";

import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";

// Remove any trailing "/" or "/api" from the base URL
const API_URL = (process.env.API_URL ?? "http://localhost:8080")
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");

export async function callBackend(path: string, method = "GET", body?: string) {
  // Turn "/api/api/routes" into "/api/routes"
  const cleanPath = path.replace(/^(\/api)+\//, "/api/");

  // Check the resolved URL, so "/api/../something" is rejected
  const url = new URL(`${API_URL}${cleanPath}`);
  if (!cleanPath.startsWith("/api/") || !url.pathname.startsWith("/api/")) {
    throw new Error("Invalid path.");
  }

  const session = await decrypt((await cookies()).get("session")?.value);
  const headers = new Headers({ "Content-Type": "application/json" });
  if (session?.accessToken) headers.set("Authorization", `Bearer ${session.accessToken}`);

  const res = await fetch(url, { method, headers, body, cache: "no-store" });
  return { status: res.status, text: await res.text() };
}