import type { Hall } from "@/types";

/** Image helper — all IDs verified HTTP 200 before use. */
const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * Demonstration event halls in Lagos. Invented listings for the
 * RoomFinder frontend demo — not real venues, prices are illustrative.
 */
export const halls: Hall[] = [
  {
    id: 1,
    slug: "lekki-grand-banquet-hall",
    name: "Lekki Grand Banquet Hall",
    city: "Lagos",
    area: "Lekki Phase 1",
    capacity: 500,
    rating: 8.9,
    reviewsCount: 214,
    pricePerDay: 1200000,
    image: img("photo-1519167758481-83f550bb49b3"),
    facilities: ["Air conditioning", "Stage", "Sound system", "Projector", "Parking", "Catering kitchen", "Security", "Generator"],
    description:
      "A grand banquet hall for weddings and large celebrations, with a raised stage, a full sound system and a catering kitchen. Seats 500 guests banquet-style, with parking for 120 cars and a generator so the lights never go out.",
  },
  {
    id: 2,
    slug: "victoria-island-conference-centre",
    name: "Victoria Island Conference Centre",
    city: "Lagos",
    area: "Victoria Island",
    capacity: 300,
    rating: 8.7,
    reviewsCount: 186,
    pricePerDay: 950000,
    image: img("photo-1475721027785-f74eccf877e2"),
    facilities: ["Air conditioning", "Stage", "Sound system", "Projector", "Wi-Fi", "Parking", "Security", "Generator"],
    description:
      "A bright conference centre in the heart of Victoria Island, built for company conferences, product launches and seminars. Theatre seating for 300, fast Wi-Fi, projectors on every wall and a breakout lounge for coffee breaks.",
  },
  {
    id: 3,
    slug: "ikoyi-royal-events-hall",
    name: "Ikoyi Royal Events Hall",
    city: "Lagos",
    area: "Ikoyi",
    capacity: 250,
    rating: 9.1,
    reviewsCount: 167,
    pricePerDay: 1500000,
    image: img("photo-1519671482749-fd09be7ccebf"),
    facilities: ["Air conditioning", "Stage", "Sound system", "Catering kitchen", "Parking", "Security", "Generator", "Changing rooms"],
    description:
      "An elegant hall for weddings and private celebrations in Ikoyi, with dressed tables, a bridal changing room and a catering kitchen. Holds 250 guests in comfort, with valet-style parking and security at the gate.",
  },
  {
    id: 4,
    slug: "ikeja-city-events-arena",
    name: "Ikeja City Events Arena",
    city: "Lagos",
    area: "Ikeja GRA",
    capacity: 800,
    rating: 8.6,
    reviewsCount: 243,
    pricePerDay: 1800000,
    image: img("photo-1540575467063-178a50c2df87"),
    facilities: ["Air conditioning", "Stage", "Sound system", "Projector", "Wi-Fi", "Parking", "Catering kitchen", "Security", "Generator"],
    description:
      "The biggest hall on this list — an 800-seat arena in Ikeja GRA for concerts, conferences, award nights and large weddings. A wide stage, professional sound and lighting, and parking for 200 cars.",
  },
  {
    id: 5,
    slug: "ajah-lagoon-events-pavilion",
    name: "Ajah Lagoon Events Pavilion",
    city: "Lagos",
    area: "Ajah",
    capacity: 400,
    rating: 8.5,
    reviewsCount: 129,
    pricePerDay: 650000,
    image: img("photo-1511578314322-379afb476865"),
    facilities: ["Air conditioning", "Stage", "Sound system", "Parking", "Catering kitchen", "Security", "Generator", "Outdoor terrace"],
    description:
      "A light, airy pavilion in Ajah with an outdoor terrace for receptions and photos. Seats 400 guests, with a stage, sound system and catering kitchen — a favourite for birthdays, weddings and end-of-year parties.",
  },
  {
    id: 6,
    slug: "surulere-community-events-hall",
    name: "Surulere Community Events Hall",
    city: "Lagos",
    area: "Surulere",
    capacity: 200,
    rating: 8.3,
    reviewsCount: 98,
    pricePerDay: 350000,
    image: img("photo-1519225421980-715cb0215aed"),
    facilities: ["Air conditioning", "Sound system", "Parking", "Catering kitchen", "Security", "Generator"],
    description:
      "A friendly neighbourhood hall in Surulere for birthdays, naming ceremonies, small weddings and community meetings. Holds 200 guests, with a sound system, catering kitchen and parking on site.",
  },
  {
    id: 7,
    slug: "yaba-heritage-events-hall",
    name: "Yaba Heritage Events Hall",
    city: "Lagos",
    area: "Yaba",
    capacity: 150,
    rating: 8.2,
    reviewsCount: 76,
    pricePerDay: 280000,
    image: img("photo-1464366400600-7168b8af9bc3"),
    facilities: ["Air conditioning", "Sound system", "Parking", "Security", "Generator"],
    description:
      "A compact hall in Yaba for intimate weddings, book launches, training days and family celebrations. Seats 150 guests, with a sound system and parking — the most affordable hall on this list.",
  },
  {
    id: 8,
    slug: "ikorodu-riverside-events-centre",
    name: "Ikorodu Riverside Events Centre",
    city: "Lagos",
    area: "Ikorodu",
    capacity: 600,
    rating: 8.4,
    reviewsCount: 112,
    pricePerDay: 750000,
    image: img("photo-1505373877841-8d25f7d46678"),
    facilities: ["Air conditioning", "Stage", "Sound system", "Projector", "Parking", "Catering kitchen", "Security", "Generator", "Outdoor terrace"],
    description:
      "A large events centre in Ikorodu with a stage built for concerts and award nights. Holds 600 guests, with a terrace for outdoor receptions, a catering kitchen and parking for 150 cars.",
  },
];

export function getHallBySlug(slug: string): Hall | undefined {
  return halls.find((h) => h.slug === slug);
}
