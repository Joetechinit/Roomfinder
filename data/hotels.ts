import type { Hotel } from "@/types";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * DEMONSTRATION DATA — these hotels and apartments are invented
 * examples for the RoomFinder frontend demo. They are NOT real
 * properties and NOT real inventory. Prices are illustrative naira
 * amounts. RoomFinder launches in Lagos first: every listing below
 * is in Lagos, across the Island and the mainland.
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
    pricePerNight: 225000,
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
    city: "Lagos",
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
    city: "Lagos",
    area: "Victoria Island",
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
    city: "Lagos",
    area: "Ikeja GRA",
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
    slug: "ikoyi-palms-hotel",
    name: "Ikoyi Palms Hotel",
    city: "Lagos",
    area: "Ikoyi",
    stars: 5,
    rating: 9.2,
    reviewsCount: 864,
    pricePerNight: 250000,
    image: img("photo-1520250497591-112f2f40a3f4"),
    type: "Luxury",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking", "Breakfast"],
    description:
      "Quiet, leafy Ikoyi luxury — palm gardens, a spa and some of the calmest rooms in Lagos, minutes from the Island's business district.",
  },
  {
    id: 6,
    slug: "ajah-lagoon-resort",
    name: "Ajah Lagoon Resort",
    city: "Lagos",
    area: "Ajah",
    stars: 4,
    rating: 8.6,
    reviewsCount: 512,
    pricePerNight: 68000,
    image: img("photo-1590490360182-c33d57733427"),
    type: "Resort",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Gardens", "Parking", "Breakfast"],
    description:
      "A breezy lagoon-side resort in Ajah with gardens, a pool and generous rooms — a proper weekend escape without leaving Lagos.",
  },
  {
    id: 7,
    slug: "surulere-city-hotel",
    name: "Surulere City Hotel",
    city: "Lagos",
    area: "Surulere",
    stars: 3,
    rating: 8.3,
    reviewsCount: 438,
    pricePerNight: 45000,
    image: img("photo-1578683010236-d716f9a3f461"),
    type: "Budget",
    facilities: ["Free Wi-Fi", "Restaurant", "Parking", "Air conditioning", "Breakfast"],
    description:
      "Clean, comfortable and central in Surulere — an honest, good-value base on the mainland, close to the National Stadium and Ikeja.",
  },
  {
    id: 8,
    slug: "yaba-heritage-inn",
    name: "Yaba Heritage Inn",
    city: "Lagos",
    area: "Yaba",
    stars: 3,
    rating: 8.1,
    reviewsCount: 296,
    pricePerNight: 32000,
    image: img("photo-1584132967334-10e028bd69f7"),
    type: "Budget",
    facilities: ["Free Wi-Fi", "Restaurant", "Parking", "Air conditioning", "Breakfast"],
    description:
      "A friendly small inn in Yaba, the city's tech and student quarter — simple rooms, good food and a great price.",
  },
  {
    id: 9,
    slug: "ikorodu-riverside-hotel",
    name: "Ikorodu Riverside Hotel",
    city: "Lagos",
    area: "Ikorodu",
    stars: 3,
    rating: 8.4,
    reviewsCount: 341,
    pricePerNight: 38000,
    image: img("photo-1611892440504-42a792e24d32"),
    type: "Resort",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Parking", "Air conditioning"],
    description:
      "A calm riverside stay in Ikorodu with breezy rooms, a pool and an easy, unhurried pace — Lagos at its most relaxed.",
  },
  {
    id: 10,
    slug: "festac-gardens-hotel",
    name: "Festac Gardens Hotel",
    city: "Lagos",
    area: "Festac Town",
    stars: 4,
    rating: 8.5,
    reviewsCount: 402,
    pricePerNight: 58000,
    image: img("photo-1512918728675-ed5a9ecdebfd"),
    type: "Boutique",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Bar", "Parking", "Breakfast"],
    description:
      "A garden hotel in Festac Town with bright rooms, a pool and a warm welcome — handy for the trade fair complex and the Mile 2 corridor.",
  },
  {
    id: 11,
    slug: "magodo-breeze-hotel",
    name: "Magodo Breeze Hotel",
    city: "Lagos",
    area: "Magodo",
    stars: 3,
    rating: 8.2,
    reviewsCount: 267,
    pricePerNight: 42000,
    image: img("photo-1514565131-fce0801e5785"),
    type: "Boutique",
    facilities: ["Free Wi-Fi", "Restaurant", "Parking", "Air conditioning", "Breakfast"],
    description:
      "A quiet boutique stay in Magodo's leafy estates — comfortable rooms, a calm neighbourhood and easy routes to Ikeja and the Island.",
  },
  {
    id: 12,
    slug: "lekki-shoreline-apartments",
    name: "Lekki Shoreline Apartments",
    city: "Lagos",
    area: "Lekki",
    stars: 4,
    rating: 8.8,
    reviewsCount: 523,
    pricePerNight: 85000,
    image: img("photo-1502672260266-1c1ef2d93688"),
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Kitchenette", "Parking", "Air conditioning", "Breakfast"],
    description:
      "Bright serviced apartments a short walk from the beach — full kitchens, living rooms and space to spread out in Lekki.",
  },
  {
    id: 13,
    slug: "ikoyi-terrace-apartments",
    name: "Ikoyi Terrace Apartments",
    city: "Lagos",
    area: "Ikoyi",
    stars: 4,
    rating: 9.0,
    reviewsCount: 389,
    pricePerNight: 120000,
    image: img("photo-1493809842364-78817add7ffb"),
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Kitchenette", "Gym", "Parking", "Air conditioning"],
    description:
      "Elegant terraced apartments in Old Ikoyi with large living rooms, fitted kitchens and a quiet, residential feel.",
  },
  {
    id: 14,
    slug: "ikeja-green-court-apartments",
    name: "Ikeja Green Court Apartments",
    city: "Lagos",
    area: "Ikeja GRA",
    stars: 3,
    rating: 8.4,
    reviewsCount: 445,
    pricePerNight: 65000,
    image: img("photo-1560448204-e02f11c3d0e2"),
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette", "Parking", "Air conditioning", "Breakfast"],
    description:
      "Practical serviced apartments in Ikeja GRA — kitchens, work desks and reliable Wi-Fi, built for business trips that last a while.",
  },
  {
    id: 15,
    slug: "ajah-palm-apartments",
    name: "Ajah Palm Apartments",
    city: "Lagos",
    area: "Ajah",
    stars: 3,
    rating: 8.3,
    reviewsCount: 298,
    pricePerNight: 48000,
    image: img("photo-1522708323590-d24dbb6b0267"),
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette", "Parking", "Air conditioning"],
    description:
      "Comfortable palm-shaded apartments in Ajah with kitchens and living space — good value for families and longer stays.",
  },
  {
    id: 16,
    slug: "surulere-family-apartments",
    name: "Surulere Family Apartments",
    city: "Lagos",
    area: "Surulere",
    stars: 3,
    rating: 8.2,
    reviewsCount: 214,
    pricePerNight: 35000,
    image: img("photo-1449824913935-59a10b8d2000"),
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette", "Parking", "Air conditioning"],
    description:
      "Roomy family apartments in the heart of Surulere — a kitchen, a sitting room and space for everyone, at a mainland price.",
  },
];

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
  "Lagos",
];

export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

export function getFeaturedHotels(count = 6): Hotel[] {
  return [...hotels].sort((a, b) => b.rating - a.rating).slice(0, count);
}
