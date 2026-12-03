"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import type { Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";
import { VerifiedBadge } from "@/components/claims/VerifiedBadge";

function ratingLabel(rating: number): string {
  if (rating >= 9) return "Excellent";
  if (rating >= 8) return "Very good";
  if (rating >= 7) return "Good";
  return "Pleasant";
}

export function HotelCard({ hotel }: { hotel: Hotel }) {
  // The badge shows only on a truly verified property — a status of
  // "verified" means the RoomFinder team visited it in person and
  // confirmed it with the owner. Demo data carries no status, so it
  // never shows the badge.
  const verified = hotel.verificationStatus === "verified";

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-white backdrop-blur">
          {hotel.type}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-navy-900 shadow-sm">
          {Array.from({ length: hotel.stars }).map((_, i) => (
            <Star key={i} className="mr-0.5 inline h-3 w-3 fill-gold-500 text-gold-500" aria-hidden />
          ))}
          <span className="sr-only">{hotel.stars} star {hotel.type === "Apartment" ? "apartment" : "hotel"}</span>
        </span>
        {verified && (
          <span className="absolute bottom-3 right-3">
            <VerifiedBadge className="shadow-sm" />
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-snug text-navy-900">
            <Link href={`/hotels/${hotel.slug}`} className="transition-colors hover:text-royal-600">
              {hotel.name}
            </Link>
          </h3>
          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-royal-600 px-2 py-1 text-sm font-bold text-white">
            {hotel.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
          {hotel.area}, {hotel.city}
        </p>
        <p className="mt-1 text-xs font-medium text-slate-500">
          {ratingLabel(hotel.rating)} · {hotel.reviewsCount.toLocaleString()} guest reviews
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
          </div>
          <Link
            href={`/hotels/${hotel.slug}`}
            className="rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
