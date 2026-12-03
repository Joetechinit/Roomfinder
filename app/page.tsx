import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/homepage/Hero";
import { PropertySearch } from "@/components/hotels/PropertySearch";
import { PopularDestinations } from "@/components/homepage/PopularDestinations";
import { FeaturedHotels } from "@/components/homepage/FeaturedHotels";
import { PromoBanner } from "@/components/homepage/PromoBanner";
import { Newsletter } from "@/components/homepage/Newsletter";
import { getProperties } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

export default async function Home() {
  const properties = await getProperties();
  return (
    <>
      <Hero />
      {/* The one search — name, area, budget — right under the hero so it
          cannot be missed, with no dates or guest counts on first visit. */}
      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <PropertySearch />
      </div>
      <FeaturedHotels hotels={properties} />
      <PopularDestinations />
      {/* One line to event halls — no extra section, just a way in. */}
      <section className="mx-auto max-w-7xl px-4 pb-2 sm:px-6 lg:px-8" aria-label="Event halls">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy-900 p-6 text-white sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-xl font-extrabold">Planning an event?</h2>
            <p className="mt-1 text-sm text-white/75">
              Event halls in Lagos for weddings, conferences and parties — from
              150 to 800 guests.
            </p>
          </div>
          <Link
            href="/event-halls"
            className="flex shrink-0 items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
          >
            Browse event halls
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
      <PromoBanner />
      <Newsletter />
    </>
  );
}
