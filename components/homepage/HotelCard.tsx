"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Star } from "lucide-react";
import type { Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { VerifiedBadge } from "@/components/claims/VerifiedBadge";

const FAVOURITES_KEY = "roomfinder-favourites";
const FAVOURITES_EVENT = "roomfinder:favourites-changed";

/**
 * Read the saved favourites. The snapshot is cached by the raw string
 * so useSyncExternalStore gets a stable reference: JSON.parse returns
 * a new array every call, and an unstable snapshot makes React
 * re-render forever (minified React error #185, "Maximum update
 * depth exceeded") and the page crashes in the browser.
 * Client-only — never call during server render.
 */
let cachedFavourites: string[] | null = null;
let cachedFavouritesRaw = "";

function readFavourites(): string[] {
  let raw = "";
  try {
    raw = localStorage.getItem(FAVOURITES_KEY) ?? "";
  } catch {
    raw = "";
  }
  if (raw === cachedFavouritesRaw && cachedFavourites !== null) {
    return cachedFavourites;
  }
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedFavourites = Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    cachedFavourites = [];
  }
  cachedFavouritesRaw = raw;
  return cachedFavourites;
}

/** Shared empty server snapshot so hydration never sees a new array. */
const EMPTY_FAVOURITES: string[] = [];

function subscribeFavourites(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(FAVOURITES_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(FAVOURITES_EVENT, onChange);
  };
}

function ratingLabel(rating: number): string {
  if (rating >= 9) return "Excellent";
  if (rating >= 8) return "Very good";
  if (rating >= 7) return "Good";
  return "Pleasant";
}

export function HotelCard({ hotel }: { hotel: Hotel }) {
  // Favourites live in localStorage; useSyncExternalStore keeps every card
  // in sync without setState-in-effect (and stays hydration-safe: the
  // server snapshot is an empty list).
  const favourites = useSyncExternalStore(
    subscribeFavourites,
    readFavourites,
    () => EMPTY_FAVOURITES
  );
  const favourite = favourites.includes(hotel.slug);
  // Demo data carries no status and counts as verified; a live
  // property shows the badge only once it is verified.
  const verified =
    hotel.verificationStatus === undefined ||
    hotel.verificationStatus === "verified";

  const toggleFavourite = () => {
    const saved = readFavourites();
    const updated = favourite
      ? saved.filter((s) => s !== hotel.slug)
      : [...new Set([...saved, hotel.slug])];
    try {
      localStorage.setItem(FAVOURITES_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event(FAVOURITES_EVENT));
    } catch {
      // localStorage unavailable — nothing persists
    }
  };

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
        <button
          type="button"
          onClick={toggleFavourite}
          aria-label={favourite ? `Remove ${hotel.name} from favourites` : `Save ${hotel.name} to favourites`}
          aria-pressed={favourite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition-transform hover:scale-110"
        >
          <Heart
            className={cn(
              "h-4.5 w-4.5 transition-colors",
              favourite ? "fill-red-500 text-red-500" : "text-slate-500"
            )}
            aria-hidden
          />
        </button>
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
