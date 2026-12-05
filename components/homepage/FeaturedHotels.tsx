"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Hotel } from "@/types";
import { HotelCard } from "./HotelCard";
import { cn } from "@/lib/utils";

type StayTab = "hotels" | "apartments";

export function FeaturedHotels({ hotels }: { hotels: Hotel[] }) {
  const [tab, setTab] = useState<StayTab>("hotels");

  const shown = useMemo(() => {
    const list =
      tab === "apartments"
        ? hotels.filter((h) => h.type === "Apartment")
        : hotels.filter((h) => h.type !== "Apartment");
    return [...list].sort((a, b) => b.rating - a.rating).slice(0, 6);
  }, [hotels, tab]);

  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="featured-hotels-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
              Hand-picked for you
            </p>
            <h2
              id="featured-hotels-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
            >
              Featured stays in Lagos
            </h2>
          </div>
          {hotels.length > 0 && (
            <Link
              href="/hotels?kind=all"
              className="flex items-center gap-1.5 rounded-full border border-mist-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
            >
              View all stays
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>

        {hotels.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-mist-300 bg-mist-50 px-6 py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-100">
              <ShieldCheck className="h-8 w-8 text-gold-600" aria-hidden />
            </span>
            <h3 className="mt-4 text-xl font-bold text-navy-900">No verified stays yet</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              Every hotel on RoomFinder is visited in person and confirmed
              with the owner — no hotel is listed until then. Check back
              soon, or list your hotel if you own one.
            </p>
            <Link
              href="/auth/list-property"
              className="mt-6 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
            >
              List your hotel
            </Link>
          </div>
        ) : (
          <>
            {/* Hotels / Apartments tabs — the stays come first, the
                search form lives on the search page */}
            <div
              className="mt-8 inline-flex rounded-full border border-mist-200 bg-mist-50 p-1"
              role="tablist"
              aria-label="Featured stays by type"
            >
              {(
                [
                  { value: "hotels", label: "Hotels" },
                  { value: "apartments", label: "Apartments" },
                ] as { value: StayTab; label: string }[]
              ).map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={tab === value}
                  onClick={() => setTab(value)}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-sm font-bold transition-colors",
                    tab === value
                      ? "bg-navy-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-navy-900"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
