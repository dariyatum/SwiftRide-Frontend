import { NextResponse, type NextRequest } from "next/server";
import { decrypt } from "@/lib/session";

const customerRoutes = [
  "/my-bookings",
  "/booking",
  "/seat-selection",
  "/passenger-details",
  "/payment",
];
const guestOnly = ["/login", "/register", "/forgot-password"];

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const session = await decrypt(req.cookies.get("session")?.value);

  // Admin area: everything under /admin except the admin login page
  if (path.startsWith("/admin") && path !== "/admin/login") {
    if (session?.role !== "admin") {
      return NextResponse.redirect(new URL("/admin/login", req.nextUrl));
    }
  }

  // Customer pages: send to login and come back afterwards
  if (customerRoutes.some((r) => path.startsWith(r)) && !session) {
    const url = new URL("/login", req.nextUrl);
    url.searchParams.set("next", path + req.nextUrl.search);
    return NextResponse.redirect(url);
  }

  // Logged-in users don't need the login or sign-up pages
  if (guestOnly.includes(path) && session) {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|svg|jpg|webp)$).*)",
  ],
};
