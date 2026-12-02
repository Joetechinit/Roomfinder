"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy, MapPin, Star } from "lucide-react";
import type { Deal, Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";
import { cn } from "@/lib/utils";

/** One discounted stay on the Deals page. */
export function DealCard({ deal, hotel }: { deal: Deal; hotel: Hotel }) {
  const [copied, setCopied] = useState(false);
  const newPrice = Math.round(hotel.pricePerNight * (1 - deal.discountPct / 100));

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(deal.code);
    } catch {
      // Clipboard unavailable — still show the code clearly.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-3 py-1 text-xs font-extrabold text-navy-950">
          {deal.discountPct}% OFF
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-navy-900 shadow-sm">
          {Array.from({ length: hotel.stars }).map((_, i) => (
            <Star key={i} className="mr-0.5 inline h-3 w-3 fill-gold-500 text-gold-500" aria-hidden />
          ))}
          <span className="sr-only">{hotel.stars} star hotel</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-navy-900">
          <Link href={`/hotels/${hotel.slug}`} className="transition-colors hover:text-royal-600">
            {hotel.name}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
          {hotel.area}, {hotel.city} · Rated {hotel.rating.toFixed(1)}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{deal.tagline}</p>

        <div className="mt-4 flex items-end gap-3">
          <p className="text-2xl font-extrabold text-navy-900">
            {formatNaira(newPrice)}
            <span className="text-sm font-medium text-slate-500"> / night</span>
          </p>
          <p className="pb-0.5 text-base font-semibold text-slate-400 line-through">
            {formatNaira(hotel.pricePerNight)}
          </p>
        </div>
        <p className="mt-1 text-xs font-medium text-slate-500">
          You save {formatNaira(hotel.pricePerNight - newPrice)} per night · Valid
          until {deal.validUntil}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-mist-200 pt-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-slate-400">
              Promo code
            </p>
            <p className="font-mono text-base font-bold tracking-wider text-navy-900">
              {deal.code}
            </p>
          </div>
          <button
            type="button"
            onClick={copyCode}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold text-white transition-colors",
              copied ? "bg-emerald-600" : "bg-royal-600 hover:bg-royal-700"
            )}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden />
                Copy code
              </>
            )}
          </button>
        </div>

        <Link
          href={`/hotels/${hotel.slug}`}
          className="mt-4 rounded-full bg-navy-900 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-royal-600"
        >
          View this stay
        </Link>
      </div>
    </article>
  );
}
