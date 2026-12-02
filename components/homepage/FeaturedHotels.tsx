import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedHotels } from "@/data/hotels";
import { HotelCard } from "./HotelCard";

export function FeaturedHotels() {
  const hotels = getFeaturedHotels(6);

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="featured-hotels-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
              Hand-picked for you
            </p>
            <h2
              id="featured-hotels-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
            >
              Featured hotels
            </h2>
            <p className="mt-2 max-w-xl text-slate-600">
              Top-rated stays across Nigeria, chosen for comfort, location and
              value.
            </p>
          </div>
          <Link
            href="/hotels"
            className="flex items-center gap-1.5 rounded-full border border-mist-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
          >
            View all hotels
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Demonstration data — the hotels and prices shown are examples, not
          real inventory.
        </p>
      </div>
    </section>
  );
}
