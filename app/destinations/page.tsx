import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/destinations/DestinationCard";

export const metadata: Metadata = {
  title: "Destinations in Lagos — RoomFinder",
  description:
    "Explore the best Lagos areas to stay in — Lekki, Victoria Island, Ikoyi, Ikeja, Ajah, Surulere, Yaba and Ikorodu.",
};

export default function DestinationsPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="bg-navy-900 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            <MapPin className="h-4 w-4" aria-hidden />
            Destinations
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Where in Lagos will you stay?
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/75">
            From the beaches of Lekki to the calm streets of Ikoyi — pick an
            area and find a stay that fits your trip.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-mist-50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold text-navy-900">
              Can&apos;t decide where to go?
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">
              Read the guides first — city comparisons, budget picks and
              weekend ideas from the RoomFinder travel team.
            </p>
          </div>
          <Link
            href="/travel-guide"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-600"
          >
            Visit the travel guide
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
          Demonstration data: property counts are illustrative examples, not
          real inventory figures.
        </p>
      </div>
    </main>
  );
}
