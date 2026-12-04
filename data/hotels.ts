import type { Hotel } from "@/types";
import { realHotels } from "@/data/real-hotels";

/**
 * The hotels on RoomFinder — the real Lagos directory (batch 1,
 * researched 4 Dec 2026; see docs/lagos-batch-1-research.md and
 * docs/lagos-hotel-registry.md).
 *
 * The 16 invented demo hotels that used to live here were RETIRED on
 * 4 Dec 2026: the directory must never contain fake hotels. Every
 * entry below is a real Lagos hotel, listed as UNCLAIMED until its
 * owner claims it and the RoomFinder team verifies it in person.
 * Prices are indicative ("from ₦…") — re-check before launch.
 *
 * The demo dashboards (AdminDashboard / PartnerDashboard) and the
 * travel-guide suggestions still read this list for illustrative
 * content — their bookings and rooms are invented examples, and
 * their banners say so.
 */
export const hotels: Hotel[] = realHotels;

/** Lagos areas offered in the search autocomplete. */
export const lagosAreas: string[] = [
  "Lekki",
  "Victoria Island",
  "Ikoyi",
  "Ikeja",
  "Ajah",
  "Surulere",
  "Yaba",
  "Ikorodu",
  "Festac Town",
  "Magodo",
  "Apapa",
  "Oniru",
  "Chevron Drive",
  "Ikate",
  "Lagos",
];

export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

export function getFeaturedHotels(count = 6): Hotel[] {
  return [...hotels].sort((a, b) => b.rating - a.rating).slice(0, count);
}
