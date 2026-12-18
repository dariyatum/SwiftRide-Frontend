"use client";
// File path: app/buses/page.jsx  (Next.js App Router)
// Pages Router: copy to pages/buses.jsx and remove the "use client" line.

import { useMemo, useState } from "react";

const PAGE_SIZE = 5;
const BUS_TYPES = ["Premium shuttle", "Standard shuttle", "Express shuttle"];
const STATUSES = ["Available", "On route", "Maintenance"];
const SEATS_BY_TYPE = {
  "Premium shuttle": 24,
  "Standard shuttle": 28,
  "Express shuttle": 20,
};

// ---- Sample data (replace with your Spring Boot API later) ----------------
const FIRST_FIVE = [
  { id: "BUS-001", plate: "CA 8SRD102", type: "Premium shuttle", capacity: 24, nextService: "2026-07-02", status: "Available", amenities: "Wi-Fi, AC, USB, luggage" },
  { id: "BUS-002", plate: "CA 8SRD104", type: "Standard shuttle", capacity: 28, nextService: "2026-07-06", status: "On route", amenities: "AC, USB, luggage" },
  { id: "BUS-003", plate: "CA 8SRD106", type: "Express shuttle", capacity: 20, nextService: "2026-06-24", status: "Available", amenities: "Wi-Fi, AC" },
  { id: "BUS-004", plate: "CA 8SRD108", type: "Premium shuttle", capacity: 24, nextService: "2026-06-14", status: "Maintenance", amenities: "Wi-Fi, AC, USB, luggage" },
  { id: "BUS-005", plate: "CA 8SRD110", type: "Standard shuttle", capacity: 28, nextService: "2026-07-10", status: "On route", amenities: "AC, USB, luggage" },
];

function buildSeed() {
  const list = [...FIRST_FIVE];
  for (let i = 6; i <= 24; i++) {
    const type = BUS_TYPES[i % 3];
    const day = String(((i * 3) % 27) + 1).padStart(2, "0");
    const month = String(6 + (i % 3)).padStart(2, "0");
    list.push({
      id: `BUS-${String(i).padStart(3, "0")}`,
      plate: `CA 8SRD${100 + i * 2 + 2}`,
      type,
      capacity: SEATS_BY_TYPE[type],
      nextService: `2026-${month}-${day}`,
      status: STATUSES[i % 3],
      amenities: "AC, USB, luggage",
    });
  }
  return list;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function formatDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${MONTHS[Number(m) - 1]} ${d}, ${y}`;
}

const STATUS_CLASS = {
  Available: "bp-pill bp-pill--ok",
  "On route": "bp-pill bp-pill--route",
  Maintenance: "bp-pill bp-pill--warn",
};

const EMPTY_DRAFT = {
  id: null,
  plate: "",
  type: "Standard shuttle",
  capacity: 28,
  nextService: "",
  status: "Available",
  amenities: "",
};

export default function BusesPage() {
  const [buses, setBuses] = useState(buildSeed);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [showMore, setShowMore] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState("BUS-001");
  const [draft, setDraft] = useState(FIRST_FIVE[0]);
  const [isNew, setIsNew] = useState(false);

  // ---- Filtering + pagination ---------------------------------------------
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return buses.filter((b) => {
      const matchQuery = !q || b.id.toLowerCase().includes(q) || b.plate.toLowerCase().includes(q);
      const matchStatus = statusFilter === "All" || b.status === statusFilter;
      const matchType = typeFilter === "All" || b.type === typeFilter;
      return matchQuery && matchStatus && matchType;
    });
  }, [buses, query, statusFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = start + rows.length;

  const hasFilters = query || statusFilter !== "All" || typeFilter !== "All";

  function clearFilters() {
    setQuery("");
    setStatusFilter("All");
    setTypeFilter("All");
    setPage(1);
  }

  // ---- Edit panel actions -------------------------------------------------
  function selectBus(bus) {
    setSelectedId(bus.id);
    setDraft({ ...bus });
    setIsNew(false);
  }

  function startAdd() {
    setSelectedId(null);
    setDraft({ ...EMPTY_DRAFT });
    setIsNew(true);
    document.getElementById("bp-edit")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateDraft(field, value) {
    setDraft((d) => {
      const next = { ...d, [field]: value };
      if (field === "type") next.capacity = SEATS_BY_TYPE[value] ?? d.capacity;
      return next;
    });
  }

  function saveBus() {
  const plate = draft.plate.trim();
  const capacity = Number(draft.capacity);

  if (!plate) {
    alert("Enter a license plate before saving.");
    return;
  }
  if (!Number.isInteger(capacity) || capacity < 1) {
    alert("Seat capacity must be at least 1.");
    return;
  }
  const duplicate = buses.some(
    (b) => b.plate.toLowerCase() === plate.toLowerCase() && b.id !== draft.id
  );
  if (duplicate) {
    alert("This license plate already exists.");
    return;
  }

  const cleaned = { ...draft, plate, capacity };
  if (isNew) {
    const nextNum = Math.max(0, ...buses.map((b) => Number(b.id.split("-")[1]))) + 1;
    const id = `BUS-${String(nextNum).padStart(3, "0")}`;
    const created = { ...cleaned, id };
    setBuses((list) => [...list, created]);
    setSelectedId(id);
    setDraft(created);
    setIsNew(false);
  } else {
    setBuses((list) => list.map((b) => (b.id === cleaned.id ? cleaned : b)));
  }
}

  function discard() {
    if (isNew) {
      const first = buses[0];
      if (first) selectBus(first);
      return;
    }
    const original = buses.find((b) => b.id === selectedId);
    if (original) setDraft({ ...original });
  }

  function deleteBus(id) {
    if (!window.confirm(`Delete ${id}? This cannot be undone.`)) return;
    const remaining = buses.filter((b) => b.id !== id);
    setBuses(remaining);
    if (selectedId === id) {
      if (remaining[0]) selectBus(remaining[0]);
      else startAdd();
    }
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <main className="bp-root">
      <style>{CSS}</style>

      <div className="bp-wrap">
        {/* Title row */}
        <div className="bp-titlebar">
          <div>
            <h1 className="bp-title">Buses</h1>
            <p className="bp-sub">Keep your fleet ready for the road.</p>
          </div>
          <button type="button" className="bp-btn bp-btn--primary bp-btn--lg" onClick={startAdd}>
            + Add bus
          </button>
        </div>

        {/* Filters */}
        <div className="bp-filters">
          <input
            className="bp-input bp-search"
            type="text"
            placeholder="Search bus ID or license plate"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            aria-label="Search bus ID or license plate"
          />
          <label className="bp-select bp-select--btn">
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by status"
            >
              <option value="All">All</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="bp-btn bp-btn--outline"
            onClick={() => setShowMore((v) => !v)}
            aria-expanded={showMore}
          >
            More filters {showMore ? "↑" : "↓"}
          </button>
          <button type="button" className="bp-link" onClick={clearFilters} disabled={!hasFilters}>
            Clear filters
          </button>
        </div>

        {showMore && (
          <div className="bp-morefilters">
            <label className="bp-field">
              <span className="bp-label">Bus type</span>
              <select
                className="bp-input"
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">All types</option>
                {BUS_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>
        )}

        {/* Table card */}
        <section className="bp-card">
          <div className="bp-tablewrap">
            <table className="bp-table">
              <thead>
                <tr>
                  <th>Bus ID</th>
                  <th>License plate</th>
                  <th>Type</th>
                  <th>Capacity</th>
                  <th>Next service</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="bp-empty">
                      No buses match these filters. Clear the filters or add a new bus.
                    </td>
                  </tr>
                )}
                {rows.map((b) => (
                  <tr key={b.id} className={b.id === selectedId && !isNew ? "is-selected" : ""}>
                    <td>
                      <button type="button" className="bp-link bp-link--bold" onClick={() => selectBus(b)}>
                        {b.id}
                      </button>
                    </td>
                    <td>{b.plate}</td>
                    <td>{b.type}</td>
                    <td>{b.capacity} seats</td>
                    <td>{formatDate(b.nextService)}</td>
                    <td>
                      <span className={STATUS_CLASS[b.status]}>{b.status}</span>
                    </td>
                    <td className="bp-actions">
                      <button type="button" className="bp-link bp-link--bold" onClick={() => selectBus(b)}>
                        Edit
                      </button>
                      <span className="bp-slash"> / </span>
                      <button type="button" className="bp-link bp-link--bold" onClick={() => deleteBus(b.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bp-pager">
            <span className="bp-muted">
              Showing {from}–{to} of {filtered.length}
            </span>
            <nav className="bp-pages" aria-label="Pagination">
              <button
                type="button"
                className="bp-link bp-link--bold"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
              >
                ← Previous
              </button>
              {pageNumbers.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`bp-pagenum ${n === currentPage ? "is-active" : ""}`}
                  onClick={() => setPage(n)}
                  aria-current={n === currentPage ? "page" : undefined}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                className="bp-link bp-link--bold"
                disabled={currentPage === totalPages}
                onClick={() => setPage(currentPage + 1)}
              >
                Next →
              </button>
            </nav>
          </div>
        </section>

        {/* Edit card */}
        <section className="bp-card bp-edit" id="bp-edit">
          <h2 className="bp-edit-title">{isNew ? "Add bus" : `Edit bus · ${draft.id}`}</h2>
          <p className="bp-sub bp-edit-sub">Vehicle details and service availability</p>

          <div className="bp-grid">
            <label className="bp-field">
              <span className="bp-label">License plate</span>
              <input
                className="bp-input"
                value={draft.plate}
                onChange={(e) => updateDraft("plate", e.target.value)}
                placeholder="CA 8SRD000"
              />
            </label>

            <label className="bp-field">
              <span className="bp-label">Bus type</span>
              <select
                className="bp-input bp-input--select"
                value={draft.type}
                onChange={(e) => updateDraft("type", e.target.value)}
              >
                {BUS_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>

            <label className="bp-field">
              <span className="bp-label">Seat capacity</span>
              <input
                className="bp-input"
                type="number"
                min="1"
                value={draft.capacity}
                onChange={(e) => updateDraft("capacity", e.target.value)}
              />
            </label>

            <label className="bp-field">
              <span className="bp-label">Maintenance status</span>
              <select
                className="bp-input bp-input--select"
                value={draft.status}
                onChange={(e) => updateDraft("status", e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>

            <label className="bp-field">
              <span className="bp-label">Next service date</span>
              <input
                className="bp-input"
                type="date"
                value={draft.nextService}
                onChange={(e) => updateDraft("nextService", e.target.value)}
              />
            </label>

            <label className="bp-field">
              <span className="bp-label">Amenities</span>
              <input
                className="bp-input"
                value={draft.amenities}
                onChange={(e) => updateDraft("amenities", e.target.value)}
                placeholder="Wi-Fi, AC, USB, luggage"
              />
            </label>
          </div>

          <div className="bp-formfoot">
            <div className="bp-formbtns">
              <button type="button" className="bp-btn bp-btn--primary bp-btn--lg" onClick={saveBus}>
                Save bus
              </button>
              <button type="button" className="bp-btn bp-btn--outline bp-btn--lg" onClick={discard}>
                Discard
              </button>
            </div>
            {!isNew && (
              <button type="button" className="bp-danger" onClick={() => deleteBus(draft.id)}>
                Delete bus
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

// ---- Styles (scoped by the "bp-" prefix, no Tailwind needed) ---------------
const CSS = `
.bp-root{
  --navy:#143a6b; --blue:#1a5cf0; --blue-soft:#eaf1ff; --ink:#1c2b45; --muted:#6b7a90;
  --line:#e3e9f2; --page:#f4f6fb; --card:#ffffff; --danger:#b4332b;
  min-height:100vh; background:var(--page); color:var(--ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Khmer", sans-serif;
  font-size:14px; line-height:1.4;
}
.bp-root *{box-sizing:border-box}
.bp-wrap{max-width:1120px; margin:0 auto; padding:32px 32px 56px}

.bp-titlebar{display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin-bottom:28px}
.bp-title{margin:0; font-size:28px; font-weight:700; color:var(--navy); letter-spacing:-0.01em}
.bp-sub{margin:6px 0 0; color:var(--muted); font-size:13px}

.bp-btn{font:inherit; font-weight:600; border-radius:8px; cursor:pointer; padding:10px 18px; border:1px solid transparent; transition:background .15s, border-color .15s}
.bp-btn--lg{padding:13px 26px; font-size:14px}
.bp-btn--primary{background:var(--blue); color:#fff}
.bp-btn--primary:hover{background:#1450d6}
.bp-btn--outline{background:#fff; color:var(--navy); border-color:var(--line)}
.bp-btn--outline:hover{border-color:#c5d1e4; background:#fafcff}
.bp-btn:focus-visible,.bp-link:focus-visible,.bp-pagenum:focus-visible,.bp-danger:focus-visible,
.bp-input:focus-visible,.bp-select select:focus-visible{outline:2px solid var(--blue); outline-offset:2px}

.bp-filters{display:flex; align-items:center; gap:16px; flex-wrap:wrap; margin-bottom:24px}
.bp-search{flex:0 1 372px; min-width:220px}
.bp-select{position:relative; display:inline-flex; align-items:center; gap:6px; background:#fff; border:1px solid var(--line); border-radius:8px; padding:0 12px; height:41px; font-weight:600; color:var(--navy)}
.bp-select select{appearance:none; border:0; background:transparent; font:inherit; font-weight:600; color:var(--navy); cursor:pointer; padding-right:18px}
.bp-select::after{content:"↓"; position:absolute; right:12px; pointer-events:none; font-size:12px}
.bp-morefilters{background:#fff; border:1px solid var(--line); border-radius:10px; padding:16px; margin:-8px 0 24px; max-width:320px}

.bp-link{background:none; border:0; padding:0; font:inherit; color:var(--blue); cursor:pointer; font-size:13px}
.bp-link--bold{font-weight:600}
.bp-link:hover:not(:disabled){text-decoration:underline}
.bp-link:disabled{color:#9db4e8; cursor:not-allowed}

.bp-card{background:var(--card); border-radius:14px; padding:18px 18px 22px; box-shadow:0 1px 2px rgba(20,58,107,.05)}
.bp-tablewrap{overflow-x:auto}
.bp-table{width:100%; min-width:760px; border-collapse:collapse}
.bp-table th{background:#edf1f8; color:var(--muted); font-weight:600; font-size:12px; text-align:left; padding:13px 16px}
.bp-table th:first-child{border-radius:8px 0 0 8px}
.bp-table th:last-child{border-radius:0 8px 8px 0}
.bp-table td{padding:16px; border-bottom:1px solid var(--line); font-size:12.5px; vertical-align:middle}
.bp-table tr.is-selected td{background:#f0f5ff}
.bp-empty{text-align:center; color:var(--muted); padding:36px 16px !important}
.bp-actions{white-space:nowrap}
.bp-slash{color:var(--blue); font-weight:600}

.bp-pill{display:inline-block; min-width:84px; text-align:center; padding:5px 12px; border-radius:999px; font-size:11px; font-weight:600}
.bp-pill--ok{background:#e1f3e8; color:#1f7a45}
.bp-pill--route{background:#e8f0fe; color:#1a5cf0}
.bp-pill--warn{background:#fdf0c4; color:#8a5a00}

.bp-pager{display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; padding:22px 16px 0}
.bp-muted{color:var(--muted); font-size:12px}
.bp-pages{display:flex; align-items:center; gap:14px}
.bp-pagenum{background:none; border:0; font:inherit; font-size:12.5px; font-weight:600; color:var(--blue); cursor:pointer; padding:2px 4px; border-radius:4px}
.bp-pagenum.is-active{color:var(--navy); text-decoration:underline}

.bp-edit{margin-top:24px; padding:26px 22px 30px}
.bp-edit-title{margin:0; font-size:20px; font-weight:700; color:var(--navy)}
.bp-edit-sub{margin-bottom:22px}
.bp-grid{display:grid; grid-template-columns:repeat(3, 1fr); gap:18px 28px}
.bp-field{display:flex; flex-direction:column; gap:8px}
.bp-label{font-size:12px; font-weight:700; color:var(--navy)}
.bp-input{width:100%; height:41px; padding:0 14px; border:1px solid var(--line); border-radius:8px; background:#fff; font:inherit; font-size:13px; color:var(--ink)}
.bp-input::placeholder{color:#97a3b6}
.bp-input--select{appearance:none; background-image:linear-gradient(45deg, transparent 50%, #6b7a90 50%), linear-gradient(135deg, #6b7a90 50%, transparent 50%); background-position:calc(100% - 18px) 17px, calc(100% - 13px) 17px; background-size:5px 5px; background-repeat:no-repeat; padding-right:32px}
.bp-formfoot{display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; margin-top:36px}
.bp-formbtns{display:flex; gap:12px; flex-wrap:wrap}
.bp-danger{background:none; border:0; font:inherit; font-size:13px; font-weight:700; color:var(--danger); cursor:pointer; padding:8px 12px}
.bp-danger:hover{text-decoration:underline}

@media (max-width:820px){
  .bp-wrap{padding:20px 16px 40px}
  .bp-grid{grid-template-columns:1fr}
  .bp-search{flex-basis:100%}
}
`;