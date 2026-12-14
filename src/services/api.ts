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

export const CITIES = ["San Francisco", "Los Angeles"];

const amenities = ["Wi-Fi", "AC", "USB charging"];
const route = { from: "San Francisco", to: "Los Angeles", amenities };

const SAMPLE_TRIPS: Trip[] = [
  { ...route, id: "SR 102", busType: "Premium", departure: "08:00", arrival: "14:30", duration: "6h 30m", price: 29, seatsLeft: 12, bestValue: true },
  { ...route, id: "SR 104", busType: "Standard", departure: "10:30", arrival: "17:00", duration: "6h 30m", price: 25, seatsLeft: 8 },
  { ...route, id: "SR 106", busType: "Express", departure: "13:00", arrival: "19:15", duration: "6h 15m", price: 35, seatsLeft: 6 },
  { ...route, id: "SR 108", busType: "Premium", departure: "17:00", arrival: "23:30", duration: "6h 30m", price: 29, seatsLeft: 16 },
];

// Replace the body with a fetch() to your Spring Boot API when it is ready.
export async function getTrips(): Promise<Trip[]> {
  return SAMPLE_TRIPS;
}

export function timeSlot(departure: string): TimeSlot {
  const hour = Number(departure.slice(0, 2));
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}