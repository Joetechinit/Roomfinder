import type { Hotel } from "@/types";
import { DirectoryHotelCard } from "@/components/homepage/DirectoryHotelCard";

/**
 * "All hotels in Lagos" — the directory below the bookable stays on
 * the homepage. These hotels are real, but their owners have not
 * claimed them yet, so guests cannot book them. Each card links to
 * the hotel's own page, where the owner can claim it.
 */
export function DirectoryHotels({ hotels }: { hotels: Hotel[] }) {
  if (hotels.length === 0) return null;
  return (
    <section
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      aria-label="All hotels in Lagos"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            All hotels in Lagos
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
            Every hotel we have listed in Lagos — including ones their
            owners have not claimed yet. These stays are{" "}
            <strong className="font-bold text-navy-900">not yet bookable</strong>{" "}
            on RoomFinder: a hotel goes live for booking only after its
            owner claims it and our team verifies it in person. Own one
            of these hotels? Claim it from the hotel&apos;s page.
          </p>
        </div>
        <p className="text-sm font-bold text-navy-900">
          {hotels.length} {hotels.length === 1 ? "hotel" : "hotels"} listed
        </p>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {hotels.map((hotel) => (
          <DirectoryHotelCard key={hotel.slug} hotel={hotel} />
        ))}
      </div>
    </section>
  );
}
