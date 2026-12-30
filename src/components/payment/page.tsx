"use client";

import { useState } from "react";

type PaymentMethod = "online" | "cash";

export default function PaymentPage() {
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("online");

  const [agreed, setAgreed] = useState(false);
  const [message, setMessage] = useState("");

  const ticketFare = 29;
  const bookingFee = 2;
  const total = ticketFare + bookingFee;

  const inputStyle =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!agreed) {
      setMessage("Please agree to the booking terms before continuing.");
      return;
    }

    // UI demonstration only. Connect your backend/payment provider later.
    setMessage(
      paymentMethod === "online"
        ? "Payment information is ready. Payment processing is not connected yet."
        : "Cash on board selected. Booking processing is not connected yet."
    );
  };

  return (
    <main className="min-h-screen bg-[#f4f5fc] text-[#173d69]">
      <div className="mx-auto max-w-[1180px] px-5 py-6 sm:px-8">
        {/* Back button */}
        <a
          href="/passenger-details"
          className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-blue-600 hover:text-blue-800"
        >
          ← Back to passenger details
        </a>

        {/* Booking progress */}
        <div className="mb-7 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-blue-700">
          <span>01 Choose seats</span>
          <div className="h-[2px] w-8 bg-blue-200" />

          <span>02 Passenger details</span>
          <div className="h-[2px] w-8 bg-blue-200" />

          <span className="text-blue-600">03 Payment</span>
          <div className="h-[2px] w-8 bg-blue-200" />

          <span className="text-gray-400">04 Confirmation</span>
        </div>

        {/* Page heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            You’re one step away
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Choose how you’d like to pay. Your ride is almost booked.
          </p>
        </div>

        {/* Main content */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
            {/* Payment form */}
            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
              <h2 className="mb-5 text-lg font-bold">
                How would you like to pay?
              </h2>

              {/* Online payment option */}
              <label
                className={`mb-2 flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition ${
                  paymentMethod === "online"
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={() => {
                    setPaymentMethod("online");
                    setMessage("");
                  }}
                  className="mt-0.5 accent-blue-600"
                />

                <div>
                  <p className="text-sm font-semibold text-blue-700">
                    Pay online
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    Credit or debit card · Instant confirmation
                  </p>
                </div>
              </label>

              {/* Cash payment option */}
              <label
                className={`mb-6 flex cursor-pointer items-start gap-2 rounded-lg border p-3 transition ${
                  paymentMethod === "cash"
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => {
                    setPaymentMethod("cash");
                    setMessage("");
                  }}
                  className="mt-0.5 accent-blue-600"
                />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Pay cash on board
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    Reserve now. Pay the driver before departure.
                  </p>
                </div>
              </label>

              {/* Card details */}
              {paymentMethod === "online" && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Cardholder name
                    </label>
                    <input
                      type="text"
                      name="cardholder"
                      placeholder="Alex Morgan"
                      required
                      autoComplete="cc-name"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold">
                      Card number
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="4242 4242 4242 4242"
                      required
                      inputMode="numeric"
                      autoComplete="cc-number"
                      maxLength={19}
                      className={inputStyle}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-bold">
                        Expiry date
                      </label>
                      <input
                        type="text"
                        name="expiry"
                        placeholder="06 / 29"
                        required
                        autoComplete="cc-exp"
                        maxLength={7}
                        className={inputStyle}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold">
                        Security code
                      </label>
                      <input
                        type="password"
                        name="securityCode"
                        placeholder="•••"
                        required
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        maxLength={4}
                        className={inputStyle}
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "cash" && (
                <div className="rounded-lg bg-blue-50 p-4 text-sm text-gray-600">
                  You can reserve your seat now and pay the driver in cash
                  before departure.
                </div>
              )}

              {/* Terms and conditions */}
              <label className="mt-6 flex cursor-pointer items-start gap-2 text-xs text-gray-500">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 accent-blue-600"
                />

                <span>
                  I agree to the booking terms and cancellation policy.
                </span>
              </label>

              <p className="mt-6 text-xs font-semibold text-blue-700">
                Secure, encrypted payment. No hidden charges.
              </p>

              {message && (
                <div
                  role="status"
                  className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-700"
                >
                  {message}
                </div>
              )}
            </section>

            {/* Journey summary */}
            <aside className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-bold">Your journey</h2>

              <p className="mb-4 text-[10px] font-bold uppercase text-blue-600">
                THU, JUNE 18, 2026
              </p>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-bold">
                    08:00&nbsp; San Francisco
                  </p>
                </div>

                <div className="pl-1 text-xs text-gray-500">
                  ↓ &nbsp; 6h 30m · Direct
                </div>

                <div>
                  <p className="text-sm font-bold">
                    14:30&nbsp; Los Angeles
                  </p>
                </div>
              </div>

              <div className="my-5 border-t border-gray-100" />

              <div className="space-y-2 text-xs text-gray-500">
                <p>Premium shuttle · SR 102</p>
                <p>1 adult · Seat A3 · Window</p>
              </div>

              <div className="my-5 border-t border-gray-200" />

              {/* Price breakdown */}
              <div className="space-y-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Ticket fare</span>
                  <span className="font-bold text-gray-800">
                    ${ticketFare.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Booking fee</span>
                  <span className="font-bold text-gray-800">
                    ${bookingFee.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="my-5 border-t border-gray-200" />

              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold">Total (USD)</span>
                <span className="text-2xl font-bold text-blue-600">
                  ${total.toFixed(2)}
                </span>
              </div>
            </aside>
          </div>

          {/* Submit button */}
          <div className="mt-4 lg:max-w-[calc(100%-320px)]">
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              {paymentMethod === "online"
                ? `Pay $${total.toFixed(2)} & confirm →`
                : "Confirm booking →"}
            </button>

            <p className="mt-3 text-xs text-gray-500">
              Cancel for free up to 24 hours before departure.
            </p>
          </div>
        </form>
      </div>

      {/* Bottom decoration */}
      <div className="mt-8 h-6 w-full bg-[#173d69]" />
    </main>
  );
}