// src/context/BookingContext.tsx
"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type Passenger = { firstName: string; lastName: string; email: string; phone: string };
export type BookingDraft = {
  scheduleId: number | null;
  seats: { id: number; label: string }[];
  passengers: Passenger[];
};

const empty: BookingDraft = { scheduleId: null, seats: [], passengers: [] };
const Ctx = createContext<{ draft: BookingDraft; setDraft: (d: BookingDraft) => void }>({
  draft: empty,
  setDraft: () => {},
});

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [draft, setDraft] = useState<BookingDraft>(empty);
  return <Ctx.Provider value={{ draft, setDraft }}>{children}</Ctx.Provider>;
};
export const useBooking = () => useContext(Ctx);