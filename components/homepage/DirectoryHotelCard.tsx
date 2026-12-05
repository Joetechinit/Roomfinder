"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Hotel } from "@/types";

/**
 * One directory hotel card — the same Easy Hotel Search layout as
 * the bookable card (large photo, name, "Lagos (Area)" pin line,
 * short description, "View Hotel" button), but WITHOUT the gold
 * FEATURED pill: an unclaimed hotel is never labelled featured.
 * The "Not yet bookable" state stays visible as a small label on
 * the photo, and the claim action lives on the hotel's own page —
 * the card itself only links through to it.
 */
export function DirectoryHotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10">
      {/* Photo — the hotel's own official photo, or the clean
          placeholder when no official photo could be sourced. */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={hotel.image}
          alt={hotel.imageMissing ? `${hotel.name} — photo coming soon` : hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-gold-500 px-2.5 py-1 text-xs font-bold text-navy-950 shadow-sm">
          Not yet bookable
        </span>
        {hotel.type === "Apartment" && (
          <span className="absolute right-3 top-3 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
            Apartment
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
          Lagos ({hotel.area})
        </p>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {hotel.description}
        </p>

        <div className="mt-auto pt-5">
          <Link
            href={`/hotels/${hotel.slug}`}
            className="inline-block rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
          >
            View {hotel.type === "Apartment" ? "Apartment" : "Hotel"}
          </Link>
        </div>
      </div>
    </article>
  );
}
