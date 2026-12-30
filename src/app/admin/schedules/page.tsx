"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import {
  createSchedule, getRoutes, getSchedules, setScheduleStatus, updateSchedule,
  type Route, type Schedule, type Status,
} from "@/services/api";

// Still mock data: api.ts has no bus endpoint yet
const BUSES = [
  { id: "BUS-001", seats: 24 },
  { id: "BUS-002", seats: 28 },
  { id: "BUS-003", seats: 20 },
  { id: "BUS-005", seats: 28 },
  { id: "BUS-006", seats: 24 },
];

const EMPTY: Schedule = {
  id: "", routeId: "", busId: "BUS-001", date: "", departure: "08:00",
  arrival: "14:30", price: 29, sold: 0, status: "open",
};

const PAGE_SIZE = 5;

const getBus = (id: string) => BUSES.find((b) => b.id === id) ?? { id, seats: 0 };

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

// Same bus, same day, overlapping time
const findConflict = (item: Schedule, list: Schedule[]) =>
  list.find(
    (s) =>
      s.id !== item.id &&
      s.busId === item.busId &&
      s.date === item.date &&
      item.departure < s.arrival &&
      s.departure < item.arrival,
  );

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none focus:border-blue-600";

export default function SchedulesPage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [draft, setDraft] = useState<Schedule>(EMPTY);
  const [isNew, setIsNew] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [routeFilter, setRouteFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    Promise.all([getSchedules(), getRoutes()])
      .then(([s, r]) => {
        setSchedules(s);
        setRoutes(r);
        if (s[0]) setDraft(s[0]);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const getRoute = (id: string) =>
    routes.find((r) => r.id === id) ?? { from: id, to: "?" };

  const filtered = schedules.filter((s) => {
    const route = getRoute(s.routeId);
    const text = `${s.id} ${route.from} ${route.to} ${s.busId}`.toLowerCase();
    return (
      text.includes(search.trim().toLowerCase()) &&
      (!date || s.date === date) &&
      (!routeFilter || s.routeId === routeFilter) &&
      (!statusFilter || s.status === statusFilter)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const capacity = getBus(draft.busId).seats;
  const conflict = findConflict(draft, schedules);

  const update = <K extends keyof Schedule>(key: K, value: Schedule[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setMessage("");
  };

  const edit = (item: Schedule) => {
    setDraft(item);
    setIsNew(false);
    setMessage("");
  };

  const create = () => {
    if (!routes[0]) return setError("Add a route first.");
    const next = Math.max(100, ...schedules.map((s) => Number(s.id.replace(/\D/g, "")))) + 1;
    setDraft({
      ...EMPTY,
      id: `SR ${next}`,
      routeId: routes[0].id,
      date: date || new Date().toLocaleDateString("en-CA"),
    });
    setIsNew(true);
    setMessage("");
  };

  const discard = () => {
    setDraft(schedules.find((s) => s.id === draft.id) ?? schedules[0] ?? EMPTY);
    setIsNew(false);
    setMessage("");
  };

  const toggleStatus = async (id: string) => {
    const item = schedules.find((s) => s.id === id);
    if (!item) return;
    try {
      const saved = await setScheduleStatus(id, item.status === "open" ? "paused" : "open");
      setSchedules((list) => list.map((s) => (s.id === id ? saved : s)));
      setDraft((d) => (d.id === id ? { ...d, status: saved.status } : d));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (draft.arrival <= draft.departure) return setMessage("Arrival must be after departure.");
    if (draft.price <= 0) return setMessage("Ticket price must be more than 0.");
    if (draft.sold > capacity) return setMessage(`${draft.sold} seats are already sold. Choose a bigger bus.`);
    if (conflict) return setMessage(`${draft.busId} is already used by ${conflict.id}.`);

    setSaving(true);
    try {
      const saved = await (isNew ? createSchedule(draft) : updateSchedule(draft));
      setSchedules((list) =>
        isNew ? [...list, saved] : list.map((s) => (s.id === saved.id ? saved : s)),
      );
      setDraft(saved);
      setIsNew(false);
      setMessage("Schedule saved.");
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setDate("");
    setRouteFilter("");
    setStatusFilter("");
    setPage(1);
  };

  const routeOptions = routes.map((r) => (
    <option key={r.id} value={r.id}>{r.id} · {r.from} → {r.to}</option>
  ));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-4 py-4 sm:px-6 text-sm">
        <p className="text-slate-400">Workspace / Schedules</p>
        <Link href="/" className="font-semibold text-blue-600">View customer website ↗</Link>
        <div>
          <p className="font-semibold text-slate-900">Jamie Chen · Admin</p>
          <p className="text-xs text-slate-400">Operations team</p>
        </div>
      </header>

      <main className="space-y-5 p-4 sm:p-6">
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">Schedules</h1>
            <p className="mt-1 text-sm text-slate-500">The right bus, on the right route, at the right time.</p>
          </div>
          <button onClick={create} disabled={loading} className="w-full rounded-lg bg-blue-600 px-6 py-3 sm:w-auto text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-40">
            + Create schedule
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search service, route or bus"
            className={`${inputClass} md:min-w-60 md:flex-1`}
          />
          <input
            type="date"
            aria-label="Filter by date"
            value={date}
            onChange={(e) => { setDate(e.target.value); setPage(1); }}
            className={`${inputClass} font-semibold sm:!w-44`}
          />
          <button onClick={() => setShowFilters((v) => !v)} className={`${inputClass} font-semibold sm:!w-36`}>
            More filters ↓
          </button>
          <button onClick={clearFilters} className="w-full px-2 py-1 text-sm font-semibold text-blue-600 sm:w-auto">
            Clear filters
          </button>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-3">
            <select aria-label="Route" value={routeFilter} onChange={(e) => { setRouteFilter(e.target.value); setPage(1); }} className={`${inputClass} sm:!w-60`}>
              <option value="">All routes</option>
              {routeOptions}
            </select>
            <select aria-label="Status" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className={`${inputClass} sm:!w-44`}>
              <option value="">All statuses</option>
              <option value="open">Open</option>
              <option value="paused">Paused</option>
            </select>
          </div>
        )}

        <section className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] whitespace-nowrap text-left text-sm">
              <thead className="bg-slate-100 text-xs text-slate-500">
                <tr>
                  {["Schedule", "Route", "Bus", "Departure", "Fare", "Seats left", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((s) => {
                  const route = getRoute(s.routeId);
                  const seats = getBus(s.busId).seats;
                  return (
                    <tr key={s.id} className={`border-b border-slate-100 ${s.id === draft.id ? "bg-blue-50" : ""}`}>
                      <td className="px-4 py-4 font-bold text-blue-600">{s.id}</td>
                      <td className="px-4 py-4">
                        {route.from} → {route.to}
                        {s.status === "paused" && (
                          <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-700">Paused</span>
                        )}
                      </td>
                      <td className="px-4 py-4">{s.busId}</td>
                      <td className="px-4 py-4">{formatDate(s.date)} · {s.departure}</td>
                      <td className="px-4 py-4">${s.price.toFixed(2)}</td>
                      <td className="px-4 py-4">{seats - s.sold} / {seats}</td>
                      <td className="px-4 py-4 font-semibold text-blue-600">
                        <button onClick={() => edit(s)}>Edit</button>
                        {" / "}
                        <button onClick={() => toggleStatus(s.id)}>
                          {s.status === "open" ? "Pause" : "Resume"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                      {loading ? "Loading schedules…" : "No schedules found."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
            <p className="text-slate-400">
              Showing {filtered.length ? start + 1 : 0}–{start + visible.length} of {filtered.length}
            </p>
            <div className="flex flex-wrap gap-3 font-semibold text-blue-600">
              <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="disabled:opacity-40">← Previous</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPage(n)} className={n === currentPage ? "underline" : ""}>{n}</button>
              ))}
              <button disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} className="disabled:opacity-40">Next →</button>
            </div>
          </div>
        </section>

        {draft.id && (
          <form onSubmit={save} className="rounded-xl bg-white p-4 shadow-sm sm:p-5">
            <h2 className="text-xl font-bold text-blue-950">
              {isNew ? "Create" : "Edit"} schedule · {draft.id}
            </h2>
            <p className={`mt-1 text-xs ${conflict ? "text-red-600" : "text-slate-400"}`}>
              All times shown in America/Los_Angeles.{" "}
              {conflict ? `Bus conflict with ${conflict.id}.` : "No bus conflicts detected."}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <label className="space-y-2 text-xs font-semibold">
                <span>Assigned route</span>
                <select value={draft.routeId} onChange={(e) => update("routeId", e.target.value)} className={inputClass}>
                  {routeOptions}
                </select>
              </label>

              <label className="space-y-2 text-xs font-semibold">
                <span>Assigned bus</span>
                <select value={draft.busId} onChange={(e) => update("busId", e.target.value)} className={inputClass}>
                  {BUSES.map((b) => <option key={b.id} value={b.id}>{b.id} · {b.seats} seats</option>)}
                </select>
              </label>

              <label className="space-y-2 text-xs font-semibold">
                <span>Departure date</span>
                <input type="date" required value={draft.date} onChange={(e) => update("date", e.target.value)} className={inputClass} />
              </label>

              <fieldset className="min-w-0 text-xs font-semibold">
                <legend className="mb-2">Departure / arrival</legend>
                <div className="flex gap-2">
                  <input type="time" aria-label="Departure" required value={draft.departure} onChange={(e) => update("departure", e.target.value)} className={`${inputClass} min-w-0`} />
                  <input type="time" aria-label="Arrival" required value={draft.arrival} onChange={(e) => update("arrival", e.target.value)} className={`${inputClass} min-w-0`} />
                </div>
              </fieldset>

              <label className="space-y-2 text-xs font-semibold">
                <span>Ticket price (USD)</span>
                <input type="number" min="0" step="0.01" required value={draft.price || ""} onChange={(e) => update("price", Number(e.target.value))} className={inputClass} />
              </label>

              <label className="space-y-2 text-xs font-semibold">
                <span>Availability</span>
                <select value={draft.status} onChange={(e) => update("status", e.target.value as Status)} className={inputClass}>
                  <option value="open">Open · {Math.max(0, capacity - draft.sold)} seats remaining</option>
                  <option value="paused">Paused</option>
                </select>
              </label>
            </div>

            {message && <p role="status" className="mt-4 text-sm text-blue-700">{message}</p>}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" disabled={saving} className="w-full rounded-lg bg-blue-600 px-7 py-3 sm:w-auto text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-40">
                {saving ? "Saving…" : "Save schedule"}
              </button>
              <button type="button" onClick={discard} className="w-full rounded-lg border border-slate-200 px-7 py-3 sm:w-auto text-sm font-semibold">
                Discard
              </button>
              {!isNew && (
                <button type="button" onClick={() => toggleStatus(draft.id)} className="w-full py-2 text-sm font-semibold text-red-700 sm:ml-auto sm:w-auto">
                  {draft.status === "open" ? "Pause sales" : "Resume sales"}
                </button>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
}