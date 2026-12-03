import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { getProperties } from "@/lib/data";

export const metadata: Metadata = {
  title: "Destinations in Lagos — RoomFinder",
  description:
    "Explore the best Lagos areas to stay in — Lekki, Victoria Island, Ikoyi, Ikeja, Ajah, Surulere, Yaba and Ikorodu.",
};

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

export default async function DestinationsPage() {
  // The counts on the cards are verified hotels only — an area with
  // no verified stay shows 0, and its page shows the empty state.
  const verified = await getProperties();
  const verifiedCount = (slug: string) => {
    const area = slug.replace(/-/g, " ");
    return verified.filter((h) => h.area.toLowerCase().includes(area)).length;
  };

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
            <DestinationCard
              key={d.slug}
              destination={{ ...d, propertiesCount: verifiedCount(d.slug) }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
