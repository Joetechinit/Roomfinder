import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Car, MapPin, Plane, Star } from "lucide-react";
import {
  countByDestination,
  destinationSlugForArea,
  destinations,
  getDestinationBySlug,
} from "@/data/destinations";
import { getDirectoryProperties } from "@/lib/data";
import { HotelCard } from "@/components/homepage/HotelCard";
import { DestinationCard } from "@/components/destinations/DestinationCard";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return { title: "Destination not found — RoomFinder" };
  }
  return {
    title: `Hotels in ${destination.name} — RoomFinder`,
    description: `${destination.tagline}. ${destination.intro}`,
  };
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  // Listed directory properties applied to this location — never
  // padded with stays from other areas. Verified stays sort first;
  // unclaimed listings show as directory listings, not yet bookable.
  const listed = await getDirectoryProperties();
  const counts = countByDestination(listed);
  const inArea = listed.filter(
    (h) => destinationSlugForArea(h.area) === destination.slug
  );
  const featuredHotels = [...inArea]
    .sort((a, b) => {
      const av = a.verificationStatus === "verified" ? 0 : 1;
      const bv = b.verificationStatus === "verified" ? 0 : 1;
      return av - bv || a.name.localeCompare(b.name);
    })
    .slice(0, 8);
  const related = destinations
    .filter((d) => d.slug !== destination.slug)
    .slice(0, 4)
    .map((d) => ({ ...d, propertiesCount: counts.get(d.slug) ?? 0 }));

  const travelInfo = [
    {
      icon: CalendarDays,
      title: "Best time to visit",
      body: destination.bestTime,
    },
    {
      icon: Plane,
      title: "Getting there",
      body: destination.gettingThere,
    },
    {
      icon: Car,
      title: "Getting around",
      body: destination.gettingAround,
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-navy-900">
        <div className="relative h-[22rem] sm:h-[26rem]">
          <Image
            src={destination.image}
            alt={`${destination.name}, Nigeria`}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
        </div>
        <div className="relative mx-auto -mt-28 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            <MapPin className="h-4 w-4" aria-hidden />
            Destination · Nigeria
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Hotels in {destination.name}
          </h1>
          <p className="mt-2 max-w-2xl text-lg text-white/85">{destination.tagline}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur">
            {inArea.length > 0
              ? `${inArea.length} listed ${inArea.length === 1 ? "property" : "properties"}`
              : "No listed properties yet"}
          </p>
        </div>
      </div>

      {/* Introduction + neighbourhoods */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              About {destination.name}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">{destination.intro}</p>
            <Link
              href={`/hotels?q=${encodeURIComponent(destination.name)}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
            >
              See hotels in {destination.name}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="rounded-3xl border border-mist-200 bg-mist-50 p-6 sm:p-7">
            <h3 className="text-lg font-bold text-navy-900">Popular neighbourhoods</h3>
            <ul className="mt-4 space-y-4">
              {destination.neighbourhoods.map((n) => (
                <li key={n.name} className="flex gap-3">
                  <Star className="mt-1 h-4 w-4 shrink-0 fill-gold-500 text-gold-500" aria-hidden />
                  <div>
                    <p className="font-bold text-navy-900">{n.name}</p>
                    <p className="text-sm leading-relaxed text-slate-600">{n.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Featured hotels */}
      <section className="bg-mist-50 py-14" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="featured-heading" className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Featured stays in {destination.name}
              </h2>
              <p className="mt-1 text-slate-600">
                {featuredHotels.length > 0
                  ? "Hotels and apartments listed in this area. Verified stays are bookable; directory listings become bookable once the owner claims them and RoomFinder verifies them in person."
                  : "No properties listed here yet — check back soon, or list your hotel if you own one here."}
              </p>
            </div>
            <Link
              href={`/hotels?q=${encodeURIComponent(destination.name)}`}
              className="flex items-center gap-1.5 rounded-full border border-mist-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
            >
              All hotels in {destination.name}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          {featuredHotels.length === 0 ? (
            <div className="mt-7 flex flex-col items-center rounded-3xl border border-dashed border-mist-300 bg-white px-6 py-14 text-center">
              <p className="max-w-md text-sm leading-relaxed text-slate-500">
                No listed properties in {destination.name} yet. Check back soon,
                or list your hotel if you own one here.
              </p>
              <Link
                href="/auth/list-property"
                className="mt-5 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
              >
                List your hotel
              </Link>
            </div>
          ) : (
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredHotels.map((h) => (
                <HotelCard key={h.id} hotel={h} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Travel information */}
      <section className="py-14" aria-labelledby="travel-info-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="travel-info-heading" className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Good to know before you go
          </h2>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {travelInfo.map((info) => (
              <article
                key={info.title}
                className="rounded-2xl border border-mist-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-royal-50">
                  <info.icon className="h-6 w-6 text-royal-600" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy-900">{info.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{info.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related destinations */}
      <section className="bg-mist-50 py-14" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            More places to explore
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
