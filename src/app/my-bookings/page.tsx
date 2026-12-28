"use client";

import { useEffect, useState } from "react";
import type { Booking } from "@/lib/bookings";

const API = "http://localhost:8080/api/bookings/my?userId=1";

const COLORS: Record<string, { bg: string; fg: string }> = {
  Confirmed: { bg: "#e3f4ea", fg: "#1d7a45" },
  Pending: { bg: "#fdf1c9", fg: "#8a6200" },
  Cancelled: { bg: "#fde6e6", fg: "#b73232" },
};

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error(`Server answered ${res.status}`);
        return res.json();
      })
      .then(setBookings)
      .catch((e) => setError(`Cannot load bookings. ${e.message}`))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main style={{ maxWidth: 800, margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ fontSize: 30, fontWeight: 800, marginBottom: 24 }}>
        My bookings
      </h1>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "#b73232" }}>{error}</p>}
      {!loading && !error && bookings.length === 0 && (
        <p>You have no bookings yet.</p>
      )}

      <div style={{ display: "grid", gap: 16 }}>
        {bookings.map((b) => {
          const c = COLORS[b.status] ?? COLORS.Pending;
          return (
            <div
              key={b.id}
              style={{
                border: "1px solid #e4e8f0",
                borderRadius: 14,
                padding: 20,
                background: "#fff",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong style={{ fontSize: 18 }}>
                  {b.from} → {b.to}
                </strong>
                <span
                  style={{
                    background: c.bg,
                    color: c.fg,
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {b.status}
                </span>
              </div>
              <p style={{ color: "#6b7690", margin: "8px 0" }}>
                {b.date} · {b.time} – {b.arrive} · Seat {b.seat}
              </p>
              <p>
                Booking {b.ref} · ${b.total.toFixed(2)}
              </p>
            </div>
          );
        })}
      </div>
    </main>
  );
}
    