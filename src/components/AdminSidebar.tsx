"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Bookings", href: "/admin/bookings" },
  { label: "Buses", href: "/admin/buses" },
  { label: "Routes", href: "/admin/route" },
  { label: "Schedules", href: "/admin/schedules" },
  { label: "Customers", href: "/admin/customers" },
  { label: "Reports", href: "/admin/reports" },
  { label: "Settings", href: "/admin/settings" },
];

function Logo() {
  return (
    <svg viewBox="0 0 40 24" className="h-6 w-10 text-blue-500" aria-hidden="true">
      {/* speed lines */}
      <path d="M1 6h9M4 11h6M2 16h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* bus body */}
      <path d="M13 3h18c4 0 7 5 7 10v5H13z" fill="currentColor" />
      {/* windows */}
      <path d="M16 6h6v5h-6zM24 6h6c2 0 4 2.5 4.500 5H24z" fill="#133b70" />
      {/* wheels */}
      <circle cx="19" cy="19" r="3" fill="currentColor" stroke="#133b70" strokeWidth="1.500" />
      <circle cx="32" cy="19" r="3" fill="currentColor" stroke="#133b70" strokeWidth="1.500" />
    </svg>
  );
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <aside className="sticky top-0 z-40 flex max-h-screen w-full flex-col self-start bg-[#133b70] text-blue-100 md:h-screen md:w-56 md:shrink-0">
      <div className="flex shrink-0 items-center justify-between px-5 py-5">
        <Link href="/admin/dashboard" onClick={close} className="flex items-center gap-2 text-xl font-bold text-white">
          <Logo />
          SwiftRide
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="text-2xl text-white md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <div className={`${open ? "flex" : "hidden"} min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-6 md:flex`}>
        <p className="px-3 py-3 text-[11px] font-semibold uppercase tracking-wide">Operations</p>

        <nav className="flex flex-col gap-1 text-sm">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2.5 ${
                  active ? "bg-blue-600 font-semibold text-white" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 shrink-0 rounded-xl bg-white/10 p-4 md:mt-24">
          <p className="font-semibold text-white">A little help?</p>
          <Link href="/help" className="mt-1 block text-xs hover:text-white">
            Visit the support center →
          </Link>
        </div>

        <Link href="/login" className="mt-6 px-3 text-sm hover:text-white md:mt-auto md:pt-6">
          Sign out
        </Link>
      </div>
    </aside>
  );
}