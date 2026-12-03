import { Suspense } from "react";
import type { Metadata } from "next";
import { BedDouble } from "lucide-react";
import { HotelsResults } from "@/components/hotels/HotelsResults";
import { PropertySearch } from "@/components/hotels/PropertySearch";
import { getProperties } from "@/lib/data";

export const metadata: Metadata = {
  title: "Find Hotels & Apartments in Lagos — RoomFinder",
  description:
    "Search hotels and apartments in Lagos by area, name or budget. Filter by price, stars, rating and amenities.",
};

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function num(value: string | string[] | undefined, fallback: number): number {
  const parsed = parseInt(first(value), 10);
  return Number.isNaN(parsed) ? fallback : parsed;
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
  const destination = first(params.destination);
  const name = first(params.name);
  const maxPriceRaw = num(params.maxPrice, 0);
  const maxPrice = maxPriceRaw > 0 ? Math.min(maxPriceRaw, 250000) : 0;
  const allHotels = await getProperties();
  // The key remounts the results (and the search card below) whenever a
  // search changes the params — client state starts fresh from the URL.
  const key = `${destination}|${first(params.type)}|${name}|${maxPrice}`;
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 -mt-6">
          <PropertySearch
            key={key}
            initialName={name}
            initialDestination={destination}
            initialMaxPrice={maxPrice}
          />
        </div>
      </div>
      <HotelsResults
        key={key}
        hotels={allHotels}
        destination={destination}
        checkIn={first(params.checkIn)}
        checkOut={first(params.checkOut)}
        guests={num(params.guests, 2)}
        rooms={num(params.rooms, 1)}
        initialType={first(params.type)}
        initialQuery={name}
        initialMaxPrice={maxPrice}
      />
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8" aria-busy="true">
      <div className="mt-6 animate-pulse rounded-2xl border border-mist-200 bg-white p-5 shadow-sm">
        <div className="h-6 w-72 max-w-full rounded-full bg-mist-100" />
        <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-mist-100" />
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-sm">
            <div className="h-52 bg-mist-100" />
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
      <div className="bg-navy-900 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
            Hotels &amp; apartments in Lagos
          </h1>
          <p className="mt-1 text-sm text-white/70">
            Search by area, hotel name or budget — then book the stay that
            fits you.
          </p>
        </div>
      </div>
      <Suspense fallback={<ResultsSkeleton />}>
        <HotelsResultsLoader searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
