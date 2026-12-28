"use client";

import { useMemo, useState } from "react";
import { BOOKINGS, STATUSES, type Booking, type Status } from "@/lib/bookings";

const NAV = [
  "Dashboard",
  "Bookings",
  "Buses",
  "Routes",
  "Schedules",
  "Customers",
  "Reports",
  "Settings",
];
const money = (n: number) => `$${n.toFixed(2)}`;

export default function BookingsPage() {
  const [bookings, setBookings] = useState(BOOKINGS);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(BOOKINGS[0].id);
  const [draft, setDraft] = useState<Status>(BOOKINGS[0].status);
  const [notice, setNotice] = useState("");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter(
      (b) =>
        (filter === "All" || b.status === filter) &&
        (!q ||
          [b.id, b.ref, b.customer, b.email].some((v) =>
            v.toLowerCase().includes(q),
          )),
    );
  }, [bookings, query, filter]);

  const selected = bookings.find((b) => b.id === selectedId);

  function select(b: Booking) {
    setSelectedId(b.id);
    setDraft(b.status);
    setNotice("");
  }

  function setStatus(status: Status) {
    setBookings((all) =>
      all.map((b) => (b.id === selectedId ? { ...b, status } : b)),
    );
    setDraft(status);
  }

  function update() {
    if (!selected) return;
    setStatus(draft);
    setNotice(`Booking ${selected.id} updated to ${draft}.`);
  }

  function cancel() {
    if (!selected || selected.status === "Cancelled") return;
    setStatus("Cancelled");
    setNotice(
      `Booking ${selected.id} cancelled. The customer will be notified.`,
    );
  }

  function exportCsv() {
    const head = [
      "Booking ID",
      "Customer",
      "Route",
      "Departure",
      "Total",
      "Status",
    ];
    const lines = rows.map((b) =>
      [
        b.id,
        b.customer,
        `${b.from} to ${b.to}`,
        `${b.date} ${b.time}`,
        b.total,
        b.status,
      ].join(","),
    );
    const blob = new Blob([[head.join(","), ...lines].join("\n")], {
      type: "text/csv",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "bookings.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="logo">SwiftRide</div>
        <p className="nav-label">Operations</p>
        <nav>
          {NAV.map((n) => (
            <a
              key={n}
              href="#"
              className={n === "Bookings" ? "nav-item active" : "nav-item"}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="help">
          <strong>A little help?</strong>
          <a href="#">Visit the support center</a>
        </div>
        <a href="#" className="signout">
          Sign out
        </a>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="crumbs">Workspace / Bookings</div>
          <a href="#" className="link">
            View customer website
          </a>
          <div className="user">
            <strong>Jamie Chen · Admin</strong>
            <span>Operations team</span>
          </div>
        </header>

        <main className="content">
          <div className="title-row">
            <div>
              <h1>Bookings</h1>
              <p className="muted">
                Manage every journey, from reservation to arrival.
              </p>
            </div>
            <button className="btn primary" onClick={exportCsv}>
              Export bookings
            </button>
          </div>

          <div className="filters">
            <input
              className="search"
              placeholder="Search reference, name or email"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="btn select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Status"
            >
              <option value="All">Status: All</option>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button className="btn">More filters</button>
            <button
              className="link plain"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Clear filters
            </button>
          </div>

          <section className="card table-card">
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Route</th>
                  <th>Departure</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((b) => (
                  <tr
                    key={b.id}
                    className={b.id === selectedId ? "row selected" : "row"}
                    onClick={() => select(b)}
                  >
                    <td>
                      <a
                        className="link"
                        href="#"
                        onClick={(e) => e.preventDefault()}
                      >
                        {b.id}
                      </a>
                    </td>
                    <td>{b.customer}</td>
                    <td>
                      {b.from} → {b.to}
                    </td>
                    <td>
                      {b.date} · {b.time}
                    </td>
                    <td>{money(b.total)}</td>
                    <td>
                      <span className={`pill ${b.status.toLowerCase()}`}>
                        {b.status}
                      </span>
                    </td>
                    <td>
                      <a
                        className="link"
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          select(b);
                        }}
                      >
                        View / Edit
                      </a>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="empty">
                      No bookings match. Clear the filters to see all bookings.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="table-foot">
              <span className="muted small">
                Showing 1–{rows.length} of 1,248
              </span>
              <div className="pager">
                <a href="#">← Previous</a>
                <a href="#">1</a>
                <a href="#">2</a>
                <a href="#">3</a>
                <a href="#">Next →</a>
              </div>
            </div>
          </section>

          {selected && (
            <div className="detail-grid">
              <section className="card detail">
                <div className="detail-head">
                  <h2>Booking {selected.ref}</h2>
                  {selected.paid && (
                    <span className="pill confirmed">Paid</span>
                  )}
                </div>
                <p className="muted">
                  {selected.customer} · {selected.email}
                  <br />
                  {selected.phone}
                </p>
                <h3>
                  {selected.from} → {selected.to}
                </h3>
                <p className="muted">
                  {selected.date}, 2026 · {selected.time} – {selected.arrive}
                  <br />
                  {selected.service} · {selected.schedule} · {selected.bus} ·
                  Seat {selected.seat}
                </p>
                <p>
                  Online payment · {selected.card}
                  <br />
                  Ticket {money(selected.ticket)} + booking fee{" "}
                  {money(selected.fee)} = {money(selected.total)}
                </p>
                <button className="btn" onClick={() => window.print()}>
                  Download ticket
                </button>
              </section>

              <section className="card manage">
                <h2>Manage booking</h2>
                <label htmlFor="status">Booking status</label>
                <select
                  id="status"
                  className="field"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value as Status)}
                >
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <button className="btn primary wide" onClick={update}>
                  Update booking
                </button>
                {notice && (
                  <p className="notice" role="status">
                    {notice}
                  </p>
                )}
                <h4>Cancel this reservation</h4>
                <p className="muted small">
                  The customer will be notified and refunded according to the
                  cancellation policy.
                </p>
                <button
                  className="btn wide"
                  onClick={cancel}
                  disabled={selected.status === "Cancelled"}
                >
                  {selected.status === "Cancelled"
                    ? "Booking cancelled"
                    : "Cancel booking"}
                </button>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
