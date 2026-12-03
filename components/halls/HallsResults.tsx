"use client";

import { useMemo, useState } from "react";
import { Banknote, MapPin, Search, SearchX } from "lucide-react";
import { lagosAreas } from "@/data/hotels";
import type { Hall } from "@/types";
import { HallCard } from "@/components/halls/HallCard";

/**
 * Event halls in Lagos — one simple search (name, area, max price per
 * day) and a plain grid. No sidebar, no extra filters.
 */
const PRICE_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "Any price" },
  { value: "300000", label: "Up to ₦300,000" },
  { value: "700000", label: "Up to ₦700,000" },
  { value: "1000000", label: "Up to ₦1,000,000" },
  { value: "1500000", label: "Up to ₦1,500,000" },
  { value: "2000000", label: "Up to ₦2,000,000" },
];

export function HallsResults({ halls }: { halls: Hall[] }) {
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const results = useMemo(() => {
    const q = name.trim().toLowerCase();
    const max = maxPrice ? parseInt(maxPrice, 10) : Number.POSITIVE_INFINITY;
    return halls.filter((h) => {
      if (q && !h.name.toLowerCase().includes(q) && !h.area.toLowerCase().includes(q)) return false;
      if (area && !h.area.toLowerCase().includes(area.toLowerCase())) return false;
      if (h.pricePerDay > max) return false;
      return true;
    });
  }, [halls, name, area, maxPrice]);

  const fieldCls =
    "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
  const labelCls =
    "mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Simple search */}
      <div className="mt-6 rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="hall-search-name" className={labelCls}>
              <Search className="h-3.5 w-3.5 text-royal-600" aria-hidden />
              Hall name
            </label>
            <input
              id="hall-search-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Lekki Grand"
              className={fieldCls}
              autoComplete="off"
            />
          </div>
          <div>
            <label htmlFor="hall-search-area" className={labelCls}>
              <MapPin className="h-3.5 w-3.5 text-royal-600" aria-hidden />
              Area
            </label>
            <select
              id="hall-search-area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className={fieldCls}
            >
              <option value="">All of Lagos</option>
              {lagosAreas
                .filter((a) => a !== "Lagos")
                .map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label htmlFor="hall-search-price" className={labelCls}>
              <Banknote className="h-3.5 w-3.5 text-royal-600" aria-hidden />
              Max price per day
            </label>
            <select
              id="hall-search-price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className={fieldCls}
            >
              {PRICE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm font-medium text-slate-600" aria-live="polite">
        <span className="font-bold text-navy-900">{results.length}</span>{" "}
        {results.length === 1 ? "hall" : "halls"} found
        {area ? ` in ${area}` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-mist-300 bg-white px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-royal-50">
            <SearchX className="h-8 w-8 text-royal-600" aria-hidden />
          </span>
          <h2 className="mt-4 text-xl font-bold text-navy-900">No halls match your search</h2>
          <p className="mt-2 max-w-md text-sm text-slate-500">
            Try a different name, another area, or a higher price.
          </p>
          <button
            type="button"
            onClick={() => {
              setName("");
              setArea("");
              setMaxPrice("");
            }}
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
        Demonstration data — the halls shown are invented examples for the RoomFinder
        frontend demo, not real venues. Prices are illustrative naira amounts per day.
      </p>
    </div>
  );
}
