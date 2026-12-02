"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Banknote, MapPin, Search } from "lucide-react";
import { lagosAreas } from "@/data/hotels";

/**
 * The one search for RoomFinder: hotel/apartment name, Lagos area and
 * max price per night. No dates, no guest counts — visitors see the stays
 * first and search when they are ready. Submitting goes to /hotels with
 * the three values as query params, which the results page applies.
 */
const PRICE_OPTIONS: { value: string; label: string }[] = [
  { value: "", label: "Any price" },
  { value: "50000", label: "Up to ₦50,000" },
  { value: "100000", label: "Up to ₦100,000" },
  { value: "150000", label: "Up to ₦150,000" },
  { value: "200000", label: "Up to ₦200,000" },
  { value: "250000", label: "Up to ₦250,000" },
];

export function PropertySearch({
  initialName = "",
  initialDestination = "",
  initialMaxPrice = 0,
}: {
  initialName?: string;
  initialDestination?: string;
  initialMaxPrice?: number;
}) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [destination, setDestination] = useState(initialDestination);
  const [maxPrice, setMaxPrice] = useState(
    initialMaxPrice > 0 ? String(initialMaxPrice) : ""
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (destination) params.set("destination", destination);
    if (maxPrice) params.set("maxPrice", maxPrice);
    const qs = params.toString();
    router.push(qs ? `/hotels?${qs}` : "/hotels");
  };

  const fieldCls =
    "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
  const labelCls =
    "mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500";

  return (
    <div className="rounded-2xl border border-mist-200 bg-white p-5 shadow-lg sm:p-6">
      <h2 className="text-lg font-extrabold text-navy-900">Search stays in Lagos</h2>
      <p className="mt-0.5 text-sm text-slate-500">
        By hotel name, area or budget — no dates needed.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor="property-search-name" className={labelCls}>
            <Search className="h-3.5 w-3.5 text-royal-600" aria-hidden />
            Hotel or apartment name
          </label>
          <input
            id="property-search-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Lekki Crest"
            className={fieldCls}
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor="property-search-location" className={labelCls}>
            <MapPin className="h-3.5 w-3.5 text-royal-600" aria-hidden />
            Location
          </label>
          <select
            id="property-search-location"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className={fieldCls}
          >
            <option value="">All of Lagos</option>
            {lagosAreas
              .filter((area) => area !== "Lagos")
              .map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
          </select>
        </div>
        <div>
          <label htmlFor="property-search-price" className={labelCls}>
            <Banknote className="h-3.5 w-3.5 text-royal-600" aria-hidden />
            Max price per night
          </label>
          <select
            id="property-search-price"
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
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-royal-600 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-700"
        >
          <Search className="h-4 w-4" aria-hidden />
          Search stays
        </button>
      </form>
    </div>
  );
}
