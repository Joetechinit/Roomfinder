import type { Destination, Hotel } from "@/types";
import { hotels } from "@/data/hotels";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * DEMONSTRATION DATA — property counts are the demo inventory on
 * this site, not real Lagos figures. Destination write-ups are
 * general travel guidance from the RoomFinder team. RoomFinder
 * launches in Lagos first: every destination below is a Lagos area.
 */
export const destinations: Destination[] = [
  {
    id: 1,
    slug: "lekki",
    name: "Lekki",
    tagline: "Beaches, boutiques and Lagos nightlife",
    image: img("photo-1507525428034-b723cf961d3e"),
    propertiesCount: 2,
    intro:
      "Lekki is Lagos at play — beaches, boutiques, lounges and the weekend crowd. Stay in Phase 1 for the hotels and the buzz, or further out towards Ajah for space, quiet and better prices.",
    neighbourhoods: [
      { name: "Lekki Phase 1", note: "Hotels, restaurants and nightlife — the heart of modern Lekki." },
      { name: "Ikate", note: "Elegant streets with apartments, cafes and easy beach access." },
      { name: "Chevron", note: "Quieter residential side, with family apartments and good value." },
      { name: "Agungi", note: "Up-and-coming streets with new apartments and fair prices." },
    ],
    bestTime: "November to March is dry and sunny — the beaches are at their best. December is the busiest month, so book early.",
    gettingThere: "From Murtala Muhammed International Airport (LOS) it is 60–90 minutes by road, depending on traffic. Ride-hailing is easy from the airport.",
    gettingAround: "Ride-hailing covers Lekki well. Allow extra time on the Lekki–Epe Expressway at rush hour, especially near the toll gate.",
  },
  {
    id: 2,
    slug: "victoria-island",
    name: "Victoria Island",
    tagline: "Five-star hotels and lagoon views",
    image: img("photo-1477959858617-67f85cf4f1df"),
    propertiesCount: 2,
    intro:
      "Victoria Island is the polished face of Lagos — five-star hotels, offices, fine dining and the lagoon. It is the natural first stop for business travellers and anyone who wants the city's best hotels in one place.",
    neighbourhoods: [
      { name: "Oniru", note: "Beachfront hotels and apartments, with the private beach close by." },
      { name: "Eko Atlantic", note: "The new waterfront district — modern towers and wide boulevards." },
      { name: "Bar Beach", note: "The classic evening hangout, with the ocean on one side and the city on the other." },
      { name: "Adeola Odeku", note: "The hotel strip — big names, restaurants and the Island's busiest corner." },
    ],
    bestTime: "November to March is dry and pleasant. December is peak season — prices rise and the Island fills up.",
    gettingThere: "From the airport it is 45–90 minutes by road depending on traffic. Book an airport transfer or ride-hailing in advance.",
    gettingAround: "Ride-hailing is the easiest way to move. The Island is compact, but traffic builds up on the main roads at rush hour.",
  },
  {
    id: 3,
    slug: "ikoyi",
    name: "Ikoyi",
    tagline: "Quiet, leafy and refined",
    image: img("photo-1480714378408-67cf0d13bc1b"),
    propertiesCount: 2,
    intro:
      "Ikoyi is Lagos at its most refined — quiet, leafy streets, old houses and some of the city's calmest hotels and apartments. It suits travellers who want comfort and privacy, close to the Island's business district.",
    neighbourhoods: [
      { name: "Old Ikoyi", note: "Grand old houses and the calmest streets in Lagos." },
      { name: "Banana Island", note: "Gated waterfront living — exclusive and very quiet." },
      { name: "Parkview", note: "Green streets with elegant apartments and easy Island access." },
      { name: "Osborne", note: "Waterfront towers with lagoon views and a residential feel." },
    ],
    bestTime: "Ikoyi is pleasant all year. The dry months (November–March) are the most comfortable for walking its green streets.",
    gettingThere: "From the airport it is 45–75 minutes by road. Ikoyi sits between the Island and the mainland, so most routes pass through it.",
    gettingAround: "Ride-hailing works well. The streets are quiet enough for short walks in the daytime.",
  },
  {
    id: 4,
    slug: "ikeja",
    name: "Ikeja",
    tagline: "The airport, GRA hotels and business Lagos",
    image: img("photo-1449824913935-59a10b8d2000"),
    propertiesCount: 2,
    intro:
      "Ikeja is the mainland's business base — the airport, the GRA hotels, the malls and the government offices. It is the practical choice for short trips, early flights and anyone doing business in Lagos.",
    neighbourhoods: [
      { name: "GRA", note: "The hotel quarter — the best hotels and apartments on the mainland." },
      { name: "Allen Avenue", note: "Shops, restaurants and hotels along Ikeja's busiest avenue." },
      { name: "Maryland", note: "A handy crossroads between Ikeja, the Island and the mainland." },
      { name: "Alausa", note: "The government secretariat area — quiet streets and mid-range stays." },
    ],
    bestTime: "Ikeja works all year. The dry season (November–March) is the most comfortable, and December brings the festive rush.",
    gettingThere: "Fly into Murtala Muhammed International Airport (LOS) — Ikeja GRA is 10–20 minutes from the terminal, the closest hotels to the airport.",
    gettingAround: "Ride-hailing and hotel cars are the norm. The GRA roads are wide and traffic is lighter than on the Island.",
  },
  {
    id: 5,
    slug: "ajah",
    name: "Ajah",
    tagline: "Lagoon breezes and room to breathe",
    image: img("photo-1470071459604-3b5ec3a7fe05"),
    propertiesCount: 2,
    intro:
      "Ajah is where Lagos slows down — lagoon breezes, resorts and apartments with space, at prices the Island cannot match. It suits weekend escapes, families and anyone who wants a quieter stay with the beach nearby.",
    neighbourhoods: [
      { name: "Sangotedo", note: "New apartments and resorts along the Lekki–Epe corridor." },
      { name: "Badore", note: "Waterfront streets with lagoon views and a village feel." },
      { name: "Abraham Adesanya", note: "Modern estates with comfortable apartments and easy road access." },
      { name: "Lakowe", note: "Golf, lakes and calm — the quietest corner of Ajah." },
    ],
    bestTime: "November to March is dry and sunny — the lagoon is at its best. The rainy season is green and quiet, and prices dip.",
    gettingThere: "From the airport it is 60–100 minutes by road, depending on traffic. Ride-hailing is easy; allow generous time at rush hour.",
    gettingAround: "Ride-hailing covers Ajah well. Distances are longer here, so plan trips rather than walking.",
  },
  {
    id: 6,
    slug: "surulere",
    name: "Surulere",
    tagline: "The real Lagos — markets, food and warmth",
    image: img("photo-1514565131-fce0801e5785"),
    propertiesCount: 2,
    intro:
      "Surulere is the real Lagos — markets, street food, music and some of the friendliest people in the city. Its hotels and apartments are honest, comfortable and kind to the budget, with the stadium and the mainland's best food close by.",
    neighbourhoods: [
      { name: "Aguda", note: "Residential streets with family apartments and local markets." },
      { name: "Ijesha", note: "A lively quarter with budget hotels and great street food." },
      { name: "Ojuelegba", note: "The famous crossroads — busy, central and full of life." },
      { name: "Bode Thomas", note: "The smartest street in Surulere, with hotels and restaurants." },
    ],
    bestTime: "Surulere is a year-round stay. December is festive and busy; the rainy season is quieter and cheaper.",
    gettingThere: "From the airport it is 30–60 minutes by road. Surulere sits on the mainland, close to Ikeja and the Island bridges.",
    gettingAround: "Ride-hailing and yellow buses cover Surulere cheaply. The streets are busy — allow time for traffic.",
  },
  {
    id: 7,
    slug: "yaba",
    name: "Yaba",
    tagline: "Tech, students and the city's young energy",
    image: img("photo-1444723121867-7a241cacace9"),
    propertiesCount: 1,
    intro:
      "Yaba is the young side of Lagos — tech hubs, the university, markets and music. Its small hotels and inns are simple, friendly and some of the best value in the city, a short ride from the Island.",
    neighbourhoods: [
      { name: "Sabo", note: "The market heart of Yaba — busy, colourful and full of food." },
      { name: "Akoka", note: "The university quarter, with student life and budget stays." },
      { name: "Onike", note: "Quiet streets near the campus, with small hotels and guest houses." },
      { name: "Alagomeji", note: "Residential and calm, close to the railway and the mainland." },
    ],
    bestTime: "Yaba is a year-round destination. The dry months (November–March) are the most comfortable for exploring on foot.",
    gettingThere: "From the airport it is 30–50 minutes by road. Yaba is on the mainland, between Ikeja and the Island.",
    gettingAround: "Ride-hailing is easy and cheap. The area is walkable in the daytime, with markets and food on every corner.",
  },
  {
    id: 8,
    slug: "ikorodu",
    name: "Ikorodu",
    tagline: "Riverside calm on the edge of Lagos",
    image: img("photo-1519046904884-53103b34b206"),
    propertiesCount: 1,
    intro:
      "Ikorodu is Lagos at its most relaxed — a riverside town with fresh air, wide streets and an unhurried pace. It suits travellers who want quiet, space and the lowest prices in the city, with the water close by.",
    neighbourhoods: [
      { name: "Ikorodu Town", note: "The old town — markets, the waterfront and the city's history." },
      { name: "Igbogbo", note: "A growing residential area with new hotels and fair prices." },
      { name: "Ijede", note: "Riverside calm, with fishing boats and quiet streets." },
      { name: "Imota", note: "Green and rural at the edge of the city — the countryside side of Lagos." },
    ],
    bestTime: "October to March is dry and pleasant. The rainy season is green and quiet, and the town is at its calmest.",
    gettingThere: "From the airport it is 60–90 minutes by road. The Ikorodu Road is the main route — allow time for traffic.",
    gettingAround: "Ride-hailing works, and local buses and keke cover the town cheaply. The waterfront is best explored on foot.",
  },
];

/**
 * Demo data only — reads the seeded demo listings, which are
 * UNVERIFIED and invisible to guests. Do NOT use this for any
 * guest-facing list: public pages must read verified properties
 * through getProperties() in lib/data.ts. No page uses this helper
 * any more.
 */
export function getDestinationHotels(slug: string, count = 4): Hotel[] {
  const area = slug.replace(/-/g, " ");
  // Only stays actually in this area — never pad with hotels from other
  // areas, or the "Featured stays in X" list contradicts the area's count.
  const inArea = hotels.filter((h) => h.area.toLowerCase().includes(area));
  return inArea.slice(0, count);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
