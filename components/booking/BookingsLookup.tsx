"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, CheckCircle2, MapPin, Search, XCircle } from "lucide-react";
import { formatDateShort, formatNaira } from "@/lib/utils";
import { inputCls, labelCls, errorCls } from "@/components/dashboard/ui";

interface FoundBooking {
  reference: string;
  hotelName: string;
  hotelSlug: string;
  roomName: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  roomsBooked: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
}

const PAYMENT_LABELS: Record<string, string> = {
  paystack: "Paystack",
  flutterwave: "Flutterwave",
  "bank-transfer": "Bank transfer",
  "pay-at-hotel": "Pay at hotel",
};

/**
 * Guest booking lookup: reference + email → the booking, with a
 * cancel button. The pair must match the booking; anything else
 * gets the same generic "not found" from the API, so a reference
 * cannot be probed without the email it was made with.
 */
export function BookingsLookup() {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [booking, setBooking] = useState<FoundBooking | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [cancelBusy, setCancelBusy] = useState(false);
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBooking(null);
    setCancelled(false);
    setConfirmingCancel(false);
    setBusy(true);
    try {
      const res = await fetch(
        `/api/bookings?reference=${encodeURIComponent(reference.trim())}&email=${encodeURIComponent(email.trim())}`
      );
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        setError(
          typeof body.error === "string" && body.error
            ? body.error
            : "Booking not found."
        );
        return;
      }
      setBooking((await res.json()) as FoundBooking);
    } catch {
      setError("Could not find the booking. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function cancel() {
    if (!booking) return;
    setError("");
    setCancelBusy(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: booking.reference, email: email.trim() }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        setError(
          typeof body.error === "string" && body.error
            ? body.error
            : "Could not cancel the booking."
        );
        return;
      }
      setCancelled(true);
      setConfirmingCancel(false);
    } catch {
      setError("Could not cancel the booking. Please try again.");
    } finally {
      setCancelBusy(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={lookup}
        className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="lookup-reference" className={labelCls}>
              Booking reference
            </label>
            <input
              id="lookup-reference"
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value.toUpperCase())}
              placeholder="e.g. RF-123ABC"
              className={`${inputCls} font-mono uppercase`}
              autoComplete="off"
            />
          </div>
          <div>
            <label htmlFor="lookup-email" className={labelCls}>
              Email you booked with
            </label>
            <input
              id="lookup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputCls}
              autoComplete="email"
            />
          </div>
        </div>
        {error && (
          <p className={`${errorCls} mt-4`} role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="mt-4 flex items-center gap-2 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Search className="h-4 w-4" aria-hidden />
          {busy ? "Looking up…" : "Find booking"}
        </button>
      </form>

      {cancelled && booking && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden />
          <p className="text-sm leading-relaxed text-emerald-800">
            <span className="font-bold">Booking {booking.reference} is cancelled.</span>{" "}
            Nothing was charged. If you paid already, the hotel will confirm
            the refund with you.
          </p>
        </div>
      )}

      {booking && !cancelled && (
        <div className="mt-4 overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-mist-100 p-5">
            <div>
              <p className="flex items-center gap-2 text-base font-bold text-navy-900">
                <CheckCircle2 className="h-5 w-5 text-royal-600" aria-hidden />
                {booking.hotelName}
              </p>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
                {booking.roomName}
              </p>
            </div>
            <span
              className={
                booking.status === "cancelled"
                  ? "rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700"
                  : "rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700"
              }
            >
              {booking.status === "cancelled" ? "Cancelled" : "Confirmed"}
            </span>
          </div>
          <dl className="grid gap-x-6 gap-y-3 p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Reference</dt>
              <dd className="mt-0.5 font-mono font-bold text-navy-900">{booking.reference}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Guest</dt>
              <dd className="mt-0.5 font-semibold text-navy-900">{booking.guestName}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Dates</dt>
              <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-navy-900">
                <CalendarDays className="h-4 w-4 text-royal-600" aria-hidden />
                {formatDateShort(booking.checkIn)} → {formatDateShort(booking.checkOut)}
              </dd>
              <dd className="text-xs text-slate-500">
                {booking.nights} night{booking.nights > 1 ? "s" : ""} ·{" "}
                {booking.guests} guest{booking.guests > 1 ? "s" : ""} ·{" "}
                {booking.roomsBooked} room{booking.roomsBooked > 1 ? "s" : ""}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Payment</dt>
              <dd className="mt-0.5 font-semibold text-navy-900">
                {PAYMENT_LABELS[booking.paymentMethod] ?? booking.paymentMethod} ·{" "}
                {booking.paymentStatus}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Total</dt>
              <dd className="mt-0.5 text-2xl font-extrabold text-navy-900">
                {formatNaira(booking.totalAmount)}
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-center gap-3 border-t border-mist-100 p-5">
            {booking.hotelSlug && (
              <Link
                href={`/hotels/${booking.hotelSlug}`}
                className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
              >
                View the hotel
              </Link>
            )}
            {booking.status !== "cancelled" &&
              (confirmingCancel ? (
                <>
                  <button
                    type="button"
                    onClick={() => void cancel()}
                    disabled={cancelBusy}
                    className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {cancelBusy ? "Cancelling…" : "Yes, cancel this booking"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingCancel(false)}
                    className="rounded-full border-2 border-mist-300 px-5 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:border-navy-900 hover:text-navy-900"
                  >
                    Keep it
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingCancel(true)}
                  className="rounded-full border-2 border-red-600 px-5 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                >
                  Cancel booking
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
