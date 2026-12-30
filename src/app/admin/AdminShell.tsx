"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./admin-shell.css";

const NAV = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Bookings", href: "/admin/bookings" },
  { label: "Buses", href: "/admin/buses" },
  { label: "Routes", href: "/admin/route" },
  { label: "Schedules", href: "/admin/schedules" },
  { label: "Locations", href: "/admin/locations" },
];

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const current = NAV.find(
    (n) => pathname === n.href || pathname.startsWith(n.href + "/"),
  );

  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-logo">SwiftRide</div>
        <p className="adm-label">Operations</p>
        <nav className="adm-nav">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={
                n.href === current?.href ? "adm-link active" : "adm-link"
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="adm-help">
          <strong>A little help?</strong>
          <a href="#">Visit the support center</a>
        </div>
        <Link href="/admin/login" className="adm-signout">
          Sign out
        </Link>
      </aside>

      <div className="adm-main">
        <header className="adm-top">
          <span className="adm-crumbs">
            Workspace / {current?.label ?? "Admin"}
          </span>
          <Link href="/" className="adm-site">
            View customer website
          </Link>
        </header>
        <div className="adm-body">{children}</div>
      </div>
    </div>
  );
}
