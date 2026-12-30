// src/app/my-bookings/page.tsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getMyBookings, cancelBooking, BookingSummary } from "@/services/bookingService";

type Tab = "all" | "upcoming" | "past";

const badge: Record<BookingSummary["displayStatus"], { label: string; cls: string }> = {
  CONFIRMED: { label: "Confirmed", cls: "bg-green-100 text-green-800" },
  COMPLETED: { label: "Completed", cls: "bg-blue-50 text-blue-700" },
  CANCELLED: { label: "Cancelled", cls: "bg-red-100 text-red-700" },
};

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });

const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

// Boarding time = departure minus 45 minutes
const boardBy = (iso: string) => fmtTime(new Date(new Date(iso).getTime() - 45 * 60000).toISOString());

export default function MyBookingsPage() {
  const [all, setAll] = useState<BookingSummary[]>([]);
  const [tab, setTab] = useState<Tab>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    getMyBookings("all")
      .then((data) => { setAll(data); setError(""); })
      .catch(() => setError("Could not load your bookings. Please try again."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const upcoming = all.filter((b) => b.displayStatus === "CONFIRMED");
  const past = all.filter((b) => b.displayStatus !== "CONFIRMED");
  const shown = tab === "upcoming" ? upcoming : tab === "past" ? past : all;

  const onCancel = async (ref: string) => {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      await cancelBooking(ref);
      load();
    } catch {
      setError("This booking can no longer be cancelled.");
    }
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "all", label: "All bookings" },
    { key: "upcoming", label: `Upcoming (${upcoming.length})` },
    { key: "past", label: `Past (${past.length})` },
  ];

  // NOTE: no <main> here and no min-h-screen — RootLayout already provides
  // <Header />, <main className="flex-1"> and <Footer />.
  return (
    <div className="min-h-[70vh] bg-[#f5f7fc]">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Title row */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-[#12306b]">My bookings</h1>
            <p className="mt-2 text-sm text-gray-500">
              Your next adventure, and all the good ones before it.
            </p>
          </div>
          <Link
            href="/search-trips"
            className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Book another ride
          </Link>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-5 text-xs font-semibold">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`pb-1 ${
                tab === t.key
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-blue-400 hover:text-blue-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
        )}

        {/* List */}
        <div className="mt-5 space-y-4">
          {loading && <p className="text-sm text-gray-500">Loading your bookings…</p>}

          {!loading && shown.length === 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
              <p className="font-bold text-[#12306b]">No bookings here yet</p>
              <p className="mt-1 text-sm text-gray-500">Find a trip and your tickets will show up here.</p>
              <Link
                href="/search-trips"
                className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white"
              >
                Book a ride
              </Link>
            </div>
          )}

          {shown.map((b) => {
            const s = badge[b.displayStatus];
            return (
              <section key={b.reference} className="rounded-2xl border border-gray-200 bg-white p-6">
                <div className="flex items-start justify-between">
                  <p className="text-[11px] font-semibold text-gray-500">{b.reference}</p>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${s.cls}`}>
                    {s.label}
                  </span>
                </div>

                <h2 className="mt-4 text-2xl font-bold text-[#12306b]">
                  {b.origin} → {b.destination}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {fmtDate(b.departureTime)} · {fmtTime(b.departureTime)} – {fmtTime(b.arrivalTime)}
                </p>
                <p className="mt-3 text-xs font-bold text-[#12306b]">
                  {b.seats.length} adult · Seat {b.seats.join(", ")} · ${b.total.toFixed(2)}
                </p>

                {/* Upcoming confirmed: boarding info + buttons */}
                {b.displayStatus === "CONFIRMED" && (
                  <>
                    <hr className="my-5" />
                    <div className="flex items-end justify-between gap-4">
                      <div className="text-xs text-gray-500">
                        <p className="mb-1 text-[10px] font-bold uppercase text-blue-600">
                          Boarding information
                        </p>
                        <p>{b.boardingPoint}</p>
                        <p>Please arrive by {boardBy(b.departureTime)} with your ticket and ID.</p>
                      </div>
                      <div className="flex gap-3">
                        <Link
                          href={`/confirmation?ref=${b.reference}`}
                          className="rounded-lg bg-blue-600 px-6 py-3 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          View ticket
                        </Link>
                        {b.canCancel && (
                          <button
                            onClick={() => onCancel(b.reference)}
                            className="rounded-lg border border-gray-300 px-6 py-3 text-xs font-semibold text-[#12306b] hover:bg-gray-50"
                          >
                            Cancel booking
                          </button>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {b.displayStatus === "COMPLETED" && (
                  <Link
                    href={`/confirmation?ref=${b.reference}`}
                    className="mt-1 inline-block text-[11px] font-semibold text-blue-600"
                  >
                    View trip details →
                  </Link>
                )}

                {b.displayStatus === "CANCELLED" && (
                  <p className="mt-1 text-[11px] font-semibold text-gray-500">
                    Booking cancelled · Seats released
                  </p>
                )}
              </section>
            );
          })}
        </div>

        {/* Policy note */}
        <div className="mt-6 rounded-2xl bg-blue-50 p-5">
          <p className="text-sm font-bold text-[#12306b]">Plans change. We get it.</p>
          <p className="mt-1 text-xs text-gray-500">
            Cancel for free up to 24 hours before departure. After that, your fare is non-refundable.
          </p>
        </div>
      </div>
    </div>
  );
}
