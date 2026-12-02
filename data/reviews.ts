import type { Review } from "@/types";

/**
 * DEMONSTRATION DATA — invented guest reviews for the RoomFinder
 * frontend demo. They are NOT real guests and NOT real reviews.
 */
export const reviews: Review[] = [
  // Lagos Continental Suites
  {
    id: 1,
    hotelSlug: "lagos-continental-suites",
    guestName: "Adaeze O.",
    country: "Nigeria",
    rating: 9,
    date: "2026-11-18",
    title: "Worth every naira",
    comment:
      "Beautiful rooms, spotless bathrooms and staff who genuinely care. The lagoon view from our room at sunset was something else. We will be back.",
  },
  {
    id: 2,
    hotelSlug: "lagos-continental-suites",
    guestName: "James M.",
    country: "United Kingdom",
    rating: 9,
    date: "2026-10-02",
    title: "Excellent base on the Island",
    comment:
      "Check-in was quick, the Wi-Fi was fast enough for video calls, and the restaurant served one of the best jollof rice dishes I had in Lagos.",
  },
  // Lekki Crest Hotel
  {
    id: 3,
    hotelSlug: "lekki-crest-hotel",
    guestName: "Tolu A.",
    country: "Nigeria",
    rating: 8,
    date: "2026-11-25",
    title: "Stylish and calm",
    comment:
      "The rooftop lounge is the highlight — great for an evening drink after a day at the beach. Rooms are bright and the beds are very comfortable.",
  },
  {
    id: 4,
    hotelSlug: "lekki-crest-hotel",
    guestName: "Sara K.",
    country: "Germany",
    rating: 9,
    date: "2026-09-14",
    title: "A hidden gem in Lekki",
    comment:
      "Small hotel, big heart. The staff remembered our names and our breakfast order by the second morning. That kind of care is rare.",
  },
  // Victoria Bay Residences
  {
    id: 5,
    hotelSlug: "victoria-bay-residences",
    guestName: "Chidi E.",
    country: "Nigeria",
    rating: 9,
    date: "2026-11-08",
    title: "Perfect for a family stay",
    comment:
      "We stayed a week with two kids. Having a kitchen and a living room made all the difference, and the pool kept the children happy every afternoon.",
  },
  {
    id: 6,
    hotelSlug: "victoria-bay-residences",
    guestName: "Fatima B.",
    country: "Nigeria",
    rating: 8,
    date: "2026-08-21",
    title: "Spacious and quiet",
    comment:
      "The apartment felt like a proper home, not a hotel room. Quiet at night, secure parking, and the gym is well equipped. Would stay again.",
  },
  // Ikeja Grand Hotel
  {
    id: 7,
    hotelSlug: "ikeja-grand-hotel",
    guestName: "Emeka N.",
    country: "Nigeria",
    rating: 8,
    date: "2026-11-30",
    title: "Solid business hotel",
    comment:
      "Close to the airport and the meeting rooms are well set up. Breakfast is good and the staff are quick to help. Reliable choice for work trips.",
  },
  {
    id: 8,
    hotelSlug: "ikeja-grand-hotel",
    guestName: "Grace W.",
    country: "Kenya",
    rating: 9,
    date: "2026-10-11",
    title: "Great value in Ikeja",
    comment:
      "I was in Lagos for a conference and this was ideal — short drive to the venue, strong Wi-Fi and a comfortable bed after long days.",
  },
  // Ikoyi Palms Hotel
  {
    id: 9,
    hotelSlug: "ikoyi-palms-hotel",
    guestName: "Ibrahim S.",
    country: "Nigeria",
    rating: 10,
    date: "2026-11-12",
    title: "The calmest stay in Lagos",
    comment:
      "The gardens are beautiful, the spa is excellent and dinner at the restaurant was outstanding. It felt like a proper retreat from the city.",
  },
  {
    id: 10,
    hotelSlug: "ikoyi-palms-hotel",
    guestName: "Laura P.",
    country: "United States",
    rating: 9,
    date: "2026-09-28",
    title: "Serene and elegant",
    comment:
      "Quiet rooms, lovely staff and a pool area that is perfect for relaxing. Ikoyi is a great neighbourhood and everywhere felt safe.",
  },
  // Ajah Lagoon Resort
  {
    id: 11,
    hotelSlug: "ajah-lagoon-resort",
    guestName: "Tamuno D.",
    country: "Nigeria",
    rating: 8,
    date: "2026-11-20",
    title: "Good location, good food",
    comment:
      "The restaurant is the star here — fresh fish and a lively atmosphere. Rooms are clean and the lagoon breeze in the evening is lovely.",
  },
  {
    id: 12,
    hotelSlug: "ajah-lagoon-resort",
    guestName: "David O.",
    country: "Nigeria",
    rating: 9,
    date: "2026-08-05",
    title: "Comfortable and breezy",
    comment:
      "Easy to reach from Lekki and the gardens are a nice place to unwind. The pool is clean and the rooms are quiet at night.",
  },
  // Surulere City Hotel
  {
    id: 13,
    hotelSlug: "surulere-city-hotel",
    guestName: "Ngozi U.",
    country: "Nigeria",
    rating: 9,
    date: "2026-11-15",
    title: "Honest value on the mainland",
    comment:
      "Clean rooms, good food and staff who treat you like family. Surulere is full of life and this hotel is right in the middle of it.",
  },
  {
    id: 14,
    hotelSlug: "surulere-city-hotel",
    guestName: "Peter A.",
    country: "Nigeria",
    rating: 8,
    date: "2026-10-19",
    title: "Great for a quick stay",
    comment:
      "Spacious rooms and a restaurant that serves proper local food. The price is fair and the staff go out of their way to help.",
  },
  // Yaba Heritage Inn
  {
    id: 15,
    hotelSlug: "yaba-heritage-inn",
    guestName: "Yetunde F.",
    country: "Nigeria",
    rating: 8,
    date: "2026-11-22",
    title: "Clean and great value",
    comment:
      "For the price, this is hard to beat in Lagos. Clean rooms, working air conditioning and a restaurant that serves good local food.",
  },
  {
    id: 16,
    hotelSlug: "yaba-heritage-inn",
    guestName: "Samuel O.",
    country: "Nigeria",
    rating: 8,
    date: "2026-10-06",
    title: "Good base for exploring",
    comment:
      "Yaba is a convenient area and the inn is easy to find. Staff were polite and the room was quiet enough for a good sleep.",
  },
  // Lekki Shoreline Apartments
  {
    id: 17,
    hotelSlug: "lekki-shoreline-apartments",
    guestName: "Chinwe M.",
    country: "Nigeria",
    rating: 8,
    date: "2026-11-27",
    title: "Modern and homely",
    comment:
      "The apartment felt like a small home — kitchen, sitting area and fast Wi-Fi. Perfect for a work trip that lasted a few days.",
  },
  {
    id: 18,
    hotelSlug: "lekki-shoreline-apartments",
    guestName: "Kofi A.",
    country: "Ghana",
    rating: 9,
    date: "2026-09-17",
    title: "Beachside comfort",
    comment:
      "I liked having my own kitchen and space, and the beach is a short walk away. The place is new, clean and the staff respond quickly.",
  },
  // Ikoyi Terrace Apartments
  {
    id: 19,
    hotelSlug: "ikoyi-terrace-apartments",
    guestName: "Ekaette I.",
    country: "Nigeria",
    rating: 9,
    date: "2026-11-02",
    title: "Elegant and private",
    comment:
      "The living room is large, the kitchen is properly fitted and the whole place feels calm. Ikoyi is quiet at night and very secure.",
  },
  {
    id: 20,
    hotelSlug: "ikoyi-terrace-apartments",
    guestName: "Michael T.",
    country: "Ghana",
    rating: 8,
    date: "2026-09-09",
    title: "A proper home in Ikoyi",
    comment:
      "Spacious rooms, a lovely terrace and staff who check in without hovering. Ideal for a longer stay with family.",
  },
];

export function getReviewsForHotel(slug: string): Review[] {
  return reviews.filter((r) => r.hotelSlug === slug);
}
