// src/services/bookingService.ts

const USE_MOCK = true; // set to false when Spring Boot is running
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export type BookingSummary = {
  reference: string;
  status: "CONFIRMED" | "CANCELLED";
  displayStatus: "CONFIRMED" | "COMPLETED" | "CANCELLED";
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  seats: string[];
  total: number;
  boardingPoint: string;
  canCancel: boolean;
};

let mockBookings: BookingSummary[] = [
  {
    reference: "SR-261218-0842",
    status: "CONFIRMED",
    displayStatus: "CONFIRMED",
    origin: "San Francisco",
    destination: "Los Angeles",
    departureTime: "2026-12-18T08:00:00",
    arrivalTime: "2026-12-18T14:30:00",
    seats: ["A3"],
    total: 31,
    boardingPoint: "Salesforce Transit Center, Bay 12",
    canCancel: true,
  },
  {
    reference: "SR-260504-0216",
    status: "CONFIRMED",
    displayStatus: "COMPLETED",
    origin: "San Diego",
    destination: "Los Angeles",
    departureTime: "2026-05-04T09:30:00",
    arrivalTime: "2026-05-04T12:00:00",
    seats: ["B2"],
    total: 21,
    boardingPoint: "San Diego Central Station",
    canCancel: false,
  },
  {
    reference: "SR-260412-0075",
    status: "CANCELLED",
    displayStatus: "CANCELLED",
    origin: "San Francisco",
    destination: "Sacramento",
    departureTime: "2026-04-12T12:00:00",
    arrivalTime: "2026-04-12T13:45:00",
    seats: ["C4"],
    total: 17,
    boardingPoint: "Salesforce Transit Center, Bay 4",
    canCancel: false,
  },
];

export async function getMyBookings(
  filter: "all" | "upcoming" | "past" = "all"
): Promise<BookingSummary[]> {
  if (USE_MOCK) {
    return mockBookings.filter((b) => {
      if (filter === "upcoming") return b.displayStatus === "CONFIRMED";
      if (filter === "past") return b.displayStatus !== "CONFIRMED";
      return true;
    });
  }
  const res = await fetch(`${API_URL}/api/bookings/my?filter=${filter}`);
  if (!res.ok) throw new Error("Could not load bookings");
  return res.json();
}

export async function getBooking(reference: string): Promise<BookingSummary> {
  if (USE_MOCK) {
    const found = mockBookings.find((b) => b.reference === reference);
    if (!found) throw new Error("Booking not found");
    return found;
  }
  const res = await fetch(`${API_URL}/api/bookings/${reference}`);
  if (!res.ok) throw new Error("Booking not found");
  return res.json();
}

export async function cancelBooking(reference: string): Promise<void> {
  if (USE_MOCK) {
    mockBookings = mockBookings.map((b) =>
      b.reference === reference
        ? { ...b, status: "CANCELLED", displayStatus: "CANCELLED", canCancel: false }
        : b
    );
    return;
  }
  const res = await fetch(`${API_URL}/api/bookings/${reference}/cancel`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Cannot cancel this booking");
}