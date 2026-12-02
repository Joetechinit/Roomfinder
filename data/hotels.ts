import type { Hotel } from "@/types";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * DEMONSTRATION DATA — these hotels are invented examples for the
 * RoomFinder frontend demo. They are NOT real hotels and NOT real
 * inventory. Prices are illustrative naira amounts.
 */
export const hotels: Hotel[] = [
  {
    id: 1,
    slug: "lagos-continental-suites",
    name: "Lagos Continental Suites",
    city: "Lagos",
    area: "Victoria Island",
    stars: 5,
    rating: 9.1,
    reviewsCount: 1248,
    pricePerNight: 185000,
    image: img("photo-1542314831-068cd1dbfeeb"),
    type: "Luxury",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Gym", "Spa", "Parking", "Breakfast"],
    description:
      "A grand five-star stay on Victoria Island with sweeping lagoon views, elegant rooms and warm Nigerian hospitality.",
  },
  {
    id: 2,
    slug: "lekki-crest-hotel",
    name: "Lekki Crest Hotel",
    city: "Lekki",
    area: "Lekki Phase 1",
    stars: 4,
    rating: 8.7,
    reviewsCount: 864,
    pricePerNight: 98000,
    image: img("photo-1582719508461-905c673771fd"),
    type: "Boutique",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Bar", "Parking", "Breakfast"],
    description:
      "A stylish boutique hotel minutes from Lekki's beaches, with bright rooms, a rooftop lounge and a relaxed coastal feel.",
  },
  {
    id: 3,
    slug: "victoria-bay-residences",
    name: "Victoria Bay Residences",
    city: "Victoria Island",
    area: "Oniru",
    stars: 4,
    rating: 8.9,
    reviewsCount: 642,
    pricePerNight: 145000,
    image: img("photo-1571896349842-33c89424de2d"),
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Kitchenette", "Gym", "Parking", "Air conditioning"],
    description:
      "Serviced apartments with full kitchens and living space — ideal for families and longer stays on the Island.",
  },
  {
    id: 4,
    slug: "ikeja-grand-hotel",
    name: "Ikeja Grand Hotel",
    city: "Ikeja",
    area: "GRA",
    stars: 4,
    rating: 8.4,
    reviewsCount: 1103,
    pricePerNight: 76000,
    image: img("photo-1551882547-ff40c63fe5fa"),
    type: "Luxury",
    facilities: ["Free Wi-Fi", "Restaurant", "Conference rooms", "Parking", "Air conditioning", "Breakfast"],
    description:
      "A dependable business hotel in Ikeja GRA with fast Wi-Fi, meeting rooms and easy access to the airport.",
  },
  {
    id: 5,
    slug: "abuja-hillside-hotel",
    name: "Abuja Hillside Hotel",
    city: "Abuja",
    area: "Maitama",
    stars: 5,
    rating: 9.3,
    reviewsCount: 978,
    pricePerNight: 210000,
    image: img("photo-1520250497591-112f2f40a3f4"),
    type: "Resort",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking", "Breakfast"],
    description:
      "A serene five-star retreat in Maitama with landscaped gardens, a spa and some of the capital's best dining.",
  },
  {
    id: 6,
    slug: "port-harcourt-marina-hotel",
    name: "Port Harcourt Marina Hotel",
    city: "Port Harcourt",
    area: "Old GRA",
    stars: 4,
    rating: 8.5,
    reviewsCount: 731,
    pricePerNight: 89000,
    image: img("photo-1578683010236-d716f9a3f461"),
    type: "Luxury",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Bar", "Parking", "Air conditioning", "Breakfast"],
    description:
      "Comfortable, well-located rooms in Old GRA with a lively restaurant and easy routes across the Garden City.",
  },
  {
    id: 7,
    slug: "enugu-hills-resort",
    name: "Enugu Hills Resort",
    city: "Enugu",
    area: "Independence Layout",
    stars: 4,
    rating: 8.8,
    reviewsCount: 512,
    pricePerNight: 68000,
    image: img("photo-1590490360182-c33d57733427"),
    type: "Resort",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Gardens", "Parking", "Breakfast"],
    description:
      "A calm hillside resort in Independence Layout — fresh air, green gardens and generous rooms in the Coal City.",
  },
  {
    id: 8,
    slug: "calabar-marina-resort",
    name: "Calabar Marina Resort",
    city: "Calabar",
    area: "Marina Resort Area",
    stars: 4,
    rating: 8.6,
    reviewsCount: 438,
    pricePerNight: 72000,
    image: img("photo-1611892440504-42a792e24d32"),
    type: "Resort",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Boat rides", "Parking"],
    description:
      "A waterfront resort near the Marina with breezy rooms, river views and a taste of Calabar's famous hospitality.",
  },
  {
    id: 9,
    slug: "ibadan-heritage-hotel",
    name: "Ibadan Heritage Hotel",
    city: "Ibadan",
    area: "Bodija",
    stars: 3,
    rating: 8.2,
    reviewsCount: 389,
    pricePerNight: 45000,
    image: img("photo-1584132967334-10e028bd69f7"),
    type: "Budget",
    facilities: ["Free Wi-Fi", "Restaurant", "Parking", "Air conditioning", "Breakfast"],
    description:
      "Clean, comfortable and great value in Bodija — a smart base for exploring Ibadan's history and hills.",
  },
  {
    id: 10,
    slug: "owerri-palm-court",
    name: "Owerri Palm Court",
    city: "Owerri",
    area: "New Owerri",
    stars: 4,
    rating: 8.3,
    reviewsCount: 296,
    pricePerNight: 58000,
    image: img("photo-1512918728675-ed5a9ecdebfd"),
    type: "Shortlet",
    facilities: ["Free Wi-Fi", "Kitchenette", "Restaurant", "Parking", "Air conditioning"],
    description:
      "Modern shortlet-style suites in New Owerri with kitchens, fast Wi-Fi and a home-away-from-home feel.",
  },
];

/** Cities offered in the search autocomplete. */
export const nigerianCities: string[] = [
  "Lagos",
  "Lekki",
  "Victoria Island",
  "Ikeja",
  "Abuja",
  "Port Harcourt",
  "Enugu",
  "Calabar",
  "Ibadan",
  "Owerri",
  "Uyo",
];

export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

export function getFeaturedHotels(count = 6): Hotel[] {
  return [...hotels].sort((a, b) => b.rating - a.rating).slice(0, count);
}
