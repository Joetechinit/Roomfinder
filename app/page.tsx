import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Hero } from "@/components/homepage/Hero";
import { PopularDestinations } from "@/components/homepage/PopularDestinations";
import { FeaturedHotels } from "@/components/homepage/FeaturedHotels";
import { DirectoryHotels } from "@/components/homepage/DirectoryHotels";
import { Newsletter } from "@/components/homepage/Newsletter";
import { getDirectoryProperties, getProperties } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

export default async function Home() {
  const [properties, directory] = await Promise.all([
    getProperties(),
    getDirectoryProperties(),
  ]);
  return (
    <>
      <Hero />
      {/* Searching happens on /hotels — the hero carries one prominent
          button there instead of the form. Same gold styling as the
          old Search button. */}
      <div className="relative z-10 mx-auto -mt-10 flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
        <Link
          href="/hotels"
          className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-10 py-3.5 text-base font-bold text-navy-950 shadow-lg shadow-navy-900/10 transition-colors hover:bg-gold-400"
        >
          <Search className="h-5 w-5" aria-hidden />
          Search your stays
        </Link>
      </div>
      <FeaturedHotels hotels={properties} />
      {/* The directory — every real Lagos hotel, claimed or not. The
          bookable stays are above; these are listed so their owners
          can claim them. */}
      <DirectoryHotels hotels={directory} />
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
      {/* Own a hotel? — the way in for hotel owners. */}
      <section className="mx-auto max-w-7xl px-4 pb-2 sm:px-6 lg:px-8" aria-label="List your property">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold-500/40 bg-gold-50 p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-xl font-extrabold text-navy-900">Own a hotel in Lagos?</h2>
            <p className="mt-1 text-sm text-slate-600">
              List your property on RoomFinder — our team visits and verifies
              every hotel in person before guests can book it.
            </p>
          </div>
          <Link
            href="/auth/list-property"
            className="flex shrink-0 items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-600"
          >
            List your property
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
