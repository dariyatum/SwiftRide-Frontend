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

const amenities = ["Wi-Fi", "AC", "USB charging"];
const route = { from: "San Francisco", to: "Los Angeles", amenities };

const SAMPLE_TRIPS: Trip[] = [
  { ...route, id: "SR 102", busType: "Premium", departure: "08:00", arrival: "14:30", duration: "6h 30m", price: 29, seatsLeft: 12, bestValue: true },
  { ...route, id: "SR 104", busType: "Standard", departure: "10:30", arrival: "17:00", duration: "6h 30m", price: 25, seatsLeft: 8 },
  { ...route, id: "SR 106", busType: "Express", departure: "13:00", arrival: "19:15", duration: "6h 15m", price: 35, seatsLeft: 6 },
  { ...route, id: "SR 108", busType: "Premium", departure: "17:00", arrival: "23:30", duration: "6h 30m", price: 29, seatsLeft: 16 },
];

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

// ---------- Admin schedules ----------
const BUS_SEATS: Record<string, number> = {
  "BUS-001": 24, "BUS-002": 28, "BUS-003": 20, "BUS-005": 28, "BUS-006": 24,
};

const TRIP_BUSES: Record<string, string> = {
  "SR 102": "BUS-001", "SR 104": "BUS-002", "SR 106": "BUS-003", "SR 108": "BUS-006",
};

let schedules: Schedule[] = [
  ...SAMPLE_TRIPS.map((t): Schedule => ({
    id: t.id,
    routeId: "RT-001",
    busId: TRIP_BUSES[t.id],
    date: "2026-06-18",
    departure: t.departure,
    arrival: t.arrival,
    price: t.price,
    sold: BUS_SEATS[TRIP_BUSES[t.id]] - t.seatsLeft,
    status: "open",
  })),
  { id: "SR 201", routeId: "RT-002", busId: "BUS-005", date: "2026-06-18", departure: "09:30", arrival: "12:00", price: 19, sold: 14, status: "open" },
];

function validate(s: Schedule) {
  if (!s.date || !s.departure || !s.arrival) throw new Error("Please fill in all fields.");
  if (s.arrival <= s.departure) throw new Error("Arrival must be after departure.");
  if (!(s.price > 0)) throw new Error("Ticket price must be more than 0.");
  if (s.sold > BUS_SEATS[s.busId]) throw new Error("This bus has fewer seats than already sold.");

  const conflict = schedules.find(
    (o) =>
      o.id !== s.id && o.busId === s.busId && o.date === s.date &&
      s.departure < o.arrival && o.departure < s.arrival,
  );
  if (conflict) throw new Error(`${s.busId} is already used by ${conflict.id}.`);
}

// Replace these with fetch() calls to Spring Boot later.
export async function getSchedules(): Promise<Schedule[]> {
  return [...schedules];
}

export async function createSchedule(data: Schedule): Promise<Schedule> {
  const next = Math.max(...schedules.map((s) => Number(s.id.slice(3)))) + 1;
  const item: Schedule = { ...data, id: `SR ${next}`, sold: 0 };
  validate(item);
  schedules = [...schedules, item];
  return item;
}

export async function updateSchedule(data: Schedule): Promise<Schedule> {
  const old = schedules.find((s) => s.id === data.id);
  if (!old) throw new Error("Schedule not found.");
  const item: Schedule = { ...data, sold: old.sold };
  validate(item);
  schedules = schedules.map((s) => (s.id === item.id ? item : s));
  return item;
}

export async function setScheduleStatus(id: string, status: Status): Promise<Schedule> {
  const old = schedules.find((s) => s.id === id);
  if (!old) throw new Error("Schedule not found.");
  const item: Schedule = { ...old, status };
  schedules = schedules.map((s) => (s.id === id ? item : s));
  return item;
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

const makeRoute = (
  id: string, from: string, to: string, distance: number,
  duration: number, fromStop: string, toStop: string,
): Route => ({ id, from, to, distance, duration, fromStop, toStop, status: "Active" });

const SF = "Salesforce Transit Center";
const LA = "Union Station, Bay 4";
const SD = "Santa Fe Depot";
const SAC = "Sacramento Valley Station";

let routes: Route[] = [
  makeRoute("RT-001", "San Francisco", "Los Angeles", 382, 390, SF, LA),
  makeRoute("RT-002", "San Diego", "Los Angeles", 120, 150, SD, LA),
  makeRoute("RT-003", "San Francisco", "Sacramento", 87, 105, SF, SAC),
  makeRoute("RT-004", "Los Angeles", "San Diego", 120, 150, LA, SD),
  makeRoute("RT-005", "Sacramento", "San Francisco", 87, 105, SAC, SF),
  makeRoute("RT-006", "Los Angeles", "San Francisco", 382, 390, LA, SF),
  makeRoute("RT-007", "Los Angeles", "Sacramento", 385, 375, LA, SAC),
  makeRoute("RT-008", "Sacramento", "Los Angeles", 385, 375, SAC, LA),
];

// Replace these with fetch() calls to Spring Boot later.
export async function getRoutes(): Promise<Route[]> {
  return [...routes];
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

  if (isNew) {
    const next = Math.max(0, ...routes.map((r) => Number(r.id.slice(3)))) + 1;
    item.id = `RT-${String(next).padStart(3, "0")}`;
    routes = [...routes, item];
  } else {
    routes = routes.map((r) => (r.id === item.id ? item : r));
  }
  return item;
}

export async function deleteRoute(id: string): Promise<void> {
  if (schedules.some((s) => s.routeId === id))
    throw new Error(`${id} is used by a schedule, so it can't be deleted.`);
  routes = routes.filter((r) => r.id !== id);
}