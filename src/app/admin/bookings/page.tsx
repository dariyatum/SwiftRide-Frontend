"use client";

import { useMemo, useState } from "react";

type BookingStatus = "Confirmed" | "Pending" | "Cancelled";

type Booking = {
  id: string;
  customer: string;
  email: string;
  phone: string;
  route: string;
  departure: string;
  total: number;
  status: BookingStatus;
  seats: string;
  bus: string;
  payment: string;
};

const initialBookings: Booking[] = [
  {
    id: "SR-0842",
    customer: "Alex Morgan",
    email: "alex.morgan@email.com",
    phone: "+1 (415) 555-0128",
    route: "San Francisco → Los Angeles",
    departure: "Jun 18 · 08:00",
    total: 31,
    status: "Confirmed",
    seats: "A3",
    bus: "SR 102",
    payment: "Online payment · Visa ending 4242",
  },
  {
    id: "SR-0841",
    customer: "Olivia Bennett",
    email: "olivia@email.com",
    phone: "+1 (415) 555-0145",
    route: "San Diego → Los Angeles",
    departure: "Jun 16 · 09:30",
    total: 21,
    status: "Confirmed",
    seats: "B2",
    bus: "SR 101",
    payment: "Cash on board",
  },
  {
    id: "SR-0840",
    customer: "Ethan Parker",
    email: "ethan@email.com",
    phone: "+1 (415) 555-0182",
    route: "San Francisco → Sacramento",
    departure: "Jun 15 · 12:00",
    total: 17,
    status: "Pending",
    seats: "C1",
    bus: "SR 103",
    payment: "Online payment · Visa",
  },
  {
    id: "SR-0839",
    customer: "Maya Robinson",
    email: "maya@email.com",
    phone: "+1 (415) 555-0167",
    route: "Los Angeles → San Diego",
    departure: "Jun 14 · 10:00",
    total: 21,
    status: "Confirmed",
    seats: "A2",
    bus: "SR 101",
    payment: "Online payment · Mastercard",
  },
  {
    id: "SR-0838",
    customer: "Noah Williams",
    email: "noah@email.com",
    phone: "+1 (415) 555-0199",
    route: "Sacramento → San Francisco",
    departure: "Jun 14 · 16:00",
    total: 17,
    status: "Cancelled",
    seats: "D1",
    bus: "SR 103",
    payment: "Refunded",
  },
];

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [selectedBookingId, setSelectedBookingId] = useState("SR-0842");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [newStatus, setNewStatus] = useState<BookingStatus>("Confirmed");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.id.toLowerCase().includes(search.toLowerCase()) ||
        booking.customer.toLowerCase().includes(search.toLowerCase()) ||
        booking.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const selectedBooking = bookings.find(
    (booking) => booking.id === selectedBookingId
  );

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const pendingCount = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  const handleSelectBooking = (booking: Booking) => {
    setSelectedBookingId(booking.id);
    setNewStatus(booking.status);
  };

  const handleUpdateBooking = () => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === selectedBookingId
          ? { ...booking, status: newStatus }
          : booking
      )
    );

    alert("Booking status updated successfully!");
  };

  const handleCancelBooking = () => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === selectedBookingId
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );

    setNewStatus("Cancelled");
    setShowCancelModal(false);
  };

  const handleExport = () => {
    const headers = [
      "Booking ID",
      "Customer",
      "Email",
      "Route",
      "Departure",
      "Total",
      "Status",
    ];

    const rows = filteredBookings.map((booking) => [
      booking.id,
      booking.customer,
      booking.email,
      booking.route,
      booking.departure,
      booking.total,
      booking.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "swiftride-bookings.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleDownloadTicket = () => {
    if (!selectedBooking) return;

    const ticket = `
SWIFTRIDE - BOOKING TICKET

Booking ID: ${selectedBooking.id}
Customer: ${selectedBooking.customer}
Route: ${selectedBooking.route}
Departure: ${selectedBooking.departure}
Bus: ${selectedBooking.bus}
Seat: ${selectedBooking.seats}
Total: $${selectedBooking.total.toFixed(2)}
Status: ${selectedBooking.status}
    `;

    const blob = new Blob([ticket], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${selectedBooking.id}-ticket.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const getStatusStyle = (status: BookingStatus) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f6fc] p-5 text-[#173b67] md:p-8">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-gray-400">Workspace / Bookings</p>

          <h1 className="mt-5 text-3xl font-bold">Bookings</h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage every journey, from reservation to arrival.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Export bookings ↓
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Bookings", value: bookings.length },
          { label: "Confirmed", value: confirmedCount },
          { label: "Pending", value: pendingCount },
          { label: "Cancelled", value: cancelledCount },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{item.label}</p>
            <h2 className="mt-2 text-2xl font-bold">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="mt-7 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search reference, name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-[220px] flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm outline-none"
        >
          <option value="All">Status: All</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Pending">Pending</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold"
        >
          More filters ↓
        </button>

        <button
          onClick={() => {
            setSearch("");
            setStatusFilter("All");
          }}
          className="px-3 text-sm font-semibold text-blue-600"
        >
          Clear filters
        </button>
      </div>

      {showFilters && (
        <div className="mt-3 rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold">Additional filters</p>
          <p className="mt-2 text-sm text-gray-500">
            More filtering options can be added when the backend provides
            travel-date and route data.
          </p>
        </div>
      )}

      {/* Bookings Table */}
      <div className="mt-6 overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="border-b border-gray-100 bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-5 py-4">Booking ID</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Route</th>
              <th className="px-5 py-4">Departure</th>
              <th className="px-5 py-4">Total</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBookings.map((booking) => (
              <tr
                key={booking.id}
                className={`border-b border-gray-100 hover:bg-blue-50/50 ${
                  selectedBookingId === booking.id ? "bg-blue-50/50" : ""
                }`}
              >
                <td className="px-5 py-5 font-bold text-blue-600">
                  {booking.id}
                </td>

                <td className="px-5 py-5">{booking.customer}</td>

                <td className="px-5 py-5">{booking.route}</td>

                <td className="px-5 py-5">{booking.departure}</td>

                <td className="px-5 py-5">
                  ${booking.total.toFixed(2)}
                </td>

                <td className="px-5 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td className="px-5 py-5">
                  <button
                    onClick={() => handleSelectBooking(booking)}
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    View / Edit
                  </button>
                </td>
              </tr>
            ))}

            {filteredBookings.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-12 text-center text-gray-500"
                >
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Booking Details and Management */}
      {selectedBooking && (
        <div className="mt-7 grid gap-5 lg:grid-cols-2">

          {/* Booking Information */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">
                Booking {selectedBooking.id}
              </h2>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                  selectedBooking.status
                )}`}
              >
                {selectedBooking.status}
              </span>
            </div>

            <div className="mt-6">
              <p className="font-semibold">{selectedBooking.customer}</p>
              <p className="mt-1 text-sm text-gray-500">
                {selectedBooking.email}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {selectedBooking.phone}
              </p>
            </div>

            <h3 className="mt-7 text-xl font-bold">
              {selectedBooking.route}
            </h3>

            <div className="mt-4 space-y-3 text-sm text-gray-500">
              <p>Departure: {selectedBooking.departure}</p>
              <p>Bus: {selectedBooking.bus}</p>
              <p>Seat: {selectedBooking.seats}</p>
              <p>Payment: {selectedBooking.payment}</p>
            </div>

            <div className="mt-5 border-t border-gray-100 pt-5">
              <p className="text-sm text-gray-500">Total amount</p>
              <p className="mt-1 text-xl font-bold text-blue-600">
                ${selectedBooking.total.toFixed(2)}
              </p>
            </div>

            <button
              onClick={handleDownloadTicket}
              className="mt-5 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold hover:bg-gray-50"
            >
              Download ticket ↓
            </button>
          </div>

          {/* Manage Booking */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Manage booking</h2>

            <label className="mt-7 block text-sm font-semibold">
              Booking status
            </label>

            <select
              value={newStatus}
              onChange={(e) =>
                setNewStatus(e.target.value as BookingStatus)
              }
              className="mt-3 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <button
              onClick={handleUpdateBooking}
              disabled={selectedBooking.status === "Cancelled"}
              className="mt-5 w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Update booking
            </button>

            <div className="mt-9 border-t border-gray-100 pt-6">
              <h3 className="font-semibold text-red-600">
                Cancel this reservation
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                The customer will be notified according to the cancellation
                policy.
              </p>

              <button
                onClick={() => setShowCancelModal(true)}
                disabled={selectedBooking.status === "Cancelled"}
                className="mt-5 w-full rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold">Cancel this booking?</h2>

            <p className="mt-3 text-sm text-gray-500">
              Are you sure you want to cancel booking{" "}
              <strong>{selectedBooking?.id}</strong>?
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="rounded-lg border border-gray-200 px-5 py-2 text-sm font-semibold"
              >
                Go back
              </button>

              <button
                onClick={handleCancelBooking}
                className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Yes, cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}