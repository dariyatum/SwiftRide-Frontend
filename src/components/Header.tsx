"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Explore routes", href: "/search-trips" },
  { label: "My bookings", href: "/my-bookings" },
  { label: "Help center", href: "/help" },
];

export default function Header({ auth }: { auth: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // Hide the customer header on admin pages
  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link
          href="/"
          onClick={close}
          className="flex items-center gap-2 text-xl font-bold text-[#133b70]"
        >
          <svg
            width="38"
            height="22"
            viewBox="0 0 38 22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 6h6M1 11h8M4 16h5"
              stroke="#2563eb"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M12 2h16l8 9v7H12z" fill="#2563eb" />
            <path d="M26 5h2l5 6h-7z" fill="#133b70" />
            <circle cx="17" cy="18" r="3" fill="#133b70" />
            <circle cx="30" cy="18" r="3" fill="#133b70" />
          </svg>
          SwiftRide
        </Link>

        {/* Burger button: mobile only */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="rounded-md p-2 text-[#133b70] md:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>

        {/* Menu: dropdown on mobile, in one row on desktop */}
        <div
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-4 border-b border-slate-100 bg-white px-6 py-4 md:static md:flex md:flex-1 md:flex-row md:items-center md:border-0 md:p-0`}
        >
          <nav className="flex flex-col gap-4 text-sm text-slate-500 md:mx-auto md:flex-row md:gap-12">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="hover:text-blue-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Log in / Sign up, or Log out: decided on the server (see AuthButtons.tsx) */}
  <div className="flex flex-col gap-3 text-center text-sm font-semibold md:flex-row">
    {auth}
  </div>

        </div>
      </div>
    </header>
  );
}