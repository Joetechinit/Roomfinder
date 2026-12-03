"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

/**
 * The one search for RoomFinder: a single smart field. Visitors type
 * a hotel name, a Lagos area, a budget — or all three at once, e.g.
 * "Lekki 100k". The query travels as one `q` param to /hotels,
 * where lib/smartSearch.ts parses it the same way. No dates, no
 * guest counts, no extra fields.
 */
export function PropertySearch({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/hotels?q=${encodeURIComponent(q)}` : "/hotels");
  };

  return (
    <div className="rounded-3xl border border-mist-200 bg-white p-5 shadow-xl shadow-navy-900/5 sm:p-6">
      <h2 className="text-lg font-extrabold text-navy-900">Search your stays</h2>
      <p className="mt-0.5 text-sm text-slate-500">
        By hotel name, area or budget.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="smart-search" className="sr-only">
          Search hotels by name, area or price
        </label>
        <input
          id="smart-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search hotels, areas or prices…"
          className="w-full flex-1 rounded-full border border-mist-300 bg-white px-5 py-3.5 text-base font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600 focus:ring-2 focus:ring-royal-600/20"
          autoComplete="off"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-3.5 text-base font-bold text-navy-950 shadow-sm transition-colors hover:bg-gold-400"
        >
          <Search className="h-5 w-5" aria-hidden />
          Search
        </button>
      </form>
      <p className="mt-3 text-xs text-slate-400">
        Try “Lekki”, “Ikoyi Palms” or “₦100k” — one search does it all.
      </p>
    </div>
  );
}
