"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpDown, ChevronDown, SearchX, ShieldCheck } from "lucide-react";
import type { Hotel } from "@/types";
import { cn } from "@/lib/utils";
import { lagosAreas } from "@/data/hotels";
import {
  hotelMatches,
  parseSmartSearch,
  smartSearchSummary,
} from "@/lib/smartSearch";
import { HotelCard } from "@/components/homepage/HotelCard";
import { DirectoryHotelCard } from "@/components/homepage/DirectoryHotelCard";

export type StayKind = "all" | "hotels" | "apartments";

export type SortOption = "recommended" | "lowest-price" | "highest-price" | "highest-rating" | "most-popular";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "lowest-price", label: "Lowest price" },
  { value: "highest-price", label: "Highest price" },
  { value: "highest-rating", label: "Highest rating" },
  { value: "most-popular", label: "Most popular" },
];

const PAGE_SIZE = 6;

/** Area chips — every Lagos area on the site, plus All. */
const AREA_CHIPS = ["All", ...lagosAreas.filter((a) => a !== "Lagos")];

function applySort(list: Hotel[], sort: SortOption): Hotel[] {
  const sorted = [...list];
  switch (sort) {
    case "lowest-price":
      return sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
    case "highest-price":
      return sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
    case "highest-rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "most-popular":
      return sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);
    case "recommended":
    default:
      // Best balance of guest rating and review volume.
      return sorted.sort((a, b) => b.rating * Math.log10(b.reviewsCount) - a.rating * Math.log10(a.reviewsCount));
  }
}

/**
 * The whole results page: one smart search (above, in the search
 * card), one row of area chips, one sort dropdown, then the stays.
 * No filter drawer, no extra controls — the search does the work.
 * Below the bookable stays, the directory matches are listed
 * separately: real hotels that are not yet bookable, so their owners
 * can find and claim them.
 */
export function HotelsResults({
  hotels,
  directory = [],
  initialQuery = "",
  initialKind = "all",
}: {
  /** Bookable properties — verified only, from the database. */
  hotels: Hotel[];
  /** Directory hotels — unclaimed, not yet bookable. */
  directory?: Hotel[];
  initialQuery?: string;
  /** Which kind of stay this view shows — from the URL, via StaysPage. */
  initialKind?: StayKind;
}) {
  const searchParams = useSearchParams();
  const kind: StayKind = initialKind;
  const [area, setArea] = useState("All");
  const [sort, setSort] = useState<SortOption>("recommended");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [sortOpen, setSortOpen] = useState(false);

  const parsed = useMemo(() => parseSmartSearch(initialQuery), [initialQuery]);
  // A tapped chip beats the area inside the query; "All" leaves the
  // query's own area (if any) in charge.
  const effectiveArea = area === "All" ? parsed.area : area;
  // The tab is the kind in charge: it overrides a kind named in the
  // search text, so "apartments" typed on the Hotels tab cannot empty
  // the list, and vice versa.
  const effectiveSearch = { ...parsed, kind, area: effectiveArea };

  const isApartment = (h: Hotel) => h.type === "Apartment";
  const counts = useMemo(
    () => ({
      all: hotels.length + directory.length,
      hotels:
        hotels.filter((h) => !isApartment(h)).length +
        directory.filter((h) => !isApartment(h)).length,
      apartments:
        hotels.filter(isApartment).length + directory.filter(isApartment).length,
    }),
    [hotels, directory]
  );

  /** Tab links keep the submitted search and switch only the kind. */
  function kindHref(next: StayKind): string {
    const p = new URLSearchParams(searchParams.toString());
    if (next === "all") {
      p.set("kind", "all");
      return `/hotels?${p.toString()}`;
    }
    p.delete("kind");
    const qs = p.toString();
    return next === "apartments"
      ? `/apartments${qs ? `?${qs}` : ""}`
      : `/hotels${qs ? `?${qs}` : ""}`;
  }

  const results = useMemo(() => {
    const filtered = hotels.filter((h) => hotelMatches(h, effectiveSearch));
    return applySort(filtered, sort);
  }, [hotels, effectiveSearch, sort]);

  // Directory matches use the same search — name, area and budget —
  // but they are listed separately and marked not yet bookable.
  const directoryResults = useMemo(() => {
    const filtered = directory.filter((h) => hotelMatches(h, effectiveSearch));
    return applySort(filtered, sort);
  }, [directory, effectiveSearch, sort]);
  const visibleDirectory = directoryResults.slice(0, visibleCount);

  const visible = results.slice(0, visibleCount);
  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Recommended";
  const summary = smartSearchSummary(effectiveSearch);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Hotels / Apartments / All — the way between the two kinds of stay */}
      <div
        className="mt-6 inline-flex w-fit max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-mist-200 bg-white p-1 shadow-sm"
        role="tablist"
        aria-label="Stays by type"
      >
        {(
          [
            { value: "hotels", label: `Hotels (${counts.hotels})` },
            { value: "apartments", label: `Apartments (${counts.apartments})` },
            { value: "all", label: `All (${counts.all})` },
          ] as { value: StayKind; label: string }[]
        ).map(({ value, label }) => (
          <Link
            key={value}
            href={kindHref(value)}
            role="tab"
            aria-selected={kind === value}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition-colors sm:px-5 sm:py-2.5 sm:text-sm",
              kind === value
                ? "bg-navy-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-mist-100 hover:text-navy-900"
            )}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Area chips — the second way in, one tap each */}
      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by Lagos area"
      >
        {AREA_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => {
              setArea(chip);
              setVisibleCount(PAGE_SIZE);
            }}
            aria-pressed={area === chip}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-bold transition-colors",
              area === chip
                ? "bg-navy-900 text-white shadow-sm"
                : "border border-mist-300 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Count + sort — the only toolbar */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <p className="text-sm font-medium text-slate-600" aria-live="polite">
          <span className="font-bold text-navy-900">{results.length}</span>{" "}
          {results.length === 1 ? "property" : "properties"} found
          {summary ? ` ${summary}` : ""}
        </p>
        <div className="relative ml-auto">
          <button
            type="button"
            onClick={() => setSortOpen((v) => !v)}
            aria-expanded={sortOpen}
            className="flex items-center gap-2 rounded-full border border-mist-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600"
          >
            <ArrowUpDown className="h-4 w-4 text-royal-600" aria-hidden />
            {activeSortLabel}
            <ChevronDown
              className={cn("h-4 w-4 text-slate-400 transition-transform", sortOpen && "rotate-180")}
              aria-hidden
            />
          </button>
          {sortOpen && (
            <>
              <button
                type="button"
                aria-label="Close sorting options"
                onClick={() => setSortOpen(false)}
                className="fixed inset-0 z-20 cursor-default"
              />
              <ul className="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-mist-200 bg-white py-1 shadow-xl">
                {SORT_OPTIONS.map((opt) => (
                  <li key={opt.value}>
                    <button
                      type="button"
                      onClick={() => {
                        setSort(opt.value);
                        setSortOpen(false);
                      }}
                      className={cn(
                        "w-full px-4 py-2.5 text-left text-sm font-medium transition-colors hover:bg-royal-50",
                        sort === opt.value ? "font-bold text-royal-600" : "text-slate-700"
                      )}
                    >
                      {opt.label}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      {/* Results grid / empty state */}
      {results.length === 0 ? (
        hotels.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-mist-300 bg-white px-6 py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-100">
              <ShieldCheck className="h-8 w-8 text-gold-600" aria-hidden />
            </span>
            <h2 className="mt-4 text-xl font-bold text-navy-900">No verified stays yet</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              Every hotel on RoomFinder is visited in person and confirmed
              with the owner before guests can book it. The hotels below
              are listed for their owners to claim — check back soon, or
              list your hotel if you own one.
            </p>
            <Link
              href="/auth/list-property"
              className="mt-6 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
            >
              List your hotel
            </Link>
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-mist-300 bg-white px-6 py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-royal-50">
              <SearchX className="h-8 w-8 text-royal-600" aria-hidden />
            </span>
            <h2 className="mt-4 text-xl font-bold text-navy-900">No stays match your search</h2>
            <p className="mt-2 max-w-md text-sm text-slate-500">
              Try a hotel name, another Lagos area, or a higher budget — e.g.
              “Lekki”, “Ikoyi Palms” or “₦100k”.
            </p>
            <Link
              href="/hotels"
              className="mt-6 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
            >
              Show all stays
            </Link>
          </div>
        )
      ) : (
        <>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Showing {visible.length} of {results.length} properties
          </p>
          {visible.length < results.length && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-full border-2 border-navy-900 px-8 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              >
                Load more properties
              </button>
            </div>
          )}
        </>
      )}

      {/* Directory matches — real hotels and apartments, not yet bookable */}
      {directoryResults.length > 0 && (
        <section className="mt-12 border-t border-mist-200 pt-8" aria-label="More stays in Lagos">
          <h2 className="text-xl font-extrabold text-navy-900">
            More stays in Lagos — not yet bookable
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-500">
            Real hotels and apartments we have listed, waiting for their
            owners to claim them. A property goes live for booking only
            after its owner claims it and our team verifies it in person.
            Own one of these? Claim it from the property&apos;s page.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visibleDirectory.map((hotel) => (
              <DirectoryHotelCard key={hotel.slug} hotel={hotel} />
            ))}
          </div>
          {visibleDirectory.length < directoryResults.length && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="rounded-full border-2 border-navy-900 px-8 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              >
                Load more stays
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
