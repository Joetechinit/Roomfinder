import type { Hotel, Room } from "@/types";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Room photos — all IDs verified HTTP 200 in Phase 1. */
const ROOM_IMAGES = [
  img("photo-1590490360182-c33d57733427"),
  img("photo-1611892440504-42a792e24d32"),
  img("photo-1582719508461-905c673771fd"),
  img("photo-1578683010236-d716f9a3f461"),
  img("photo-1560448204-e02f11c3d0e2"),
  img("photo-1522708323590-d24dbb6b0267"),
];

function roundToThousand(n: number): number {
  return Math.round(n / 1000) * 1000;
}

/**
 * Three room categories derived from the hotel's own nightly price,
 * so room prices always stay consistent with the hotel's headline price.
 * DEMONSTRATION DATA — invented room types, not real inventory.
 */
export function getRoomsForHotel(hotel: Hotel): Room[] {
  const base = hotel.pricePerNight;
  const imageFor = (offset: number) =>
    ROOM_IMAGES[(hotel.id + offset) % ROOM_IMAGES.length];

  // Apartments book by unit size, not by hotel room type.
  if (hotel.type === "Apartment") {
    return [
      {
        id: `${hotel.slug}-one-bedroom`,
        name: "One Bedroom Apartment",
        description:
          "A comfortable one-bedroom unit with a living room, a fitted kitchen and everything you need for a relaxed stay.",
        capacity: 2,
        bedType: "Queen bed",
        sizeSqm: 45,
        pricePerNight: roundToThousand(base * 0.85),
        image: imageFor(0),
        facilities: ["Free Wi-Fi", "Air conditioning", "Full kitchen", "Flat-screen TV", "Tea & coffee"],
      },
      {
        id: `${hotel.slug}-two-bedroom`,
        name: "Two Bedroom Apartment",
        description:
          "More space for families or small groups — two bedrooms, a large living room and a full kitchen.",
        capacity: 4,
        bedType: "2 bedrooms · King + Queen",
        sizeSqm: 70,
        pricePerNight: base,
        image: imageFor(1),
        facilities: ["Free Wi-Fi", "Air conditioning", "Full kitchen", "Living room", "Work desk", "Balcony"],
      },
      {
        id: `${hotel.slug}-three-bedroom`,
        name: "Three Bedroom Duplex",
        description:
          "The largest unit — three bedrooms over two floors, a dining area and a terrace, ideal for families or longer stays.",
        capacity: 6,
        bedType: "3 bedrooms · King + 2 Queens",
        sizeSqm: 110,
        pricePerNight: roundToThousand(base * 1.6),
        image: imageFor(2),
        facilities: ["Free Wi-Fi", "Air conditioning", "Full kitchen", "Dining area", "Terrace", "Washer/dryer"],
      },
    ];
  }

  return [
    {
      id: `${hotel.slug}-standard`,
      name: "Standard Room",
      description:
        "A comfortable room with everything you need for a good night's rest — a quality bed, work space and a modern bathroom.",
      capacity: 2,
      bedType: "Queen bed",
      sizeSqm: 28,
      pricePerNight: roundToThousand(base * 0.85),
      image: imageFor(0),
      facilities: ["Free Wi-Fi", "Air conditioning", "Flat-screen TV", "En-suite bathroom", "Tea & coffee"],
    },
    {
      id: `${hotel.slug}-deluxe`,
      name: "Deluxe Room",
      description:
        "More space and a better view, with a larger bed, a sitting area and thoughtful extras for a relaxed stay.",
      capacity: 2,
      bedType: "King bed",
      sizeSqm: 38,
      pricePerNight: base,
      image: imageFor(1),
      facilities: ["Free Wi-Fi", "Air conditioning", "Flat-screen TV", "Mini bar", "Work desk", "City view"],
    },
    {
      id: `${hotel.slug}-suite`,
      name: "Executive Suite",
      description:
        "The hotel's best room — a separate living room, a dining corner and premium touches, ideal for families or longer stays.",
      capacity: 4,
      bedType: "King bed + sofa bed",
      sizeSqm: 68,
      pricePerNight: roundToThousand(base * 1.6),
      image: imageFor(2),
      facilities: ["Free Wi-Fi", "Air conditioning", "Living room", "Kitchenette", "Jacuzzi", "Lounge access"],
    },
  ];
}

export interface Attraction {
  name: string;
  distanceKm: number;
  note: string;
}

/** Nearby attractions per city — demonstration information, not verified listings. */
const ATTRACTIONS: Record<string, Attraction[]> = {
  Lagos: [
    { name: "Lekki Conservation Centre", distanceKm: 12, note: "Canopy walkway and nature trails" },
    { name: "Nike Art Gallery", distanceKm: 8, note: "Five floors of Nigerian art" },
    { name: "Tarkwa Bay Beach", distanceKm: 15, note: "Calm beach, reached by boat" },
    { name: "National Museum Lagos", distanceKm: 10, note: "Nigerian history and artefacts" },
  ],
  Lekki: [
    { name: "Lekki Conservation Centre", distanceKm: 6, note: "Canopy walkway and nature trails" },
    { name: "Elegushi Beach", distanceKm: 9, note: "Lively beachfront with food stalls" },
    { name: "Nike Art Gallery", distanceKm: 7, note: "Five floors of Nigerian art" },
  ],
  "Victoria Island": [
    { name: "Eko Atlantic City", distanceKm: 3, note: "New waterfront district" },
    { name: "Bar Beach", distanceKm: 4, note: "Popular evening hangout" },
    { name: "Silverbird Galleria", distanceKm: 2, note: "Cinema, shops and restaurants" },
  ],
  Ikeja: [
    { name: "Ikeja City Mall", distanceKm: 2, note: "Shopping, cinema and food court" },
    { name: "Kalakuta Museum", distanceKm: 4, note: "Fela Kuti's former home" },
    { name: "Johnson Jakande Tinubu Park", distanceKm: 3, note: "Green park in central Ikeja" },
  ],
  "Lekki Phase 1": [
    { name: "Lekki Conservation Centre", distanceKm: 6, note: "Canopy walkway and nature trails" },
    { name: "Elegushi Beach", distanceKm: 9, note: "Lively beachfront with food stalls" },
    { name: "Nike Art Gallery", distanceKm: 7, note: "Five floors of Nigerian art" },
  ],
  Ikoyi: [
    { name: "Ikoyi Golf Club", distanceKm: 2, note: "Green fairways in the heart of Ikoyi" },
    { name: "Banana Island", distanceKm: 3, note: "Waterfront living and quiet streets" },
    { name: "Falomo Ikoyi", distanceKm: 2, note: "Restaurants, shops and the lagoon bridge" },
  ],
  "Ikeja GRA": [
    { name: "Ikeja City Mall", distanceKm: 2, note: "Shopping, cinema and food court" },
    { name: "Kalakuta Museum", distanceKm: 4, note: "Fela Kuti's former home" },
    { name: "Johnson Jakande Tinubu Park", distanceKm: 3, note: "Green park in central Ikeja" },
  ],
  Ajah: [
    { name: "Lakowe Lakes Golf Course", distanceKm: 6, note: "Golf and lakeside calm" },
    { name: "Badore Waterfront", distanceKm: 4, note: "Lagoon views and fishing boats" },
    { name: "Novare Mall", distanceKm: 8, note: "Shopping and cinema on the Lekki–Epe corridor" },
  ],
  Surulere: [
    { name: "National Stadium Lagos", distanceKm: 2, note: "Historic stadium and sports grounds" },
    { name: "National Theatre", distanceKm: 4, note: "Iconic arts venue by the lagoon" },
    { name: "Teslim Balogun Stadium", distanceKm: 3, note: "Football and athletics in Surulere" },
  ],
  Yaba: [
    { name: "University of Lagos", distanceKm: 2, note: "Campus, lagoon front and student life" },
    { name: "Yaba Market", distanceKm: 1, note: "Bustling market for food, fabric and finds" },
    { name: "National Library of Nigeria", distanceKm: 3, note: "Quiet reading rooms in Yaba" },
  ],
  Ikorodu: [
    { name: "Ikorodu Waterfront", distanceKm: 2, note: "Boats, breeze and the lagoon" },
    { name: "Ijede Waterfront", distanceKm: 8, note: "Riverside calm and fishing villages" },
    { name: "Ikorodu Town Hall", distanceKm: 3, note: "The heart of the old town" },
  ],
  "Festac Town": [
    { name: "Festac Trade Fair Complex", distanceKm: 3, note: "Exhibitions and the famous trade fair" },
    { name: "National Theatre", distanceKm: 6, note: "Iconic arts venue by the lagoon" },
    { name: "Mile 2", distanceKm: 4, note: "Markets and the Apapa corridor" },
  ],
  Magodo: [
    { name: "Magodo Green Belt", distanceKm: 2, note: "Leafy walks in the estates" },
    { name: "Ikeja City Mall", distanceKm: 5, note: "Shopping, cinema and food court" },
    { name: "Alausa Secretariat", distanceKm: 4, note: "Government offices and gardens" },
  ],
};

export function getAttractionsForCity(city: string): Attraction[] {
  return (
    ATTRACTIONS[city] ??
    ATTRACTIONS["Lagos"] ?? [
      { name: "City centre", distanceKm: 2, note: "Shops, food and local life" },
      { name: "Central park", distanceKm: 4, note: "Green space for walks" },
      { name: "Local market", distanceKm: 3, note: "Crafts, food and souvenirs" },
    ]
  );
}
