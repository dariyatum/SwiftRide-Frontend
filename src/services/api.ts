import { callBackend } from "./backend";

export type BusType = "Standard" | "Premium" | "Express";
export type TimeSlot = "morning" | "afternoon" | "evening";
export type SortKey = "earliest" | "cheapest";

export type Trip = {
  id: string; // route code, e.g. "SR 102"
  busType: BusType;
  from: string;
  to: string;
  departure: string; // "HH:mm"
  arrival: string;
  duration: string;
  price: number;
  seatsLeft: number;
  amenities: string[];
  bestValue?: boolean;
};

export type Search = { from: string; to: string; date: string; passengers: number };

export type Status = "open" | "paused";

export type Schedule = {
  id: string;
  routeId: string;
  busId: string;
  date: string; // "YYYY-MM-DD"
  departure: string; // "HH:mm"
  arrival: string;
  price: number;
  sold: number;
  status: Status;
};

export const CITIES = ["San Francisco", "Los Angeles"];

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

// The backend sends "STANDARD"; the UI expects "Standard".
const toBusType = (value: string) =>
  (value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()) as BusType;

// With no argument it returns all trips. The backend needs from, to and date together.
export async function getTrips(search?: Pick<Search, "from" | "to" | "date">): Promise<Trip[]> {
  const query =
    search?.from && search.to && search.date
      ? `?${new URLSearchParams({ from: search.from, to: search.to, date: search.date })}`
      : "";

  const res = await fetch(`${API_URL}/api/trips${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Could not load trips (${res.status}).`);

  const trips: Trip[] = await res.json();
  return trips.map((t) => ({ ...t, busType: toBusType(t.busType) }));
}

export function timeSlot(departure: string): TimeSlot {
  const hour = Number(departure.slice(0, 2));
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}

// ---------- API helper ----------
async function request(path: string, init?: RequestInit): Promise<Response> {
  let res: Response;
  if (typeof window === "undefined") {
    res = await fetch(`${API_URL}${path}`, {
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      ...init,
    });
  } else {
    // Browser calls go through the server, which adds the token
    const r = await callBackend(path, init?.method, init?.body as string | undefined);
    res = new Response(r.status === 204 ? null : r.text, { status: r.status });
  }
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message || `Request failed (${res.status}).`);
  }
  return res;
}

// ---------- Admin schedules ----------
// Spring sends "OPEN" and "08:00:00"; the UI expects "open" and "08:00".
const toSchedule = (s: Schedule): Schedule => ({
  ...s,
  departure: s.departure.slice(0, 5),
  arrival: s.arrival.slice(0, 5),
  status: s.status.toLowerCase() as Status,
});

const toBody = (s: Schedule) => JSON.stringify({ ...s, status: s.status.toUpperCase() });

const schedulePath = (id: string) => `/api/schedules/${encodeURIComponent(id)}`;

export async function getSchedules(): Promise<Schedule[]> {
  const res = await request("/api/schedules");
  const list: Schedule[] = await res.json();
  return list.map(toSchedule);
}

export async function createSchedule(data: Schedule): Promise<Schedule> {
  const res = await request("/api/schedules", { method: "POST", body: toBody(data) });
  return toSchedule(await res.json());
}

export async function updateSchedule(data: Schedule): Promise<Schedule> {
  const res = await request(schedulePath(data.id), { method: "PUT", body: toBody(data) });
  return toSchedule(await res.json());
}

export async function setScheduleStatus(id: string, status: Status): Promise<Schedule> {
  const res = await request(`${schedulePath(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status: status.toUpperCase() }),
  });
  return toSchedule(await res.json());
}

export async function deleteSchedule(id: string): Promise<void> {
  await request(schedulePath(id), { method: "DELETE" });
}

// ---------- Admin routes ----------
export type RouteStatus = "Active" | "Inactive";

export type Route = {
  id: string;
  from: string;
  to: string;
  distance: number; // miles
  duration: number; // minutes
  fromStop: string;
  toStop: string;
  status: RouteStatus;
};

const requestRoute = (path: string, init?: RequestInit) => request(`/api/routes${path}`, init);

export async function getRoutes(): Promise<Route[]> {
  const res = await requestRoute("");
  return res.json();
}

export async function saveRoute(data: Route, isNew: boolean): Promise<Route> {
  const item: Route = {
    ...data,
    from: data.from.trim(),
    to: data.to.trim(),
    fromStop: data.fromStop.trim(),
    toStop: data.toStop.trim(),
  };

  if (!item.from || !item.to || !item.fromStop || !item.toStop)
    throw new Error("Please fill in all fields.");
  if (item.from.toLowerCase() === item.to.toLowerCase())
    throw new Error("Departure and destination must be different.");
  if (!(item.distance > 0) || !(item.duration > 0))
    throw new Error("Distance and duration must be more than 0.");

  const res = await requestRoute(isNew ? "" : `/${encodeURIComponent(item.id)}`, {
    method: isNew ? "POST" : "PUT",
    body: JSON.stringify(item),
  });
  return res.json();
}

export async function deleteRoute(id: string): Promise<void> {
  const schedules = await getSchedules();
  if (schedules.some((s) => s.routeId === id))
    throw new Error(`${id} is used by a schedule, so it can't be deleted.`);
  await requestRoute(`/${encodeURIComponent(id)}`, { method: "DELETE" });
}

// ---------- Auth ----------

const AUTH_URL = process.env.API_URL ?? API_URL;

export type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
};
type AuthResponse = { user: ApiUser; accessToken: string };

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${AUTH_URL}${path}`, {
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