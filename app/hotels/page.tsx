import { Suspense } from "react";
import type { Metadata } from "next";
import { BedDouble } from "lucide-react";
import { HotelsResults } from "@/components/hotels/HotelsResults";
import { PropertySearch } from "@/components/hotels/PropertySearch";
import { getDirectoryProperties, getProperties } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hotels in Lagos — RoomFinder",
  description:
    "Find a hotel or apartment in Lagos with one search — type a name, an area like Lekki or Ikoyi, or a budget like ₦100k.",
};

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function num(value: string | string[] | undefined, fallback: number): number {
  const parsed = parseInt(first(value), 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

/**
 * The smart search takes one `q` param. Older links still use the
 * three-field params (name / destination / maxPrice) or a stay type —
 * fold them into one query string so every old link keeps working
 * through the same parser.
 */
function legacyQuery(params: Record<string, string | string[] | undefined>): string {
  const parts: string[] = [];
  const name = first(params.name);
  if (name) parts.push(name);
  const destination = first(params.destination);
  if (destination) parts.push(destination);
  const maxPrice = num(params.maxPrice, 0);
  if (maxPrice > 0) {
    parts.push(
      maxPrice >= 1000 ? `₦${Math.round(maxPrice / 1000)}k` : `₦${maxPrice}`
    );
  }
  if (first(params.type) === "Apartment") parts.push("apartments");
  return parts.join(" ");
}

/**
 * Reads the search query and renders the results. It lives inside a
 * Suspense boundary: with cacheComponents enabled, awaiting searchParams
 * during prerendering is a build error unless it streams behind Suspense.
 */
async function HotelsResultsLoader({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = first(params.q) || legacyQuery(params);
  const [allHotels, directoryHotels] = await Promise.all([
    getProperties(),
    getDirectoryProperties(),
  ]);
  // The key remounts the results (and the search card below) whenever a
  // search changes the query — client state starts fresh from the URL.
  const key = query;
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 -mt-6">
          <PropertySearch key={key} initialQuery={query} />
        </div>
      </div>
      <HotelsResults
        key={key}
        hotels={allHotels}
        directory={directoryHotels}
        initialQuery={query}
      />
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" aria-busy="true">
      <div className="mt-6 animate-pulse rounded-3xl border border-mist-200 bg-white p-5 shadow-sm">
        <div className="h-6 w-72 max-w-full rounded-full bg-mist-100" />
        <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-mist-100" />
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="animate-pulse overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-sm">
            <div className="h-56 bg-mist-100" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-3/4 rounded-full bg-mist-100" />
              <div className="h-4 w-1/2 rounded-full bg-mist-100" />
              <div className="h-4 w-2/3 rounded-full bg-mist-100" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-slate-500">
        <BedDouble className="h-5 w-5 animate-bounce text-royal-600" aria-hidden />
        Finding your perfect stay…
      </p>
    </div>
  );
}

export default function HotelsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="bg-navy-900 pb-12 pt-10 sm:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Hotels &amp; apartments in Lagos
          </h1>
          <span className="mt-4 block h-1 w-12 rounded-full bg-gold-500" aria-hidden />
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            One search finds it — a name, an area or a budget.
          </p>
        </div>
      </div>
      <Suspense fallback={<ResultsSkeleton />}>
        <HotelsResultsLoader searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
