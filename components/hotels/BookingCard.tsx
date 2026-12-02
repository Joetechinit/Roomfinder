"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BedDouble, CalendarDays, ChevronDown, Minus, Plus, ShieldCheck, UsersRound } from "lucide-react";
import type { Hotel, Room } from "@/types";
import { formatNaira, nightsBetween, priceBreakdown, todayISO } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function BookingCard({
  hotel,
  rooms,
  selectedRoom,
  onSelectRoom,
}: {
  hotel: Hotel;
  rooms: Room[];
  selectedRoom: Room;
  onSelectRoom: (room: Room) => void;
}) {
  const router = useRouter();
  // Dates start empty and are chosen by the guest: reading the current
  // time during render is forbidden by Next.js 16 prerendering, so the
  // "today" check happens in event handlers only.
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [showGuests, setShowGuests] = useState(false);
  const [error, setError] = useState("");

  const nights = nightsBetween(checkIn, checkOut);
  const { subtotal, taxes, serviceFee, total } = priceBreakdown(
    selectedRoom.pricePerNight,
    nights,
    roomsCount
  );

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    let nextOut = checkOut;
    if (value && checkOut <= value) {
      const next = new Date(`${value}T00:00:00`);
      next.setDate(next.getDate() + 2);
      nextOut = next.toISOString().split("T")[0];
      setCheckOut(nextOut);
    }
    // A date error shown by an earlier Reserve attempt must clear as soon
    // as the guest picks a valid pair — it must not linger under the price.
    if (value && nextOut && nextOut > value && value >= todayISO()) setError("");
  };

  const handleCheckOutChange = (value: string) => {
    setCheckOut(value);
    if (checkIn && value && value > checkIn && checkIn >= todayISO()) setError("");
  };

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      setError("Please choose your check-in and check-out dates first.");
      return;
    }
    if (checkIn < todayISO()) {
      setError("Check-in cannot be in the past.");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    const params = new URLSearchParams({
      hotel: hotel.slug,
      room: selectedRoom.id,
      checkIn,
      checkOut,
      guests: String(guests),
      rooms: String(roomsCount),
    });
    router.push(`/booking?${params.toString()}`);
  };

  const stepper = (
    label: string,
    value: number,
    min: number,
    max: number,
    onChange: (v: number) => void
  ) => (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <span className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-mist-300 text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600 disabled:opacity-30"
        >
          <Minus className="h-4 w-4" aria-hidden />
        </button>
        <span className="w-5 text-center text-sm font-bold text-navy-900">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-mist-300 text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600 disabled:opacity-30"
        >
          <Plus className="h-4 w-4" aria-hidden />
        </button>
      </span>
    </div>
  );

  return (
    <div className="rounded-2xl border border-mist-200 bg-white p-5 shadow-lg shadow-navy-900/5">
      <p className="text-sm text-slate-500">
        From <span className="text-2xl font-extrabold text-navy-900">{formatNaira(selectedRoom.pricePerNight)}</span>
        <span className="text-sm font-medium text-slate-500"> / night</span>
      </p>
      <p className="mt-0.5 text-xs font-medium text-slate-500">
        {selectedRoom.name} · {hotel.rating.toFixed(1)} guest rating
      </p>

      {/* Room selector */}
      <div className="mt-4">
        <label htmlFor="booking-room" className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
          <BedDouble className="h-4 w-4 text-royal-600" aria-hidden />
          Room type
        </label>
        <select
          id="booking-room"
          value={selectedRoom.id}
          onChange={(e) => {
            const room = rooms.find((r) => r.id === e.target.value);
            if (room) onSelectRoom(room);
          }}
          className="w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none focus:border-royal-600"
        >
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name} — {formatNaira(room.pricePerNight)}/night
            </option>
          ))}
        </select>
      </div>

      {/* Dates */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-mist-300 px-3 py-2">
          <label htmlFor="booking-checkin" className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
            <CalendarDays className="h-3.5 w-3.5 text-royal-600" aria-hidden />
            Check-in
          </label>
          <input
            id="booking-checkin"
            type="date"
            value={checkIn}
            onChange={(e) => handleCheckInChange(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-navy-900 outline-none"
          />
        </div>
        <div className="rounded-xl border border-mist-300 px-3 py-2">
          <label htmlFor="booking-checkout" className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
            <CalendarDays className="h-3.5 w-3.5 text-royal-600" aria-hidden />
            Check-out
          </label>
          <input
            id="booking-checkout"
            type="date"
            value={checkOut}
            onChange={(e) => handleCheckOutChange(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-navy-900 outline-none"
          />
        </div>
      </div>

      {/* Guests & rooms */}
      <div className="relative mt-3">
        <button
          type="button"
          onClick={() => setShowGuests((v) => !v)}
          aria-expanded={showGuests}
          className="flex w-full items-center gap-2 rounded-xl border border-mist-300 px-3 py-2.5 text-left"
        >
          <UsersRound className="h-5 w-5 shrink-0 text-royal-600" aria-hidden />
          <span className="flex-1 text-sm font-medium text-navy-900">
            {guests} guest{guests > 1 ? "s" : ""} · {roomsCount} room{roomsCount > 1 ? "s" : ""}
          </span>
          <ChevronDown className={cn("h-4 w-4 text-slate-400 transition-transform", showGuests && "rotate-180")} aria-hidden />
        </button>
        {showGuests && (
          <>
            <button
              type="button"
              aria-label="Close guest selector"
              onClick={() => setShowGuests(false)}
              className="fixed inset-0 z-20 cursor-default"
            />
            <div className="absolute left-0 right-0 z-30 mt-2 rounded-2xl border border-mist-200 bg-white p-4 shadow-xl">
              {stepper("Guests", guests, 1, 10, setGuests)}
              {stepper("Rooms", roomsCount, 1, 5, setRoomsCount)}
              <button
                type="button"
                onClick={() => setShowGuests(false)}
                className="mt-2 w-full rounded-full bg-royal-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-700"
              >
                Done
              </button>
            </div>
          </>
        )}
      </div>

      {/* Price summary */}
      <div className="mt-4 space-y-2 border-t border-mist-100 pt-4 text-sm">
        {nights > 0 ? (
          <>
            <div className="flex justify-between text-slate-600">
              <span>
                {formatNaira(selectedRoom.pricePerNight)} × {nights} night{nights > 1 ? "s" : ""}
                {roomsCount > 1 ? ` × ${roomsCount} rooms` : ""}
              </span>
              <span className="font-semibold text-navy-900">{formatNaira(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Taxes &amp; fees (7.5% VAT, demo)</span>
              <span className="font-semibold text-navy-900">{formatNaira(taxes)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Service fee (demo)</span>
              <span className="font-semibold text-navy-900">{formatNaira(serviceFee)}</span>
            </div>
            <div className="flex justify-between border-t border-mist-100 pt-2 text-base font-extrabold text-navy-900">
              <span>Total</span>
              <span>{formatNaira(total)}</span>
            </div>
          </>
        ) : (
          <p className="text-sm text-slate-500">
            Choose your dates to see the full price for your stay.
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleReserve}
        className="mt-4 w-full rounded-full bg-royal-600 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-700"
      >
        Reserve — continue to booking
      </button>
      <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-slate-500">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
        No payment is taken now. This is a demonstration — the booking flow in Phase 3
        collects guest details and shows payment options without charging anything.
      </p>
    </div>
  );
}
