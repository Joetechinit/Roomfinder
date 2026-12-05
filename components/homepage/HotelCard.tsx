"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Hotel } from "@/types";

/**
 * One bookable hotel card — the Easy Hotel Search card layout in
 * RoomFinder branding: a large photo on top with the gold
 * "★ FEATURED" pill (verified hotels only), the hotel name, a
 * "Lagos (Area)" pin line, a short description and a "View Hotel"
 * button. No price, no rating, no facility chips on the card — the
 * detail page carries those.
 */
export function HotelCard({ hotel }: { hotel: Hotel }) {
  // The FEATURED pill shows only on a truly verified property — a
  // status of "verified" means the RoomFinder team visited it in
  // person and confirmed it with the owner. Demo data carries no
  // status, so it never shows the pill.
  const verified = hotel.verificationStatus === "verified";

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10">
      {/* Photo */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {verified && (
          <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-navy-950 shadow-sm">
            ★ Featured
          </span>
        )}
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
