import type { Deal } from "@/types";

/**
 * DEMONSTRATION DEALS for the Deals & Offers page. Prices are derived
 * from the demo hotels in data/hotels.ts, so the crossed-out price is
 * always the hotel's real demo rate. Every promo code here also appears
 * in the admin demo promos (data/dashboard.ts). Nothing here is a real
 * offer and no money ever moves.
 */
export const deals: Deal[] = [
  {
    id: 1,
    hotelSlug: "lagos-continental-suites",
    discountPct: 30,
    code: "LAGOS30",
    validUntil: "31 December 2026",
    tagline: "Island luxury for less — five-star comfort at a rare price.",
  },
  {
    id: 2,
    hotelSlug: "lekki-crest-hotel",
    discountPct: 20,
    code: "STAYCATION20",
    validUntil: "31 January 2027",
    tagline: "A boutique weekend by the beach, with a fifth off the rate.",
  },
  {
    id: 3,
    hotelSlug: "ikoyi-palms-hotel",
    discountPct: 15,
    code: "DECEMBER15",
    validUntil: "31 December 2026",
    tagline: "Ikoyi calm and palm gardens — the city's finest for less.",
  },
  {
    id: 4,
    hotelSlug: "ajah-lagoon-resort",
    discountPct: 15,
    code: "AJAH15",
    validUntil: "28 February 2027",
    tagline: "Lagoon breezes and garden calm at a gentle price.",
  },
  {
    id: 5,
    hotelSlug: "ikorodu-riverside-hotel",
    discountPct: 20,
    code: "IKORODU20",
    validUntil: "31 January 2027",
    tagline: "Riverside calm and fresh air at a fifth off.",
  },
  {
    id: 6,
    hotelSlug: "lekki-shoreline-apartments",
    discountPct: 10,
    code: "WELCOME10",
    validUntil: "31 March 2027",
    tagline: "First stay in a Lekki apartment? Start with 10% off.",
  },
];
