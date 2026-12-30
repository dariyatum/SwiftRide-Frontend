"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/actions/auth";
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

  return (
    <aside className="hidden w-60 shrink-0 flex-col bg-navy p-4 text-white lg:flex">
      <Link href="/admin/dashboard" className="px-3 py-5 text-2xl font-bold">
        SwiftRide
      </Link>

      <p className="mt-6 px-3 text-xs font-bold uppercase tracking-wide text-blue-200">
        Operations
      </p>
      <nav className="mt-5 flex flex-col gap-1">
        {links.map((l) => {
          const active = pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-5 py-3 text-sm ${
                active
                  ? "bg-primary font-bold"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl bg-white/10 p-4">
        <p className="font-bold">A little help?</p>
        <Link href="/help" className="mt-4 block text-sm text-blue-100">
          Visit the support center →
        </Link>
      </div>

      <form action={logout} className="mt-10">
        <button className="px-4 py-3 text-sm text-blue-100 hover:text-white">
          Sign out
        </button>
      </form>
    </aside>
  );
}
