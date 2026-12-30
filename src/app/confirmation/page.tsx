"use client";

import { useState } from "react";
import Link from "next/link";

const steps = ["Choose seats", "Passenger details", "Payment", "Confirmation"];

type Booking = {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  duration: string;
  bus: string;
  passengers: number;
  seats: string[];
  totalPrice: number;
  ticketFare: number;
  bookingFee: number;
  passenger: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  status: string;
  bookingDate: string;
};

function Barcode({ value }: { value: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < value.length * 4; i++) {
    const code = value.charCodeAt(i % value.length) + i * 7;
    const w = (code % 3) + 1;
    if (i % 2 === 0) bars.push({ x, w });
    x += w + 1;
  }
  return (
    <svg viewBox={`0 0 ${x} 60`} preserveAspectRatio="none" className="h-16 w-full">
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={60} fill="#12306b" />
      ))}
    </svg>
  );
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }).toUpperCase();
  } catch {
    return dateStr.toUpperCase();
  }
}

function formatDateLong(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function extractTripCode(bus: string): string {
  const match = bus.match(/SR\s*(\d+)/i);
  return match ? `SR ${match[1]}` : "SR 102";
}

function boardingPoint(from: string): string {
  if (from.toLowerCase().includes("san francisco")) {
    return "Salesforce Transit Center, Bay 12";
  }
  if (from.toLowerCase().includes("san jose")) {
    return "San Jose Diridon Station";
  }
  if (from.toLowerCase().includes("san diego")) {
    return "San Diego Central Station";
  }
  if (from.toLowerCase().includes("sacramento")) {
    return "Sacramento Valley Station";
  }
  if (from.toLowerCase().includes("oakland")) {
    return "Oakland Coliseum Station";
  }
  return "Main Terminal";
}

function boardingAddress(from: string): string {
  if (from.toLowerCase().includes("san francisco")) {
    return "425 Mission St, San Francisco, CA";
  }
  return "";
}

export default function ConfirmationPage() {
  const [booking, setBooking] = useState<Booking | null>(loadBooking);

  if (!booking) {
    return (
      <main className="min-h-screen bg-[#f5f7fc]">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-[#12306b]">No Booking Found</h1>
          <p className="mt-3 text-gray-500">Please complete your booking first.</p>
          <Link href="/search-trips" className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            Search Trips
          </Link>
        </div>
      </main>
    );
  }

  const [depTime, arrTime] = booking.time.split(" – ");
  const ticketFare = booking.ticketFare * booking.passengers;
  const total = (ticketFare + booking.bookingFee).toFixed(2);

  return (
    <main className="min-h-screen bg-[#f5f7fc]">
      <div className="mx-auto max-w-6xl px-6 py-8">

        <Link href="/" className="text-xs font-semibold text-blue-600 print:hidden">
          ← Back to home
        </Link>

        <ol className="mt-4 flex items-center gap-3 text-xs font-semibold text-blue-600 print:hidden">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span>{String(i + 1).padStart(2, "0")} {s}</span>
              {i < steps.length - 1 && <span className="h-px w-10 bg-blue-300" />}
            </li>
          ))}
        </ol>

        <h1 className="mt-6 text-4xl font-bold text-[#12306b]">
          You&apos;re all set, {booking.passenger.firstName}!
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Your ride is confirmed. Keep your booking reference to find your ticket.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* Left: boarding pass */}
          <div>
            <section className="rounded-2xl border border-gray-200 bg-white p-6">
              <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-[11px] font-semibold text-green-800">
                ✓ Booking confirmed
              </span>
              <h2 className="mt-5 text-2xl font-bold text-[#12306b]">SwiftRide boarding pass</h2>

              <p className="mt-4 text-[10px] font-semibold uppercase text-gray-500">
                Booking reference
              </p>
              <p className="text-2xl font-bold text-blue-600">{booking.id}</p>

              <hr className="my-5" />

              <p className="text-sm font-bold uppercase text-[#12306b]">
                {booking.from} → {booking.to}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {formatDateLong(booking.date)} · {depTime} – {arrTime}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-[#12306b]">Passenger</p>
                  <p className="text-xs font-bold text-[#12306b]">
                    {booking.passenger.firstName} {booking.passenger.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#12306b]">Seat / service</p>
                  <p className="text-xs font-bold text-[#12306b]">
                    {booking.seats.join(", ")} · {booking.bus.split(" · ")[0] ?? "Premium"} / {extractTripCode(booking.bus)}
                  </p>
                </div>
              </div>

              <div className="mt-6 text-xs text-gray-500">
                <p>Boarding at 07:45</p>
                <p>{boardingPoint(booking.from)}</p>
                {boardingAddress(booking.from) && <p>{boardingAddress(booking.from)}</p>}
              </div>

              <div className="mt-6">
                <Barcode value={booking.id.replace(/-/g, "") + booking.seats.join("")} />
                <p className="mt-1 text-[9px] text-gray-500">
                  {booking.id.replace(/-/g, "")} · {booking.seats.join(", ")}
                </p>
              </div>

              <p className="mt-6 text-[11px] text-gray-500">
                Show this ticket and a valid ID when boarding.
              </p>
            </section>

            <button
              onClick={() => window.print()}
              className="mt-4 w-full rounded-lg bg-blue-600 py-4 text-sm font-semibold text-white hover:bg-blue-700 print:hidden"
            >
              Download ticket ↓
            </button>
            <p className="mt-3 text-xs text-gray-500 print:hidden">
              Need to make a change?{" "}
              <Link href="/my-bookings" className="font-semibold text-blue-600">
                Visit My bookings.
              </Link>
            </p>
          </div>

          {/* Right: journey summary */}
          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#12306b]">Your journey</h2>
            <p className="mt-3 text-[11px] font-bold text-blue-600">{formatDate(booking.date)}</p>

            <p className="mt-3 text-sm font-bold text-[#12306b]">
              {depTime} <span className="ml-1">{booking.from}</span>
            </p>
            <p className="my-1 text-xs text-gray-500">↓ {booking.duration}</p>
            <p className="text-sm font-bold text-[#12306b]">
              {arrTime} <span className="ml-1">{booking.to}</span>
            </p>

            <p className="mt-4 text-xs text-gray-500">{booking.bus}</p>
            <p className="text-xs text-gray-500">
              {booking.passengers} adult · Seat {booking.seats.join(", ")}
            </p>

            <hr className="my-4" />
            <div className="flex justify-between text-xs text-gray-600">
              <span>Ticket fare</span>
              <b className="text-[#12306b]">${ticketFare.toFixed(2)}</b>
            </div>
            <div className="mt-2 flex justify-between text-xs text-gray-600">
              <span>Booking fee</span>
              <b className="text-[#12306b]">${booking.bookingFee.toFixed(2)}</b>
            </div>

            <hr className="my-4" />
            <div className="flex items-end justify-between">
              <span className="text-xs font-bold text-[#12306b]">Total paid</span>
              <span className="text-2xl font-bold text-blue-600">${total}</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function loadBooking(): Booking | null {
  if (typeof window === "undefined") return null;
  const saved = localStorage.getItem("booking_confirmed");
  if (!saved) return null;
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
}