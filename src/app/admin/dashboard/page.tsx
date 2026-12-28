import Link from "next/link";
import AdminShell from "@/components/AdminShell";

const stats = [
  {
    label: "Total bookings",
    value: "1,248",
    note: "+8.2% vs last month",
    good: true,
  },
  {
    label: "Total revenue",
    value: "$38,688",
    note: "+12.8% vs last month",
    good: true,
  },
  {
    label: "Fleet buses",
    value: "24",
    note: "22 available · 2 maintenance",
    good: false,
  },
  {
    label: "Customers",
    value: "1,024",
    note: "+96 new this month",
    good: true,
  },
];

const revenue = [
  { day: "Jun 6", amount: 814 },
  { day: "Jun 7", amount: 1116 },
  { day: "Jun 8", amount: 977 },
  { day: "Jun 9", amount: 1465 },
  { day: "Jun 10", amount: 1233 },
  { day: "Jun 11", amount: 1686 },
  { day: "Jun 12", amount: 1826 },
];

const fleet = [
  { label: "On the road", count: 18, color: "bg-primary" },
  { label: "Ready to depart", count: 4, color: "bg-yellow-400" },
  { label: "In maintenance", count: 2, color: "bg-slate-400" },
];

const bookings = [
  {
    id: "SR-0842",
    customer: "Alex Morgan",
    route: "San Francisco → Los Angeles",
    departure: "Jun 18, 08:00",
    amount: "$31.00",
    status: "Confirmed",
  },
  {
    id: "SR-0841",
    customer: "Olivia Bennett",
    route: "San Diego → Los Angeles",
    departure: "Jun 16, 09:30",
    amount: "$21.00",
    status: "Confirmed",
  },
  {
    id: "SR-0840",
    customer: "Ethan Parker",
    route: "San Francisco → Sacramento",
    departure: "Jun 15, 12:00",
    amount: "$17.00",
    status: "Pending",
  },
  {
    id: "SR-0839",
    customer: "Maya Robinson",
    route: "Los Angeles → San Diego",
    departure: "Jun 14, 10:00",
    amount: "$21.00",
    status: "Confirmed",
  },
];

const MAX = 2000;
const card = "rounded-2xl bg-white p-6";

export default function DashboardPage() {
  return (
    <AdminShell crumb="Dashboard">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <p className="mt-3 text-muted">
              Here’s how SwiftRide is moving today.
            </p>
          </div>
          <button className="rounded-lg border border-line bg-white px-8 py-3 font-bold text-navy">
            Jun 1 – 30, 2026 ↓
          </button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className={`${card} py-7`}>
              <p className="text-sm text-muted">{s.label}</p>
              <p className="mt-3 text-4xl font-bold text-navy">{s.value}</p>
              <p
                className={`mt-5 text-xs font-bold ${s.good ? "text-green-700" : "text-muted"}`}
              >
                {s.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_376px]">
          <section className={card}>
            <h2 className="text-2xl font-bold">Revenue overview</h2>
            <p className="mt-2 text-sm text-muted">Last 7 days · USD</p>

            <div className="mt-8 flex gap-4">
              <div className="flex h-[172px] flex-col justify-between text-xs text-muted">
                <span>$2k</span>
                <span>$1.3k</span>
                <span>$0.7k</span>
                <span>$0</span>
              </div>
              <div className="flex-1">
                <div className="relative h-[172px]">
                  {[0, 33.3, 66.6, 100].map((p) => (
                    <div
                      key={p}
                      className="absolute inset-x-0 border-t border-line"
                      style={{ top: `${p}%` }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-end justify-around gap-3 px-3">
                    {revenue.map((r, i) => (
                      <div
                        key={r.day}
                        title={`$${r.amount}`}
                        className={`w-full max-w-[60px] rounded-t-md ${
                          i === revenue.length - 1
                            ? "bg-primary"
                            : "bg-blue-200"
                        }`}
                        style={{ height: `${(r.amount / MAX) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex justify-around gap-3 px-3 text-xs text-muted">
                  {revenue.map((r) => (
                    <span
                      key={r.day}
                      className="w-full max-w-[60px] text-center"
                    >
                      {r.day}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className={card}>
            <h2 className="text-2xl font-bold">Fleet at a glance</h2>
            <p className="mt-3 text-sm text-muted">24 buses in your fleet</p>
            <div className="mt-8 space-y-7">
              {fleet.map((f) => (
                <div key={f.label}>
                  <div className="flex justify-between text-sm">
                    <span>{f.label}</span>
                    <span className="pr-4 font-bold text-navy">{f.count}</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-100">
                    <div
                      className={`h-2 rounded-full ${f.color}`}
                      style={{ width: `${(f.count / 24) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-2xl bg-white">
          <div className="flex items-center justify-between p-6 pb-8">
            <h2 className="text-2xl font-bold">Recent bookings</h2>
            <Link
              href="/admin/bookings"
              className="text-sm font-bold text-primary"
            >
              View all bookings →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-slate-50 text-xs text-muted">
                <tr>
                  {[
                    "Booking ID",
                    "Customer",
                    "Route",
                    "Departure",
                    "Amount",
                    "Status",
                  ].map((h) => (
                    <th key={h} className="px-6 py-4 font-bold first:pl-6">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id} className="border-b border-line last:border-0">
                    <td className="px-6 py-5 font-bold text-primary">{b.id}</td>
                    <td className="px-6 py-5">{b.customer}</td>
                    <td className="px-6 py-5">{b.route}</td>
                    <td className="px-6 py-5">{b.departure}</td>
                    <td className="px-6 py-5">{b.amount}</td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-block w-25 rounded-full py-1 text-center text-xs font-bold ${
                          b.status === "Confirmed"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
