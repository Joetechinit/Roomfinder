import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BedDouble, Search } from "lucide-react";
import { getHotelBySlug } from "@/data/hotels";
import { getRoomsForHotel } from "@/data/rooms";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Complete your booking — RoomFinder",
  description:
    "Review your stay, add your guest details and confirm your booking. Demonstration only — no payment is taken.",
};

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function num(value: string | string[] | undefined, fallback: number): number {
  const parsed = parseInt(first(value), 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

/**
 * Reads the booking selection from the URL and renders the checkout
 * flow. Lives inside a Suspense boundary: with cacheComponents enabled,
 * awaiting searchParams during prerendering is a build error unless it
 * streams behind Suspense.
 */
async function BookingLoader({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const hotel = getHotelBySlug(first(params.hotel));
  const rooms = hotel ? getRoomsForHotel(hotel) : [];
  const room = rooms.find((r) => r.id === first(params.room));

  if (!hotel || !room) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-mist-200 bg-white p-8 text-center shadow-lg shadow-navy-900/5 sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-royal-50">
          <BedDouble className="h-8 w-8 text-royal-600" aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-navy-900">No stay selected yet</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
          This booking page needs a hotel and room to check out. Search for a stay first,
          then choose your dates and room to continue.
        </p>
        <Link
          href="/hotels"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-700"
        >
          <Search className="h-4 w-4" aria-hidden />
          Find hotels
        </Link>
      </div>
    );
  }

  return (
    <BookingFlow
      hotel={hotel}
      rooms={rooms}
      initialRoom={room}
      initialCheckIn={first(params.checkIn)}
      initialCheckOut={first(params.checkOut)}
      initialGuests={num(params.guests, 2)}
      initialRooms={num(params.rooms, 1)}
    />
  );
}

function BookingSkeleton() {
  return (
    <div aria-busy="true">
      <div className="animate-pulse rounded-2xl border border-mist-200 bg-white p-5 shadow-sm">
        <div className="h-6 w-64 max-w-full rounded-full bg-mist-100" />
        <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-mist-100" />
      </div>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        <div className="animate-pulse rounded-2xl border border-mist-200 bg-white p-6 shadow-sm">
          <div className="h-8 w-56 max-w-full rounded-full bg-mist-100" />
          <div className="mt-5 h-28 rounded-2xl bg-mist-100" />
          <div className="mt-4 h-12 rounded-xl bg-mist-100" />
          <div className="mt-3 h-12 rounded-xl bg-mist-100" />
        </div>
        <div className="animate-pulse overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-sm">
          <div className="h-44 bg-mist-100" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-3/4 rounded-full bg-mist-100" />
            <div className="h-4 w-1/2 rounded-full bg-mist-100" />
            <div className="h-4 w-2/3 rounded-full bg-mist-100" />
          </div>
        </div>
      </div>
      <p className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-slate-500">
        <BedDouble className="h-5 w-5 animate-bounce text-royal-600" aria-hidden />
        Preparing your booking…
      </p>
    </div>
  );
}

export default function BookingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="bg-navy-900 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">Complete your booking</h1>
          <p className="mt-1 text-sm text-white/70">
            Review your stay, add your details and confirm — demonstration only, no payment
            is taken.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense fallback={<BookingSkeleton />}>
          <BookingLoader searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
