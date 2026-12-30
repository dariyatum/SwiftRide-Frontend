"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const mainLinks = [
  { label: "Explore routes", href: "/search-trips" },
  { label: "My bookings", href: "/my-bookings" },
  { label: "Help center", href: "/help" },
];

const legalLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
];

export default function Footer() {
  const pathname = usePathname();

  // Hide the customer footer on admin pages
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-[#133b70] text-blue-100">
      <div className="mx-auto max-w-6xl px-6 py-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" className="text-lg font-bold text-white">
              SwiftRide
            </Link>
            <p className="mt-1 text-xs">Good journeys start here.</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-xs md:mr-auto md:ml-52">
            {[mainLinks, legalLinks].map((group, index) => (
              <ul key={index} className="flex flex-wrap gap-x-3 gap-y-2">
                {group.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>

        <p className="mt-8 text-[11px]">
          © {new Date().getFullYear()} SwiftRide. All rights reserved.
        </p>
      </div>
    </footer>
  );
}