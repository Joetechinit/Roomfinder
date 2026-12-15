"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import type { Hall } from "@/types";
import { hallMatches, parseSmartSearch, smartSearchSummary } from "@/lib/smartSearch";
import { HallCard } from "@/components/halls/HallCard";

/**
 * Event halls in Lagos — one smart search field, live as you type:
 * a hall name, an area, or a max price per day ("Lekki", "Ikoyi
 * Royal", "₦1m"). No dropdowns, no extra controls.
 */
export function HallsResults({ halls }: { halls: Hall[] }) {
  const [query, setQuery] = useState("");

  const parsed = useMemo(() => parseSmartSearch(query), [query]);
  const results = useMemo(
    () => halls.filter((h) => hallMatches(h, parsed)),
    [halls, parsed]
  );
  const summary = smartSearchSummary(parsed);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Single smart search */}
      <div className="mt-6 rounded-3xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-2 sm:flex-row"
        >
          <label htmlFor="hall-smart-search" className="sr-only">
            Search event halls by name, area or price per day
          </label>
          <input
            id="hall-smart-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search halls, areas or prices…"
            className="w-full flex-1 rounded-full border border-mist-300 bg-white px-5 py-3.5 text-base font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600 focus:ring-2 focus:ring-royal-600/20"
            autoComplete="off"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 text-base font-bold text-navy-950 transition-colors hover:bg-gold-400"
          >
            <Search className="h-5 w-5" aria-hidden />
            Search
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-400">
          Try “Victoria Island”, “Landmark” or “₦1m” — one search does it all.
        </p>
      </div>

      <p className="mt-6 text-sm font-medium text-slate-600" aria-live="polite">
        <span className="font-bold text-navy-900">{results.length}</span>{" "}
        {results.length === 1 ? "hall" : "halls"} found
        {summary ? ` ${summary}` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-mist-300 bg-white px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-royal-50">
            <SearchX className="h-8 w-8 text-royal-600" aria-hidden />
          </span>
          <h2 className="mt-4 text-xl font-bold text-navy-900">No halls match your search</h2>
          <p className="mt-2 max-w-md text-sm text-slate-500">
            Try a different name, another area, or a higher price — e.g.
            “Victoria Island”, “Landmark” or “₦1m”.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-6 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((hall) => (
            <HallCard key={hall.id} hall={hall} />
          ))}
        </div>
      )}

      <p className="mt-10 rounded-xl bg-mist-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-500">
        Directory listings — halls become bookable once the owner claims them and
        RoomFinder verifies them in person. Prices are indicative; confirm with the venue.
      </p>
    </div>
  );
}
