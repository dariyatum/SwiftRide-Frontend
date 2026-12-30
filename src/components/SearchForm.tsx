"use client";

import { useState } from "react";
import { CITIES, type Search } from "@/services/api";

export default function SearchForm({ initial, onSearch }: { initial: Search; onSearch: (s: Search) => void }) {
  const [form, setForm] = useState(initial);
  const set = (patch: Partial<Search>) => setForm((f) => ({ ...f, ...patch }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(form);
      }}
      className="card"
    >
      <h2 className="mb-4 text-xl">Where are you headed?</h2>
      <div className="search-form">
        {(["from", "to"] as const).map((key) => (
          <label key={key}>
            <span className="label">{key === "from" ? "From" : "To"}</span>
            <select className="input" value={form[key]} onChange={(e) => set({ [key]: e.target.value })}>
              {CITIES.map((city) => (
                <option key={city}>{city}</option>
              ))}
            </select>
          </label>
        ))}
        <label>
          <span className="label">Departure date</span>
          <input type="date" required className="input" value={form.date} onChange={(e) => set({ date: e.target.value })} />
        </label>
        <label>
          <span className="label">Passengers</span>
          <select className="input" value={form.passengers} onChange={(e) => set({ passengers: Number(e.target.value) })}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "adult" : "adults"}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-primary btn-block cursor-pointer">Search trips →</button>
      </div>
    </form>
  );
}