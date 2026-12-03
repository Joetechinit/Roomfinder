import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/types";

/**
 * Shared destination card — used by the homepage popular destinations
 * and the destinations index page.
 */
export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative block h-64 overflow-hidden rounded-3xl shadow-sm transition-shadow hover:shadow-xl"
    >
      <Image
        src={destination.image}
        alt={`${destination.name}, Nigeria`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="text-xl font-bold text-white">{destination.name}</h3>
        <p className="mt-0.5 text-sm text-white/80">{destination.tagline}</p>
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          {destination.propertiesCount.toLocaleString()} propert
          {destination.propertiesCount === 1 ? "y" : "ies"}
          <span className="font-normal text-white/70">· demo data</span>
        </p>
      </div>
    </Link>
  );
}
