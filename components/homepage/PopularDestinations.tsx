import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { getProperties } from "@/lib/data";

export async function PopularDestinations() {
  // The counts on the cards are verified hotels only — same rule as
  // the destinations index: an area with no verified stay shows 0.
  const verified = await getProperties();
  const verifiedCount = (slug: string) => {
    const area = slug.replace(/-/g, " ");
    return verified.filter((h) => h.area.toLowerCase().includes(area)).length;
  };
  return (
    <section
      className="bg-mist-50 py-20 sm:py-24"
      aria-labelledby="destinations-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
              Where to go
            </p>
            <h2
              id="destinations-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
            >
              Explore Lagos
            </h2>
          </div>
          <Link
            href="/destinations"
            className="flex items-center gap-1.5 rounded-full border border-mist-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
          >
            All Lagos areas
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d) => (
            <DestinationCard
              key={d.slug}
              destination={{ ...d, propertiesCount: verifiedCount(d.slug) }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
