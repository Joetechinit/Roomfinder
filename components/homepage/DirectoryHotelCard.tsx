"use client";

import Image from "next/image";
import Link from "next/link";
import { Building2, MapPin, Star } from "lucide-react";
import type { Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";

/**
 * One directory hotel card. An unclaimed hotel is listed so its
 * owner can find and claim it — it is clearly NOT bookable yet, and
 * no guest rating is shown (there are no RoomFinder reviews for it).
 * The "Claim this hotel" button goes to the claim flow, which asks
 * the owner to sign in first.
 */
export function DirectoryHotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10">
      {/* Image — the hotel's own official photo, or the clean
          placeholder when no official photo could be sourced. */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={hotel.image}
          alt={hotel.imageMissing ? `${hotel.name} — photo coming soon` : hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-white backdrop-blur">
          {hotel.type}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-gold-500 px-2.5 py-1 text-xs font-bold text-navy-950 shadow-sm">
          Not yet bookable
        </span>
        {hotel.starsConfirmed !== false && hotel.stars > 0 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-navy-900 shadow-sm">
            {Array.from({ length: hotel.stars }).map((_, i) => (
              <Star key={i} className="mr-0.5 inline h-3 w-3 fill-gold-500 text-gold-500" aria-hidden />
            ))}
            <span className="sr-only">{hotel.stars} star hotel</span>
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-navy-900">
          <Link href={`/hotels/${hotel.slug}`} className="transition-colors hover:text-royal-600">
            {hotel.name}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
          {hotel.area}, {hotel.city}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {hotel.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {hotel.facilities.slice(0, 3).map((f) => (
            <span
              key={f}
              className="rounded-full bg-mist-100 px-2.5 py-1 text-[0.7rem] font-semibold text-slate-600"
            >
              {f}
            </span>
          ))}
          {hotel.facilities.length > 3 && (
            <span className="rounded-full bg-mist-100 px-2.5 py-1 text-[0.7rem] font-semibold text-slate-600">
              +{hotel.facilities.length - 3} more
            </span>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between gap-3 border-t border-mist-100 pt-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-slate-400">
              From
            </p>
            <p className="text-xl font-extrabold text-navy-900">
              {formatNaira(hotel.pricePerNight)}
              <span className="text-sm font-medium text-slate-500"> / night</span>
            </p>
            <p className="text-[0.7rem] font-medium text-slate-400">Indicative price</p>
          </div>
          <Link
            href={`/partner/claim?hotel=${hotel.slug}`}
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
          >
            <Building2 className="h-4 w-4" aria-hidden />
            Claim this hotel
          </Link>
        </div>
      </div>
    </article>
  );
}
