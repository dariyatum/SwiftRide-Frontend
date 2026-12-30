"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { Route, getRoutes, saveRoute, deleteRoute } from "@/services/api";

const PAGE_SIZE = 5;

const EMPTY: Route = {
  id: "New", from: "", to: "", distance: 0, duration: 0,
  fromStop: "", toStop: "", status: "Active",
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none focus:border-blue-600";

const formatDuration = (minutes: number) =>
  `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;

export default function RoutesPage() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [draft, setDraft] = useState<Route>(EMPTY);
  const [isNew, setIsNew] = useState(true);
  const [message, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [city, setCity] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const edit = (item: Route) => {
    setDraft(item);
    setIsNew(false);
    setMessage("");
  };

  const create = () => {
    setDraft(EMPTY);
    setIsNew(true);
    setMessage("");
  };

  useEffect(() => {
    getRoutes().then((data) => {
      setRoutes(data);
      if (data[0]) {
        setDraft(data[0]);
        setIsNew(false);
      }
    });
  }, []);

  const filtered = routes.filter(
    (r) =>
      `${r.from} ${r.to}`.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!status || r.status === status) &&
      (!city || r.from === city),
  );

  const cities = [...new Set(routes.map((r) => r.from))];
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const hours = Math.floor(draft.duration / 60);
  const minutes = draft.duration % 60;

  const update = <K extends keyof Route>(key: K, value: Route[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setMessage("");
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const saved = await saveRoute(draft, isNew);
      setRoutes(await getRoutes());
      edit(saved);
      setMessage("Route saved.");
    } catch (err) {
      setMessage((err as Error).message);
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm(`Delete route ${id}?`)) return;
    try {
      await deleteRoute(id);
      const data = await getRoutes();
      setRoutes(data);
      if (draft.id === id) {
        if (data[0]) edit(data[0]);
        else create();
      }
      setMessage(`${id} deleted.`);
    } catch (err) {
      setMessage((err as Error).message);
    }
  };

  const discard = () => {
    const saved = routes.find((r) => r.id === draft.id) ?? routes[0];
    if (saved) edit(saved);
    else create();
  };

  const clearFilters = () => {
    setSearch("");
    setStatus("");
    setCity("");
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-4 py-4 sm:px-6 text-sm">
        <p className="text-slate-400">Workspace / Routes</p>
        <Link href="/" className="font-semibold text-blue-600">View customer website ↗</Link>
        <div>
          <p className="font-semibold text-slate-900">Jamie Chen · Admin</p>
          <p className="text-xs text-slate-400">Operations team</p>
        </div>
      </header>

      <main className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">Routes</h1>
            <p className="mt-1 text-sm text-slate-500">Connect cities with well-planned routes.</p>
          </div>
          <button onClick={create} className="w-full rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto">
            + Add route
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search departure or destination"
            className={`${inputClass} md:min-w-60 md:flex-1`}
          />
          <select aria-label="Route status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className={`${inputClass} font-semibold sm:!w-48`}>
            <option value="">Route status: All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button onClick={() => setShowFilters((v) => !v)} className={`${inputClass} font-semibold sm:!w-36`}>
            More filters ↓
          </button>
          <button onClick={clearFilters} className="w-full px-2 py-1 text-sm font-semibold text-blue-600 sm:w-auto">
            Clear filters
          </button>
        </div>

        {showFilters && (
          <select aria-label="Departure city" value={city} onChange={(e) => { setCity(e.target.value); setPage(1); }} className={`${inputClass} sm:!w-60`}>
            <option value="">All departure cities</option>
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>
        )}

        <section className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] whitespace-nowrap text-left text-sm">
              <thead className="bg-slate-100 text-xs text-slate-500">
                <tr>
                  {["Route ID", "Departure", "Destination", "Distance", "Duration", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((r) => (
                  <tr key={r.id} className={`border-b border-slate-100 ${r.id === draft.id ? "bg-blue-50" : ""}`}>
                    <td className="px-4 py-4 font-bold text-blue-600">{r.id}</td>
                    <td className="px-4 py-4">{r.from}</td>
                    <td className="px-4 py-4">{r.to}</td>
                    <td className="px-4 py-4">{r.distance} mi</td>
                    <td className="px-4 py-4">{formatDuration(r.duration)}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-block w-20 rounded-full px-2 py-1 text-xs font-semibold ${
                        r.status === "Active" ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-semibold text-blue-600">
                      <button onClick={() => edit(r)}>Edit</button>
                      {" / "}
                      <button onClick={() => remove(r.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-400">No routes found.</td>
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

        <form onSubmit={save} className="rounded-xl bg-white p-4 shadow-sm sm:p-5">
          <h2 className="text-xl font-bold text-blue-950">
            {isNew ? "Add route" : `Edit route · ${draft.id}`}
          </h2>
          <p className="mt-1 text-xs text-slate-400">Define stops and realistic travel times for your riders.</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="space-y-2 text-xs font-semibold">
              <span>Departure city</span>
              <input required value={draft.from} onChange={(e) => update("from", e.target.value)} className={inputClass} />
            </label>
            <label className="space-y-2 text-xs font-semibold">
              <span>Destination city</span>
              <input required value={draft.to} onChange={(e) => update("to", e.target.value)} className={inputClass} />
            </label>
            <label className="space-y-2 text-xs font-semibold">
              <span>Distance (miles)</span>
              <input type="number" min="1" required value={draft.distance || ""} onChange={(e) => update("distance", Number(e.target.value))} className={inputClass} />
            </label>
            <label className="space-y-2 text-xs font-semibold">
              <span>Departure stop</span>
              <input required value={draft.fromStop} onChange={(e) => update("fromStop", e.target.value)} className={inputClass} />
            </label>
            <label className="space-y-2 text-xs font-semibold">
              <span>Arrival stop</span>
              <input required value={draft.toStop} onChange={(e) => update("toStop", e.target.value)} className={inputClass} />
            </label>
            <fieldset className="min-w-0 text-xs font-semibold">
              <legend className="mb-2">Duration (hours / minutes)</legend>
              <div className="flex gap-2">
                <input type="number" min="0" aria-label="Hours" value={hours} onChange={(e) => update("duration", Number(e.target.value) * 60 + minutes)} className={`${inputClass} min-w-0`} />
                <input type="number" min="0" max="59" aria-label="Minutes" value={minutes} onChange={(e) => update("duration", hours * 60 + Number(e.target.value))} className={`${inputClass} min-w-0`} />
              </div>
            </fieldset>
            <label className="space-y-2 text-xs font-semibold">
              <span>Status</span>
              <select value={draft.status} onChange={(e) => update("status", e.target.value as Route["status"])} className={inputClass}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>
          </div>

          {message && <p role="status" className="mt-4 text-sm text-blue-700">{message}</p>}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="submit" className="w-full rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto">
              Save route
            </button>
            <button type="button" onClick={discard} className="w-full rounded-lg border border-slate-200 px-8 py-3 sm:w-auto text-sm font-semibold">
              Discard
            </button>
            {!isNew && (
              <button type="button" onClick={() => remove(draft.id)} className="w-full py-2 text-sm font-semibold text-red-700 sm:ml-auto sm:w-auto">
                Delete route
              </button>
            )}
          </div>
        </form>
      </main>
    </div>
  );
}