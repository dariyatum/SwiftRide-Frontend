"use client";
import { useState } from "react";

type Seat = { id: number; label: string; row: number; column: "A"|"B"|"C"; status: "AVAILABLE"|"BOOKED" };

export default function SeatMap({ seats, onChange }: { seats: Seat[]; onChange: (s: Seat[]) => void }) {
  const [selected, setSelected] = useState<Seat[]>([]);

  const toggle = (seat: Seat) => {
    if (seat.status === "BOOKED") return;
    const next = selected.some(s => s.id === seat.id)
      ? selected.filter(s => s.id !== seat.id)
      : [...selected, seat];
    setSelected(next);
    onChange(next);
  };

  const rows = [...new Set(seats.map(s => s.row))];

  return (
    <div className="grid gap-3">
      {rows.map(r => (
        <div key={r} className="flex gap-3">
          {["A", "B", "C"].map(col => {
            const seat = seats.find(s => s.row === r && s.column === col);
            if (!seat) return <div key={col} className="w-10" />;
            const isSelected = selected.some(s => s.id === seat.id);
            return (
              <button
                key={seat.id}
                onClick={() => toggle(seat)}
                disabled={seat.status === "BOOKED"}
                className={`h-10 w-10 rounded-md border text-xs font-semibold
                  ${seat.status === "BOOKED" ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : isSelected ? "bg-blue-600 text-white" : "border-blue-600 text-blue-600"}`}
              >
                {seat.label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}