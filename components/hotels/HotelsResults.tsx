"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  BedDouble,
  CalendarDays,
  ChevronDown,
  MapPin,
  Search,
  SearchX,
  SlidersHorizontal,
  UsersRound,
  X,
} from "lucide-react";
import { hotels } from "@/data/hotels";
import type { AccommodationType, Hotel } from "@/types";
import { formatDateShort, formatNaira, nightsBetween } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { HotelCard } from "@/components/homepage/HotelCard";
import { SearchBar } from "@/components/homepage/SearchBar";
import {
  countActiveFilters,
  DEFAULT_FILTERS,
  FilterSidebar,
  TYPE_OPTIONS,
  type FilterState,
} from "@/components/hotels/FilterSidebar";

export type SortOption = "recommended" | "lowest-price" | "highest-price" | "highest-rating" | "most-popular";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "lowest-price", label: "Lowest price" },
  { value: "highest-price", label: "Highest price" },
  { value: "highest-rating", label: "Highest rating" },
  { value: "most-popular", label: "Most popular" },
];

const PAGE_SIZE = 6;

/** Hotels in the wider Lagos area, so a "Lagos" search finds Lekki, VI and Ikeja too. */
const LAGOS_AREA = ["Lagos", "Lekki", "Victoria Island", "Ikeja"];

function matchesDestination(hotel: Hotel, destination: string): boolean {
  const q = destination.trim().toLowerCase();
  if (!q) return true;
  if (hotel.city.toLowerCase().includes(q) || hotel.area.toLowerCase().includes(q)) return true;
  if (q === "lagos") return LAGOS_AREA.includes(hotel.city);
  return false;
}

/** Hotel-only types — apartments are their own stream. */
const HOTEL_TYPES: AccommodationType[] = ["Luxury", "Budget", "Resort", "Boutique"];

type StayKind = "all" | "hotels" | "apartments";

function kindOfTypes(types: AccommodationType[]): StayKind {
  if (types.length === 1 && types[0] === "Apartment") return "apartments";
  if (
    types.length === HOTEL_TYPES.length &&
    HOTEL_TYPES.every((t) => types.includes(t))
  ) {
    return "hotels";
  }
  return "all";
}

function applyFilters(list: Hotel[], f: FilterState, destination: string, query: string): Hotel[] {
  const q = query.trim().toLowerCase();
  return list.filter((h) => {
    if (!matchesDestination(h, destination)) return false;
    if (
      q &&
      !h.name.toLowerCase().includes(q) &&
      !h.area.toLowerCase().includes(q)
    ) {
      return false;
    }
    if (h.pricePerNight < f.minPrice || h.pricePerNight > f.maxPrice) return false;
    if (f.stars.length > 0 && !f.stars.includes(h.stars)) return false;
    if (f.minRating !== null && h.rating < f.minRating) return false;
    if (f.types.length > 0 && !f.types.includes(h.type)) return false;
    if (!f.amenities.every((a) => h.facilities.includes(a))) return false;
    return true;
  });
}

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

export function HotelsResults({
  destination,
  checkIn,
  checkOut,
  guests,
  rooms,
  initialType,
  initialQuery = "",
  initialMaxPrice = 0,
}: {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  initialType?: string;
  initialQuery?: string;
  initialMaxPrice?: number;
}) {
  const initialFilters = useMemo<FilterState>(() => {
    const t = (initialType ?? "") as AccommodationType;
    const base =
      TYPE_OPTIONS.includes(t)
        ? { ...DEFAULT_FILTERS, types: [t] }
        : DEFAULT_FILTERS;
    // A max price from the search bar caps the sidebar price filter.
    return initialMaxPrice > 0
      ? { ...base, maxPrice: Math.min(initialMaxPrice, base.maxPrice) }
      : base;
  }, [initialType, initialMaxPrice]);
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [sort, setSort] = useState<SortOption>("recommended");
  const [query, setQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editSearchOpen, setEditSearchOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const nights = nightsBetween(checkIn, checkOut);
  const activeFilterCount = countActiveFilters(filters);
  const stayKind = kindOfTypes(filters.types);

  const setStayKind = (kind: StayKind) => {
    setFilters({
      ...filters,
      types:
        kind === "apartments"
          ? ["Apartment"]
          : kind === "hotels"
            ? [...HOTEL_TYPES]
            : [],
    });
    setVisibleCount(PAGE_SIZE);
  };

  const results = useMemo(() => {
    const filtered = applyFilters(hotels, filters, destination, query);
    return applySort(filtered, sort);
  }, [filters, sort, destination, query]);

  const visible = results.slice(0, visibleCount);
  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === sort)?.label ?? "Recommended";

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setQuery("");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Search summary */}
      <div className="mt-6 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <MapPin className="h-5 w-5 text-royal-600" aria-hidden />
            {destination || "Lagos"}, Nigeria
          </span>
          <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <CalendarDays className="h-5 w-5 text-royal-600" aria-hidden />
            {checkIn && checkOut
              ? `${formatDateShort(checkIn)} → ${formatDateShort(checkOut)}${nights > 0 ? ` · ${nights} night${nights > 1 ? "s" : ""}` : ""}`
              : "Dates not chosen yet"}
          </span>
          <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <UsersRound className="h-5 w-5 text-royal-600" aria-hidden />
            {guests} guest{guests > 1 ? "s" : ""} · {rooms} room{rooms > 1 ? "s" : ""}
          </span>
          <button
            type="button"
            onClick={() => setEditSearchOpen((v) => !v)}
            aria-expanded={editSearchOpen}
            className="ml-auto flex items-center gap-1.5 rounded-full border border-royal-600 px-4 py-2 text-sm font-semibold text-royal-600 transition-colors hover:bg-royal-50"
          >
            <BedDouble className="h-4 w-4" aria-hidden />
            {editSearchOpen ? "Close search" : "Edit search"}
            <ChevronDown className={cn("h-4 w-4 transition-transform", editSearchOpen && "rotate-180")} aria-hidden />
          </button>
        </div>
        {editSearchOpen && (
          <div className="mt-4 rounded-2xl bg-navy-900 p-4 sm:p-5">
            <SearchBar variant="plain" />
          </div>
        )}
      </div>

      <div className="mt-6 flex items-start gap-8">
        {/* Sidebar (desktop) */}
        <aside className="sticky top-24 hidden w-72 shrink-0 rounded-2xl border border-mist-200 bg-white p-5 shadow-sm lg:block">
          <FilterSidebar filters={filters} onChange={(f) => { setFilters(f); setVisibleCount(PAGE_SIZE); }} onClear={clearFilters} />
        </aside>

        {/* Results */}
        <div className="min-w-0 flex-1">
          {/* Search by name + Hotels / Apartments toggle */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search by hotel or apartment name</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search by hotel or apartment name — try “Lekki Crest”"
                className="w-full rounded-full border border-mist-300 bg-white py-3 pl-11 pr-10 text-sm font-medium text-navy-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-royal-600"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear name search"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-mist-100 text-slate-500 hover:bg-mist-200"
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              )}
            </label>
            <div
              className="inline-flex shrink-0 rounded-full border border-mist-300 bg-white p-1 shadow-sm"
              role="tablist"
              aria-label="Stay type"
            >
              {(
                [
                  { value: "all", label: "All stays" },
                  { value: "hotels", label: "Hotels" },
                  { value: "apartments", label: "Apartments" },
                ] as { value: StayKind; label: string }[]
              ).map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={stayKind === value}
                  onClick={() => setStayKind(value)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-bold transition-colors",
                    stayKind === value
                      ? "bg-navy-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-navy-900"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Toolbar */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium text-slate-600" aria-live="polite">
              <span className="font-bold text-navy-900">{results.length}</span>{" "}
              {results.length === 1 ? "property" : "properties"} found
              {destination ? ` in ${destination}` : ""}
            </p>
            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-2 rounded-full border border-mist-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600 lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-royal-600 text-[0.7rem] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortOpen((v) => !v)}
                  aria-expanded={sortOpen}
                  className="flex items-center gap-2 rounded-full border border-mist-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600"
                >
                  <ArrowUpDown className="h-4 w-4 text-royal-600" aria-hidden />
                  {activeSortLabel}
                  <ChevronDown className={cn("h-4 w-4 text-slate-400 transition-transform", sortOpen && "rotate-180")} aria-hidden />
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
          </div>

          {/* Active filter chips */}
          {activeFilterCount > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Active filters:</span>
              {filters.minPrice > 0 || filters.maxPrice < 250000 ? (
                <button
                  type="button"
                  onClick={() => setFilters({ ...filters, minPrice: 0, maxPrice: 250000 })}
                  className="flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600 hover:bg-royal-100"
                >
                  {formatNaira(filters.minPrice)} – {formatNaira(filters.maxPrice)}
                  <X className="h-3 w-3" aria-hidden />
                </button>
              ) : null}
              {filters.stars.map((s) => (
                <button
                  key={`star-${s}`}
                  type="button"
                  onClick={() => setFilters({ ...filters, stars: filters.stars.filter((v) => v !== s) })}
                  className="flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600 hover:bg-royal-100"
                >
                  {s} stars <X className="h-3 w-3" aria-hidden />
                </button>
              ))}
              {filters.minRating !== null && (
                <button
                  type="button"
                  onClick={() => setFilters({ ...filters, minRating: null })}
                  className="flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600 hover:bg-royal-100"
                >
                  {filters.minRating}+ rating <X className="h-3 w-3" aria-hidden />
                </button>
              )}
              {filters.types.map((t) => (
                <button
                  key={`type-${t}`}
                  type="button"
                  onClick={() => setFilters({ ...filters, types: filters.types.filter((v) => v !== t) })}
                  className="flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600 hover:bg-royal-100"
                >
                  {t} <X className="h-3 w-3" aria-hidden />
                </button>
              ))}
              {filters.amenities.map((a) => (
                <button
                  key={`amen-${a}`}
                  type="button"
                  onClick={() => setFilters({ ...filters, amenities: filters.amenities.filter((v) => v !== a) })}
                  className="flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600 hover:bg-royal-100"
                >
                  {a} <X className="h-3 w-3" aria-hidden />
                </button>
              ))}
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full px-3 py-1 text-xs font-bold text-red-600 underline-offset-2 hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Results grid / empty state */}
          {results.length === 0 ? (
            <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-mist-300 bg-white px-6 py-16 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-royal-50">
                <SearchX className="h-8 w-8 text-royal-600" aria-hidden />
              </span>
              <h2 className="mt-4 text-xl font-bold text-navy-900">No properties match your search</h2>
              <p className="mt-2 max-w-md text-sm text-slate-500">
                Try a different hotel or apartment name, widening your price
                range, or removing a star, type or amenity filter.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
              >
                Clear all filters
              </button>
            </div>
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

          <p className="mt-10 rounded-xl bg-mist-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-500">
            Demonstration data — the properties shown are invented examples for the RoomFinder
            frontend demo, not real hotel inventory. Prices are illustrative naira amounts.
          </p>
        </div>
      </div>

      {/* Filter drawer (mobile) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-navy-950/60"
          />
          <div className="absolute inset-y-0 left-0 flex w-[85vw] max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-mist-100 px-5 py-4">
              <h2 className="text-base font-bold text-navy-900">Filters</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-mist-100 text-navy-900 transition-colors hover:bg-mist-200"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="nice-scroll flex-1 overflow-y-auto px-5">
              <FilterSidebar filters={filters} onChange={(f) => { setFilters(f); setVisibleCount(PAGE_SIZE); }} onClear={clearFilters} />
            </div>
            <div className="border-t border-mist-100 p-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-full rounded-full bg-royal-600 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
              >
                Show {results.length} {results.length === 1 ? "property" : "properties"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
