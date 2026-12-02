import type { Destination, Hotel } from "@/types";
import { hotels } from "@/data/hotels";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * DEMONSTRATION DATA — property counts are illustrative examples,
 * not real inventory figures. Destination write-ups are general
 * travel guidance from the RoomFinder team.
 */
export const destinations: Destination[] = [
  {
    id: 1,
    slug: "lagos",
    name: "Lagos",
    tagline: "Nigeria's buzzing commercial capital",
    image: img("photo-1477959858617-67f85cf4f1df"),
    propertiesCount: 1240,
    intro:
      "Lagos is Nigeria at full volume — Africa's largest city, its commercial heart, and a place where the beach, the boardroom and the party never sleep. Stay on the Island for the hotels and the lagoon, or on the mainland for the markets, the history and the real Lagos.",
    neighbourhoods: [
      { name: "Victoria Island", note: "Five-star hotels, offices and lagoon views — the city's polished face." },
      { name: "Lekki", note: "Beaches, boutiques and nightlife — the weekend side of Lagos." },
      { name: "Ikeja", note: "The airport, GRA hotels and the mainland's business base." },
      { name: "Ikoyi", note: "Quiet, leafy and residential — Lagos at its most refined." },
    ],
    bestTime: "November to March is the dry season — warm, sunny and festive, with December at its busiest and priciest. The rainy season (June to September) is quieter and cheaper.",
    gettingThere: "Fly into Murtala Muhammed International Airport (LOS). The Island is 45–90 minutes from the airport depending on traffic; book an airport transfer or ride-hailing in advance.",
    gettingAround: "Ride-hailing is the easiest way to move. Allow generous time for traffic, especially the Island–mainland bridges at rush hour.",
  },
  {
    id: 2,
    slug: "abuja",
    name: "Abuja",
    tagline: "The calm, green federal capital",
    image: img("photo-1480714378408-67cf0d13bc1b"),
    propertiesCount: 860,
    intro:
      "Abuja is the opposite of Lagos — wide roads, green hills, calm streets and some of the best hotels in the country. The capital is built for business and diplomacy, but its gardens, markets and views make it a fine place to slow down too.",
    neighbourhoods: [
      { name: "Maitama", note: "Embassies, fine hotels and the quietest streets in the capital." },
      { name: "Wuse 2", note: "Restaurants, lounges and hotels — the lively heart of the city." },
      { name: "Garki", note: "Government offices and the best-value hotels in central Abuja." },
      { name: "Asokoro", note: "Hillside views and the presidential district — calm and exclusive." },
    ],
    bestTime: "October to March is dry and pleasant. The harmattan months (December–January) bring hazy mornings and cool evenings.",
    gettingThere: "Fly into Nnamdi Azikiwe International Airport (ABV), about 40 minutes from the city centre. Most hotels offer an airport shuttle — ask when you book.",
    gettingAround: "Ride-hailing and hotel cars are the norm. Traffic is light by Nigerian standards and the roads are wide and well kept.",
  },
  {
    id: 3,
    slug: "port-harcourt",
    name: "Port Harcourt",
    tagline: "The Garden City of the Niger Delta",
    image: img("photo-1449824913935-59a10b8d2000"),
    propertiesCount: 540,
    intro:
      "Port Harcourt is the energy capital of Nigeria — a working city with a warm side. Tree-lined GRAs, riverside resorts, and some of the friendliest hotel staff in the country make it an easy place to stay, whether you are here for business or a weekend by the water.",
    neighbourhoods: [
      { name: "Old GRA", note: "The classic hotel quarter — grand properties, old trees and fine dining." },
      { name: "New GRA", note: "Modern hotels, wider roads and the city's newer restaurants." },
      { name: "Trans Amadi", note: "The industrial and business belt, close to the ports." },
      { name: "Rumuola", note: "Busy, central and convenient for moving around the city." },
    ],
    bestTime: "November to February is the driest and most comfortable. The rainy season (June–September) brings heavy downpours — pack accordingly.",
    gettingThere: "Fly into Port Harcourt International Airport (PHC), about 45 minutes from the GRA areas. Pre-book a car — the airport is outside the city.",
    gettingAround: "Ride-hailing works well in the GRA areas. Allow extra time in the evening rush, especially around the bridges.",
  },
  {
    id: 4,
    slug: "enugu",
    name: "Enugu",
    tagline: "The cool hills of the Coal City",
    image: img("photo-1470071459604-3b5ec3a7fe05"),
    propertiesCount: 320,
    intro:
      "Enugu is the gentle surprise of Nigerian travel — cool air, green hills, and a city that moves at a human pace. The Coal City is the gateway to the East, with hillside resorts, quiet streets and some of the best-value hotels in the country.",
    neighbourhoods: [
      { name: "Independence Layout", note: "The smartest quarter — resorts, gardens and the city's best hotels." },
      { name: "GRA", note: "Quiet, leafy streets and comfortable mid-range stays." },
      { name: "New Haven", note: "Central and lively, close to the markets and restaurants." },
      { name: "Thinkers Corner", note: "The university side — affordable stays and a young, buzzing feel." },
    ],
    bestTime: "November to February is dry and cool — the hills are at their best. The rainy season is green and lush, and prices dip.",
    gettingThere: "Fly into Akanu Ibiam International Airport (ENU), about 25 minutes from the city centre. By road, Enugu is about 4–5 hours from Onitsha and 6 hours from Lagos.",
    gettingAround: "Taxis and ride-hailing cover the city easily. Distances are short and traffic is light.",
  },
  {
    id: 5,
    slug: "calabar",
    name: "Calabar",
    tagline: "Festivals, rivers and warm smiles",
    image: img("photo-1507525428034-b723cf961d3e"),
    propertiesCount: 210,
    intro:
      "Calabar is famous for two things: the friendliest people in Nigeria and the biggest street party in Africa. Outside carnival season it is a calm riverside city of marina resorts, good food and warm welcomes — and one of the most affordable places to stay well.",
    neighbourhoods: [
      { name: "Marina Resort Area", note: "Waterfront hotels, river views and the best base for visitors." },
      { name: "Calabar Municipality", note: "The city centre — markets, restaurants and mid-range hotels." },
      { name: "State Housing", note: "Quiet residential streets with comfortable guest houses." },
      { name: "8 Miles", note: "The gateway into the city, with budget stays and easy road access." },
    ],
    bestTime: "December is carnival season — book weeks ahead and expect festive prices. The rest of the year is calm, warm and great value.",
    gettingThere: "Fly into Margaret Ekpo International Airport (CBQ), about 20 minutes from the marina. By road, Calabar is about 4–5 hours from Uyo.",
    gettingAround: "Taxis and keke (tricycles) are everywhere. The marina area is walkable in the evenings.",
  },
  {
    id: 6,
    slug: "ibadan",
    name: "Ibadan",
    tagline: "History and hills in the South-West",
    image: img("photo-1444723121867-7a241cacace9"),
    propertiesCount: 380,
    intro:
      "Ibadan is one of Africa's largest cities and one of its oldest — a city of hills, history and the famous brown roofs. It is also one of the best-value places to stay in the South-West, with comfortable hotels at prices that make Lagos travellers smile.",
    neighbourhoods: [
      { name: "Bodija", note: "The smartest quarter — good hotels, restaurants and the university nearby." },
      { name: "Ring Road", note: "Central and busy, with budget hotels and easy transport links." },
      { name: "Jericho", note: "Quiet and residential, with comfortable mid-range stays." },
      { name: "Oluyole Estate", note: "The industrial and business side, with modern hotels." },
    ],
    bestTime: "October to March is dry and pleasant for exploring the hills. The city is a year-round destination — prices stay fair in every season.",
    gettingThere: "By road from Lagos (about 2 hours on the expressway) or by the Lagos–Ibadan rail line. Ibadan's own airport serves a small number of domestic flights.",
    gettingAround: "Taxis and ride-hailing cover the city. The hills make some walks steep — take a car to the viewpoints.",
  },
  {
    id: 7,
    slug: "owerri",
    name: "Owerri",
    tagline: "The entertainment heart of the East",
    image: img("photo-1514565131-fce0801e5785"),
    propertiesCount: 260,
    intro:
      "Owerri is the East's party city — hotels, lounges and nightlife that run late, with a relaxed daytime pace. It is also one of the best bases for exploring the South-East, with modern shortlets and hotels at friendly prices.",
    neighbourhoods: [
      { name: "New Owerri", note: "Modern hotels and shortlets — the best base for visitors." },
      { name: "Ikenegbu Layout", note: "The hotel strip — lively, central and full of options." },
      { name: "World Bank Housing", note: "Quiet residential streets with comfortable guest houses." },
      { name: "Aladinma", note: "The old city — markets, local food and budget stays." },
    ],
    bestTime: "November to February is dry and comfortable. December is the liveliest month, when the city fills with returnees — book early.",
    gettingThere: "Fly into Sam Mbakwe Airport (QOW), about 30 minutes from the city. By road, Owerri is about 1.5 hours from Onitsha and 2 hours from Enugu.",
    gettingAround: "Taxis and keke are everywhere and cheap. Most hotels are a short ride from the nightlife areas.",
  },
  {
    id: 8,
    slug: "uyo",
    name: "Uyo",
    tagline: "Clean streets and quiet comfort",
    image: img("photo-1519046904884-53103b34b206"),
    propertiesCount: 180,
    intro:
      "Uyo is one of Nigeria's cleanest and calmest cities — wide streets, good roads, and hotels that offer real comfort at gentle prices. It is the quiet base for exploring Akwa Ibom's beaches, and a favourite for conferences and retreats.",
    neighbourhoods: [
      { name: "Ewet Housing", note: "The smartest quarter — the best hotels and the city's finest dining." },
      { name: "Shelter Afrique", note: "Modern estates with comfortable mid-range stays." },
      { name: "Osongama Estate", note: "Quiet and residential, close to the stadium." },
      { name: "Udo Udoma Avenue", note: "The commercial strip — hotels, banks and restaurants." },
    ],
    bestTime: "October to March is dry and pleasant. The city stays calm year-round, and prices are steady in every season.",
    gettingThere: "Fly into Victor Attah International Airport (QUO), about 20 minutes from the city centre. By road, Uyo is about 1.5 hours from Calabar.",
    gettingAround: "Taxis and keke cover the city cheaply. The roads are good and traffic is light.",
  },
];

/** Cities that count as "Lagos" for hotel matching on the Lagos page. */
const LAGOS_AREA_CITIES = ["Lagos", "Lekki", "Victoria Island", "Ikeja"];

/**
 * Hotels to feature on a destination landing page: hotels in that
 * city first (for Lagos, the whole Lagos area), topped up with the
 * highest-rated hotels elsewhere so every destination shows at
 * least three stays. Demo data only.
 */
export function getDestinationHotels(slug: string, count = 4): Hotel[] {
  const inCity = hotels.filter((h) =>
    slug === "lagos"
      ? LAGOS_AREA_CITIES.includes(h.city)
      : h.city.toLowerCase() === slug.replace("-", " ")
  );
  const rest = hotels
    .filter((h) => !inCity.includes(h))
    .sort((a, b) => b.rating - a.rating);
  return [...inCity, ...rest].slice(0, count);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
