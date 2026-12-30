import "server-only";

const API_URL = process.env.API_URL;

export type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
};
type AuthResponse = { user: ApiUser; accessToken: string };

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok)
    throw new Error(
      (await res.json().catch(() => null))?.message ?? "Request failed",
    );
  return res.json();
}

export const authApi = {
  login: (email: string, password: string) =>
    post<AuthResponse>("/auth/login", { email, password }),
  register: (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => post<AuthResponse>("/auth/register", data),
  forgotPassword: (email: string) =>
    post<{ ok: true }>("/auth/forgot-password", { email }),
};
