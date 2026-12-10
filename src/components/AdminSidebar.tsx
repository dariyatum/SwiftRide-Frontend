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

export default function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <aside className="flex w-full flex-col bg-[#133b70] text-blue-100 md:min-h-screen md:w-56 md:shrink-0">
      <div className="flex items-center justify-between px-5 py-4">
        <Link href="/admin/dashboard" onClick={close} className="text-xl font-bold text-white">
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

      <div className={`${open ? "flex" : "hidden"} flex-1 flex-col px-3 pb-4 md:flex`}>
        <p className="px-3 py-3 text-[11px] font-semibold uppercase tracking-wide">Operations</p>

        <nav className="flex flex-col gap-1 text-sm">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className={`rounded-lg px-3 py-2.5 ${
                  active ? "bg-blue-600 font-semibold text-white" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 rounded-xl bg-white/10 p-4 md:mt-auto">
          <p className="font-semibold text-white">A little help?</p>
          <Link href="/help" className="mt-1 block text-xs hover:text-white">
            Visit the support center →
          </Link>
        </div>

        <Link href="/login" className="mt-6 px-3 text-sm hover:text-white">
          Sign out
        </Link>
      </div>
    </aside>
  );
}