import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, UsersRound } from "lucide-react";
import type { Hall } from "@/types";
import { formatNaira } from "@/lib/utils";

export function HallCard({ hall }: { hall: Hall }) {
  return (
    <Link
      href={`/event-halls/${hall.slug}`}
      className="group overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden bg-mist-100">
        <Image
          src={hall.image}
          alt={hall.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          Event hall
        </span>
        {hall.verificationStatus !== "verified" && (
          <span className="absolute right-3 top-3 rounded-full bg-gold-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-navy-950 shadow-sm">
            Not yet bookable
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-snug text-navy-900 group-hover:text-royal-600">
            {hall.name}
          </h3>
          {hall.rating > 0 && (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-royal-50 px-2.5 py-1 text-sm font-bold text-royal-600">
              <Star className="h-3.5 w-3.5 fill-royal-600" aria-hidden />
              {hall.rating.toFixed(1)}
            </span>
          )}
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
          {hall.area}, {hall.city}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-600">
          <UsersRound className="h-4 w-4 text-royal-600" aria-hidden />
          Up to {hall.capacity.toLocaleString()} guests
          {hall.reviewsCount > 0 ? ` · ${hall.reviewsCount} reviews` : ""}
        </p>
        <div className="mt-4 flex items-end justify-between border-t border-mist-100 pt-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              From
            </p>
            {hall.pricePerDay > 0 ? (
              <p className="text-xl font-extrabold text-navy-900">
                {formatNaira(hall.pricePerDay)}
                <span className="text-sm font-medium text-slate-500"> / day</span>
              </p>
            ) : (
              <p className="text-xl font-extrabold text-navy-900">Price on request</p>
            )}
          </div>
          <span className="rounded-full bg-royal-600 px-4 py-2 text-sm font-bold text-white transition-colors group-hover:bg-royal-700">
            View hall
          </span>
        </div>
      </div>
    </Link>
  );
}
