import type { Hall, Hotel } from "@/types";
import { lagosAreas } from "@/data/hotels";

/**
 * The one smart search for RoomFinder. A single text field understands
 * all three ways to find a stay in Lagos:
 *
 *   - an area:      "Lekki", "Ikoyi", "Victoria Island"
 *   - a name:       "Ikoyi Palms", "Lekki Crest"
 *   - a max price:  "100k", "₦100k", "100000", "under 100k", "₦1.5m"
 *   - a stay kind:  "apartments", "hotels"
 *
 * Signals combine freely — "Lekki 100k" means area Lekki AND at most
 * ₦100,000 a night. Filler words ("in", "under", "per night") are
 * ignored, so "hotels in Lekki under 100k" works too.
 *
 * One parser serves the homepage card, the /hotels results page and
 * the event-halls search (halls read the same max price as per day).
 */

/** What one smart-search query means. */
export interface SmartSearch {
  /** Matched Lagos area, "" when the query names no area. */
  area: string;
  /** Remaining name text once area, price and kind are pulled out. */
  name: string;
  /** Max price in naira, 0 when the query names no price. */
  maxPrice: number;
  /** Stay kind, "all" unless the query says hotels or apartments. */
  kind: "all" | "hotels" | "apartments";
}

export const EMPTY_SMART_SEARCH: SmartSearch = {
  area: "",
  name: "",
  maxPrice: 0,
  kind: "all",
};

/** A number with an optional k (thousands) or m (millions) suffix. */
const PRICE_RE = /₦?\s*(\d[\d,]*\.?\d*)\s*([km])?\b/i;

/** Words that carry no search meaning once the signals are out. */
const FILLER_RE =
  /\b(under|below|less than|up to|max|per night|night|naira|in|at|for)\b/gi;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function parseSmartSearch(raw: string): SmartSearch {
  let text = raw.trim().replace(/\s+/g, " ");
  if (!text) return { ...EMPTY_SMART_SEARCH };

  // Price first — a number is always a budget, never part of a name.
  // Numbers under ₦1,000 are not prices (e.g. the "1" in "Phase 1").
  let maxPrice = 0;
  const priceMatch = text.match(PRICE_RE);
  if (priceMatch) {
    let value = parseFloat(priceMatch[1].replace(/,/g, ""));
    const suffix = (priceMatch[2] ?? "").toLowerCase();
    if (suffix === "k") value *= 1000;
    if (suffix === "m") value *= 1000000;
    if (value >= 1000) {
      maxPrice = Math.round(value);
      text = text.replace(priceMatch[0], " ").replace(/\s+/g, " ").trim();
    }
  }

  // Area — the longest matching Lagos area wins ("Festac Town" over
  // any shorter name; "Lekki" matches "Lekki Phase 1" too).
  let area = "";
  const lower = text.toLowerCase();
  const sortedAreas = [...lagosAreas].sort((a, b) => b.length - a.length);
  for (const candidate of sortedAreas) {
    if (lower.includes(candidate.toLowerCase())) {
      area = candidate;
      text = text
        .replace(new RegExp(escapeRegExp(candidate), "i"), " ")
        .replace(/\s+/g, " ")
        .trim();
      break;
    }
  }

  // Stay kind — "apartments" or "hotels" in the query, not both.
  let kind: SmartSearch["kind"] = "all";
  const mentionsApartments = /\bapartments?\b/i.test(text);
  const mentionsHotels = /\bhotels?\b/i.test(text);
  if (mentionsApartments && !mentionsHotels) kind = "apartments";
  if (mentionsHotels && !mentionsApartments) kind = "hotels";
  text = text
    .replace(/\bapartments?\b/gi, " ")
    .replace(/\bhotels?\b/gi, " ");

  // Whatever is left is the name — minus filler words.
  const name = text.replace(FILLER_RE, " ").replace(/\s+/g, " ").trim();

  return { area, name, maxPrice, kind };
}

/** A hotel matches when every signal in the parsed query matches. */
export function hotelMatches(hotel: Hotel, parsed: SmartSearch): boolean {
  if (parsed.kind === "apartments" && hotel.type !== "Apartment") return false;
  if (parsed.kind === "hotels" && hotel.type === "Apartment") return false;
  if (parsed.area && parsed.area.toLowerCase() !== "lagos") {
    const a = parsed.area.toLowerCase();
    if (
      !hotel.area.toLowerCase().includes(a) &&
      !hotel.city.toLowerCase().includes(a)
    ) {
      return false;
    }
  }
  if (parsed.maxPrice > 0 && hotel.pricePerNight > parsed.maxPrice) return false;
  if (parsed.name) {
    const q = parsed.name.toLowerCase();
    if (
      !hotel.name.toLowerCase().includes(q) &&
      !hotel.area.toLowerCase().includes(q)
    ) {
      return false;
    }
  }
  return true;
}

/** A hall matches when every signal matches — max price is per day. */
export function hallMatches(hall: Hall, parsed: SmartSearch): boolean {
  if (parsed.area && parsed.area.toLowerCase() !== "lagos") {
    const a = parsed.area.toLowerCase();
    if (
      !hall.area.toLowerCase().includes(a) &&
      !hall.city.toLowerCase().includes(a)
    ) {
      return false;
    }
  }
  if (parsed.maxPrice > 0 && hall.pricePerDay > parsed.maxPrice) return false;
  if (parsed.name) {
    const q = parsed.name.toLowerCase();
    if (
      !hall.name.toLowerCase().includes(q) &&
      !hall.area.toLowerCase().includes(q)
    ) {
      return false;
    }
  }
  return true;
}

/**
 * A short human summary of what the query asked for, for the results
 * count line — e.g. `in Lekki under ₦100,000` or `matching "Palms"`.
 */
export function smartSearchSummary(parsed: SmartSearch): string {
  const parts: string[] = [];
  if (parsed.area) parts.push(`in ${parsed.area}`);
  if (parsed.maxPrice > 0)
    parts.push(`under ₦${parsed.maxPrice.toLocaleString()}`);
  if (parsed.kind === "apartments") parts.push("apartments only");
  if (parsed.kind === "hotels") parts.push("hotels only");
  if (parsed.name) parts.push(`matching “${parsed.name}”`);
  return parts.join(" ");
}
