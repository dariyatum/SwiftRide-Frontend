"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Passenger = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

const blank: Passenger = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

const fields = [
  { key: "firstName", label: "First name", placeholder: "Alex" },
  { key: "lastName", label: "Last name", placeholder: "Morgan" },
  { key: "email", label: "Email address", placeholder: "alex.morgan@email.com", type: "email" as const },
  { key: "phone", label: "Phone number", placeholder: "+1 (415) 555-0128", type: "tel" as const },
];

type TripSummary = {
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
};

function loadTrip(): TripSummary | null {
  if (typeof window === "undefined") return null;
  const saved = sessionStorage.getItem("trip_summary");
  if (!saved) return null;
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
}

function loadSeats(): string[] {
  if (typeof window === "undefined") return [];
  const saved = sessionStorage.getItem("selected_seats");
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function PassengerDetailsPage() {
  const router = useRouter();

  const [trip] = useState<TripSummary | null>(loadTrip);
  const [seats] = useState<string[]>(loadSeats);
  const [list, setList] = useState<Passenger[]>(() => seats.map(() => ({ ...blank })));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveDetails, setSaveDetails] = useState(true);

  const total = trip
    ? (trip.ticketFare * seats.length + trip.bookingFee).toFixed(2)
    : "0.00";

  const update = (i: number, key: keyof Passenger, value: string) =>
    setList((prev) => prev.map((p, idx) => (idx === i ? { ...p, [key]: value } : p)));

  const validate = () => {
    const e: Record<string, string> = {};
    list.forEach((p, i) => {
      if (!p.firstName.trim()) e[`${i}.firstName`] = "Required";
      if (!p.lastName.trim()) e[`${i}.lastName`] = "Required";
      if (!/^\S+@\S+\.\S+$/.test(p.email)) e[`${i}.email`] = "Enter a valid email";
      if (!/^\+?[0-9\s\-()]{7,}$/.test(p.phone)) e[`${i}.phone`] = "Enter a valid phone";
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    sessionStorage.setItem("passengers", JSON.stringify(list));
    sessionStorage.setItem("saveDetails", JSON.stringify(saveDetails));
    router.push("/payment");
  };

  if (!trip) {
    return (
      <main className="min-h-screen bg-page text-navy">
        <div className="container-page py-20 text-center">
          <h1 className="text-2xl font-bold">Loading...</h1>
          <p className="mt-3 text-muted">Please select your trip first.</p>
          <Link href="/search-trips" className="btn btn-primary mt-6">
            Search Trips
          </Link>
        </div>
      </main>
    );
  }

  const [depTime, arrTime] = trip.time.split(" – ");

  return (
    <main className="min-h-screen bg-page text-navy">
      <div className="container-page py-8">

        {/* Back button */}
        <Link
          href="/seat-selection"
          className="mb-7 inline-block text-sm font-semibold text-primary hover:underline"
        >
          ← Back to seat selection
        </Link>

        {/* Progress */}
        <div className="mb-8 flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="text-muted">01 Choose seats</span>
          <span className="text-muted">────</span>
          <span className="text-primary">02 Passenger details</span>
          <span className="text-muted">────</span>
          <span className="text-muted">03 Payment</span>
          <span className="text-muted">────</span>
          <span className="text-muted">04 Confirmation</span>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold sm:text-4xl">Who&apos;s coming along?</h1>
          <p className="mt-2 text-sm text-muted">Add your details for your booking.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">

          {/* Left: forms */}
          <div>
            {list.map((p, i) => (
              <section key={i} className="card mb-4">
                <h2 className="text-lg font-bold text-navy">
                  Passenger {i + 1} · Adult
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Enter your name as it appears on your ID. Seat {seats[i]}.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => (
                    <label key={f.key} className="label">
                      {f.label}
                      <input
                        type={f.type}
                        value={p[f.key]}
                        placeholder={f.placeholder}
                        onChange={(e) => update(i, f.key, e.target.value)}
                        className="input"
                      />
                      {errors[`${i}.${f.key}`] && (
                        <span className="error-text">{errors[`${i}.${f.key}`]}</span>
                      )}
                    </label>
                  ))}
                </div>

                {i === 0 && (
                  <>
                    <p className="mt-6 text-xs text-muted">
                      We&apos;ll show your booking reference after payment.
                    </p>
                    <label className="mt-4 flex items-center gap-2 text-sm text-navy">
                      <input
                        type="checkbox"
                        checked={saveDetails}
                        onChange={(e) => setSaveDetails(e.target.checked)}
                        className="h-4 w-4 accent-blue-600"
                      />
                      Save these details for my next journey
                    </label>
                  </>
                )}
              </section>
            ))}

            <button
              onClick={next}
              className="btn btn-primary w-full py-3"
            >
              Continue to payment →
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Your information is only used for this booking.
            </p>
          </div>

          {/* Right: journey summary */}
          <aside className="card h-fit">
            <h2 className="mb-4 text-lg font-bold">Your journey</h2>

            <p className="mb-3 text-[10px] font-bold uppercase text-primary">
              {trip.date}
            </p>

            <div className="space-y-3">
              <p className="text-sm font-bold">
                {depTime}&nbsp; {trip.from}
              </p>
              <p className="pl-1 text-xs text-muted">
                ↓ &nbsp; {trip.duration}
              </p>
              <p className="text-sm font-bold">
                {arrTime}&nbsp; {trip.to}
              </p>
            </div>

            <div className="my-5 border-t border-line" />

            <p className="text-xs text-muted">{trip.bus}</p>
            <p className="text-xs text-muted">
              {seats.length} adult · Seat {seats.join(", ")}
            </p>

            <div className="my-5 border-t border-line" />

            <div className="space-y-4 text-xs">
              <div className="flex justify-between">
                <span className="text-muted">Ticket fare</span>
                <span className="font-semibold text-navy">
                  ${(trip.ticketFare * seats.length).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Booking fee</span>
                <span className="font-semibold text-navy">
                  ${trip.bookingFee.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="my-5 border-t border-line" />

            <div className="flex items-end justify-between">
              <span className="text-xs font-bold text-navy">Total (USD)</span>
              <span className="text-2xl font-bold text-primary">${total}</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}