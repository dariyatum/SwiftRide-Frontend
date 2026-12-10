import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-xl font-bold text-blue-600">
          SwiftRide
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
          <Link href="/search-trips" className="hover:text-blue-600">
            Search Trips
          </Link>
          <Link href="/my-bookings" className="hover:text-blue-600">
            My Bookings
          </Link>
          <Link href="/login" className="hover:text-blue-600">
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}