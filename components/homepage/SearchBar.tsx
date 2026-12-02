"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BedDouble,
  CalendarDays,
  ChevronDown,
  MapPin,
  Minus,
  Plus,
  Search,
  UsersRound,
} from "lucide-react";
import { nigerianCities } from "@/data/hotels";
import { todayISO } from "@/lib/utils";
import { cn } from "@/lib/utils";

/** "hero" renders the quick-destination chips in white (dark hero background);
 *  "plain" renders them in navy for use on light pages such as /hotels. */
export function SearchBar({ variant = "hero" }: { variant?: "hero" | "plain" }) {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  // Dates start empty and are chosen by the guest: reading the current
  // time during render is forbidden by Next.js 16 prerendering.
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [showGuests, setShowGuests] = useState(false);
  const [error, setError] = useState("");
  const destRef = useRef<HTMLDivElement>(null);

  const suggestions = nigerianCities.filter((c) =>
    c.toLowerCase().includes(destination.trim().toLowerCase())
  );

  // Close the autocomplete when tapping outside it
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (value && checkOut <= value) {
      const next = new Date(`${value}T00:00:00`);
      next.setDate(next.getDate() + 2);
      setCheckOut(next.toISOString().split("T")[0]);
    }
  };

  const handleSearch = () => {
    if (!destination.trim()) {
      setError("Please choose a destination to search.");
      return;
    }
    if (!checkIn || !checkOut) {
      setError("Please choose your check-in and check-out dates.");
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
      destination: destination.trim(),
      checkIn,
      checkOut,
      guests: String(guests),
      rooms: String(rooms),
    });
    router.push(`/hotels?${params.toString()}`);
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
    <div className="w-full">
      <div className="grid gap-2 rounded-2xl bg-white p-2 shadow-xl shadow-navy-950/20 md:grid-cols-[1.4fr_1fr_1fr_1fr_auto] md:rounded-full md:p-1.5">
        {/* Destination with autocomplete */}
        <div ref={destRef} className="relative">
          <label htmlFor="search-destination" className="sr-only">
            Destination
          </label>
          <div className="flex items-center gap-2 rounded-xl px-3 py-2.5 md:rounded-full">
            <MapPin className="h-5 w-5 shrink-0 text-royal-600" aria-hidden />
            <input
              id="search-destination"
              type="text"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Where are you going?"
              autoComplete="off"
              className="w-full bg-transparent text-sm font-medium text-navy-900 outline-none placeholder:text-slate-400"
            />
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <ul className="nice-scroll absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-mist-200 bg-white py-1 shadow-xl">
              {suggestions.map((city) => (
                <li key={city}>
                  <button
                    type="button"
                    onClick={() => {
                      setDestination(city);
                      setShowSuggestions(false);
                    }}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-royal-50 hover:text-navy-900"
                  >
                    <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
                    {city}, Nigeria
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Check-in */}
        <div className="flex items-center gap-2 rounded-xl px-3 py-2.5 md:rounded-full">
          <CalendarDays className="h-5 w-5 shrink-0 text-royal-600" aria-hidden />
          <div className="w-full">
            <label htmlFor="search-checkin" className="block text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
              Check-in
            </label>
            <input
              id="search-checkin"
              type="date"
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-navy-900 outline-none"
            />
          </div>
        </div>

        {/* Check-out */}
        <div className="flex items-center gap-2 rounded-xl px-3 py-2.5 md:rounded-full">
          <CalendarDays className="h-5 w-5 shrink-0 text-royal-600" aria-hidden />
          <div className="w-full">
            <label htmlFor="search-checkout" className="block text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
              Check-out
            </label>
            <input
              id="search-checkout"
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-navy-900 outline-none"
            />
          </div>
        </div>

        {/* Guests & rooms */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowGuests((v) => !v)}
            aria-expanded={showGuests}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left md:rounded-full"
          >
            <UsersRound className="h-5 w-5 shrink-0 text-royal-600" aria-hidden />
            <span className="flex-1">
              <span className="block text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
                Guests & rooms
              </span>
              <span className="block text-sm font-medium text-navy-900">
                {guests} guest{guests > 1 ? "s" : ""} · {rooms} room{rooms > 1 ? "s" : ""}
              </span>
            </span>
            <ChevronDown
              className={cn("h-4 w-4 text-slate-400 transition-transform", showGuests && "rotate-180")}
              aria-hidden
            />
          </button>
          {showGuests && (
            <>
              <button
                type="button"
                aria-label="Close guest selector"
                onClick={() => setShowGuests(false)}
                className="fixed inset-0 z-20 cursor-default"
              />
              <div className="absolute right-0 z-30 mt-2 w-72 rounded-2xl border border-mist-200 bg-white p-4 shadow-xl">
                {stepper("Guests", guests, 1, 10, setGuests)}
                {stepper("Rooms", rooms, 1, 5, setRooms)}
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

        {/* Search button */}
        <button
          type="button"
          onClick={handleSearch}
          className="flex items-center justify-center gap-2 rounded-xl bg-royal-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-700 md:rounded-full"
        >
          <Search className="h-5 w-5" aria-hidden />
          Search
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {/* Quick destination chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span
          className={cn(
            "flex items-center gap-1.5 text-xs font-semibold",
            variant === "hero" ? "text-white/80" : "text-slate-500"
          )}
        >
          <BedDouble className="h-4 w-4" aria-hidden />
          Popular:
        </span>
        {["Lagos", "Abuja", "Enugu", "Calabar", "Port Harcourt"].map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => setDestination(city)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
              variant === "hero"
                ? "border-white/40 text-white hover:bg-white hover:text-navy-900"
                : "border-mist-300 text-navy-900 hover:border-royal-600 hover:text-royal-600"
            )}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
