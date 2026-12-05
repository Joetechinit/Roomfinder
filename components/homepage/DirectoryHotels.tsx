"use client";

import { useMemo, useState } from "react";
import type { Hotel } from "@/types";
import { DirectoryHotelCard } from "@/components/homepage/DirectoryHotelCard";
import { cn } from "@/lib/utils";

type DirectoryTab = "all" | "hotels" | "apartments";

/**
 * "All stays in Lagos" — the directory below the bookable stays on
 * the homepage. These hotels and apartments are real, but their
 * owners have not claimed them yet, so guests cannot book them.
 * Each card links to the property's own page, where the owner can
 * claim it. The Hotels / Apartments tabs switch which kind is shown.
 */
export function DirectoryHotels({ hotels }: { hotels: Hotel[] }) {
  const [tab, setTab] = useState<DirectoryTab>("all");

  const counts = useMemo(
    () => ({
      all: hotels.length,
      hotels: hotels.filter((h) => h.type !== "Apartment").length,
      apartments: hotels.filter((h) => h.type === "Apartment").length,
    }),
    [hotels]
  );

  const shown = useMemo(() => {
    if (tab === "apartments") return hotels.filter((h) => h.type === "Apartment");
    if (tab === "hotels") return hotels.filter((h) => h.type !== "Apartment");
    return hotels;
  }, [hotels, tab]);

  if (hotels.length === 0) return null;
  return (
    <section
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      aria-label="All stays in Lagos"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            All stays in Lagos
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
            Every hotel and apartment we have listed in Lagos — including
            ones their owners have not claimed yet. These stays are{" "}
            <strong className="font-bold text-navy-900">not yet bookable</strong>{" "}
            on RoomFinder: a property goes live for booking only after its
            owner claims it and our team verifies it in person. Own one
            of these stays? Claim it from the property&apos;s page.
          </p>
        </div>
        <p className="text-sm font-bold text-navy-900">
          {shown.length} of {hotels.length}{" "}
          {hotels.length === 1 ? "stay" : "stays"} listed
        </p>
      </div>

      {/* Hotels / Apartments / All — pick a kind, see only that kind */}
      <div
        className="mt-6 inline-flex w-fit max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-mist-200 bg-white p-1 shadow-sm"
        role="tablist"
        aria-label="Directory by type"
      >
        {(
          [
            { value: "hotels", label: `Hotels (${counts.hotels})` },
            { value: "apartments", label: `Apartments (${counts.apartments})` },
            { value: "all", label: `All (${counts.all})` },
          ] as { value: DirectoryTab; label: string }[]
        ).map(({ value, label }) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition-colors sm:px-5 sm:py-2.5 sm:text-sm",
              tab === value
                ? "bg-navy-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-mist-100 hover:text-navy-900"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((hotel) => (
          <DirectoryHotelCard key={hotel.slug} hotel={hotel} />
        ))}
      </div>
    </section>
  );
}
