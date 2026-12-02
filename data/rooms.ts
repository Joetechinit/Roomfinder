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
  Abuja: [
    { name: "Aso Rock", distanceKm: 6, note: "Iconic rock formation and views" },
    { name: "Millennium Park", distanceKm: 4, note: "The capital's largest green space" },
    { name: "National Mosque", distanceKm: 3, note: "One of Abuja's landmarks" },
    { name: "Arts & Crafts Village", distanceKm: 5, note: "Local crafts and souvenirs" },
  ],
  "Port Harcourt": [
    { name: "Port Harcourt Tourist Beach", distanceKm: 6, note: "Riverside beach and events" },
    { name: "Isaac Boro Park", distanceKm: 3, note: "Gardens and memorial" },
    { name: "Rivers State Museum", distanceKm: 5, note: "Local history and culture" },
  ],
  Enugu: [
    { name: "Ngwo Pine Forest", distanceKm: 9, note: "Pine trees, caves and a waterfall" },
    { name: "Miliken Hill", distanceKm: 7, note: "Panoramic views of the city" },
    { name: "National Museum Enugu", distanceKm: 4, note: "Igbo history and artefacts" },
  ],
  Calabar: [
    { name: "Marina Resort", distanceKm: 2, note: "Waterfront rides and cinema" },
    { name: "Tinapa Resort", distanceKm: 8, note: "Business and leisure resort" },
    { name: "Cross River National Park", distanceKm: 25, note: "Rainforest and wildlife" },
  ],
  Ibadan: [
    { name: "Cocoa House", distanceKm: 5, note: "Historic high-rise and museum" },
    { name: "University of Ibadan Zoo", distanceKm: 6, note: "Family-friendly wildlife park" },
    { name: "Bower's Tower", distanceKm: 7, note: "Hilltop views over Ibadan" },
  ],
  Owerri: [
    { name: "Mbari Cultural Centre", distanceKm: 4, note: "Igbo art and open-air museum" },
    { name: "Oguta Lake", distanceKm: 25, note: "Blue lake and boat rides" },
    { name: "Dan Anyiam Stadium", distanceKm: 3, note: "Sports and events venue" },
  ],
  Uyo: [
    { name: "Ibom Plaza", distanceKm: 3, note: "City centre square and events" },
    { name: "National Museum Uyo", distanceKm: 5, note: "Local history and crafts" },
    { name: "Ibeno Beach", distanceKm: 30, note: "Long sandy Atlantic beach" },
  ],
};

export function getAttractionsForCity(city: string): Attraction[] {
  return (
    ATTRACTIONS[city] ?? [
      { name: "City centre", distanceKm: 2, note: "Shops, food and local life" },
      { name: "Central park", distanceKm: 4, note: "Green space for walks" },
      { name: "Local market", distanceKm: 3, note: "Crafts, food and souvenirs" },
    ]
  );
}
