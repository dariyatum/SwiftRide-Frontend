"use client";

import { useState } from "react";
import Filters from "./Filters";
import SearchForm from "./SearchForm";
import TripCard from "./TripCard";
import { timeSlot, type BusType, type Search, type SortKey, type TimeSlot, type Trip } from "@/services/api";

const DEFAULT_SEARCH: Search = { from: "San Francisco", to: "Los Angeles", date: "2026-06-18", passengers: 1 };

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

export default function TripSearch({ trips }: { trips: Trip[] }) {
  const [search, setSearch] = useState(DEFAULT_SEARCH);
  const [times, setTimes] = useState<TimeSlot[]>([]);
  const [types, setTypes] = useState<BusType[]>([]);
  const [sort, setSort] = useState<SortKey>("earliest");

  // Sample data has no date field, so the date only changes the heading.
  const results = trips
    .filter((t) => t.from === search.from && t.to === search.to && t.seatsLeft >= search.passengers)
    .filter((t) => times.length === 0 || times.includes(timeSlot(t.departure)))
    .filter((t) => types.length === 0 || types.includes(t.busType))
    .sort((a, b) => (sort === "cheapest" ? a.price - b.price : 0) || a.departure.localeCompare(b.departure));

  return (
    <div className="section mx-auto w-full max-w-6xl px-4 md:px-6">
      <SearchForm initial={search} onSearch={setSearch} />

      <h1 className="mt-10 text-3xl md:text-4xl">
        {search.from} → {search.to}
      </h1>
      <p className="mt-2 text-sm text-muted">
        {formatDate(search.date)} · {search.passengers} {search.passengers === 1 ? "adult" : "adults"} ·{" "}
        {results.length} {results.length === 1 ? "trip" : "trips"} available
      </p>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 md:grid-cols-[15rem_minmax(0,1fr)]">
        <Filters times={times} types={types} onTimes={setTimes} onTypes={setTypes} />

        <section>
          <div className="flex items-center justify-between text-sm">
            <p className="text-muted">Recommended departures</p>
            <button onClick={() => setSort(sort === "earliest" ? "cheapest" : "earliest")} className="cursor-pointer font-semibold text-primary">
              Sort: {sort === "earliest" ? "Earliest" : "Cheapest"} ↓
            </button>
          </div>
          <div className="mt-4 space-y-4">
            {results.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
            {results.length === 0 && <p className="card text-center text-sm text-muted">No trips match your search. Try removing a filter.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}