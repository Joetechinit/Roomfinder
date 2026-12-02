import type { Article } from "@/types";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * DEMONSTRATION EDITORIAL CONTENT for the travel guide. Articles are
 * written by the RoomFinder travel team as general guidance — hotel
 * prices and property counts shown elsewhere on the site are demo data,
 * not real inventory.
 */
export const articles: Article[] = [
  {
    id: 1,
    slug: "best-hotels-in-lagos",
    title: "Best Hotels in Lagos: Where to Stay on the Island and Mainland",
    category: "City Guides",
    date: "28 November 2026",
    image: img("photo-1512453979798-5ea266f8880c"),
    excerpt:
      "From Victoria Island's five-star towers to Ikeja's smart business hotels — how to pick the right Lagos stay for your trip and budget.",
    readTime: "8 min read",
    author: "Adaeze Okafor",
    authorRole: "Travel Editor, RoomFinder",
    views: 18400,
    body: [
      {
        heading: "Victoria Island: the five-star strip",
        paragraphs: [
          "Victoria Island is where Lagos puts on its best suit. The hotels here are the tallest, the lobbies the grandest, and the lagoon views genuinely worth waking up for. If your trip is about business meetings, a special occasion, or simply treating yourself, this is the first place to look.",
          "Expect full-service stays: restaurants on site, gyms, pools, conference rooms and front desks that run around the clock. Prices sit at the top of the Lagos range, and they climb further in December, when the city fills up for Detty December. Book early for the festive season — the best rooms go first.",
        ],
        bullets: [
          "Best for: business trips, honeymoons, conferences, first-time visitors who want everything close by",
          "Getting around: ride-hailing is easy; allow extra time in evening traffic",
          "Budget guide: from around ₦150,000 per night for the top hotels",
        ],
      },
      {
        heading: "Lekki: beaches and boutique stays",
        paragraphs: [
          "Cross the bridge into Lekki and the pace changes. The hotels here are smaller, newer and more relaxed — boutique hotels, serviced apartments and shortlets near the beach. It is the right choice if your Lagos trip is about the beach, a wedding, or a long weekend with friends.",
          "Lekki Phase 1 is the sweet spot: close to the beach, restaurants and the toll gate into the Island. Further out towards Ajah and Sangotedo, prices drop and the stays get quieter, but you will spend more time in traffic getting anywhere.",
        ],
        bullets: [
          "Best for: beach weekends, weddings, longer stays, groups",
          "Watch out for: the Lekki toll gate queues at peak hours",
          "Budget guide: from around ₦60,000 per night for a good boutique stay",
        ],
      },
      {
        heading: "Ikeja: the practical mainland base",
        paragraphs: [
          "Ikeja does not try to impress you — it tries to be useful, and it succeeds. The GRA (Government Reserved Area) holds the mainland's best business hotels, the airport is a short drive away, and the prices are kinder than the Island's.",
          "If your meetings are on the mainland, or you have an early flight, staying in Ikeja saves you the daily Island–mainland commute, which can eat two hours each way. The hotels here tend to be solid four-star business properties with good Wi-Fi, meeting rooms and early breakfast.",
        ],
        bullets: [
          "Best for: business travellers, early flights, mainland meetings",
          "Budget guide: from around ₦55,000 per night for a good four-star stay",
        ],
      },
      {
        heading: "What to check before you book",
        paragraphs: [
          "A Lagos hotel is only as good as its generator. Ask — or check reviews — for three things before you pay: reliable power, water pressure, and security at the gate. The best hotels run on generator the moment the grid drops, and you will barely notice.",
          "Also confirm what is included. Some rates include breakfast and Wi-Fi; others charge separately. Check the cancellation terms too: many Lagos hotels offer free cancellation up to 48 hours before check-in, but festive-season rates are often non-refundable.",
        ],
        bullets: [
          "Power: does the hotel run a generator 24 hours?",
          "Water: hot water and good pressure, especially on upper floors",
          "Extras: breakfast, Wi-Fi, parking and airport shuttle — included or charged?",
          "Cancellation: free cancellation window, and whether festive rates differ",
        ],
      },
      {
        heading: "How much should you budget?",
        paragraphs: [
          "As a rough guide for a night in Lagos: a clean, comfortable budget stay runs from around ₦45,000; a good mid-range hotel from ₦80,000; and the top five-star properties from ₦150,000 and up. Serviced apartments often work out cheaper for families and stays longer than three nights, because you get a kitchen and living space.",
          "Prices move with the season. December and major conference weeks are the most expensive; January and the rainy-season months are usually the cheapest time to visit. If your dates are flexible, shifting by a week can save a real amount.",
        ],
      },
      {
        heading: "Our shortlist",
        paragraphs: [
          "If you want one name per area: on Victoria Island, look for a five-star stay with lagoon views and a spa; in Lekki, a boutique hotel near the beach with a rooftop lounge; in Ikeja, a four-star business hotel in the GRA with fast Wi-Fi and an early breakfast. Search RoomFinder for each area, compare the guest ratings, and read the most recent reviews — in Lagos, a hotel's last three months tell you more than its star rating.",
        ],
      },
    ],
  },
  {
    id: 2,
    slug: "affordable-hotels-in-lekki",
    title: "Affordable Hotels in Lekki That Still Feel Premium",
    category: "Budget Travel",
    date: "24 November 2026",
    image: img("photo-1537996194471-e657df975ab4"),
    excerpt:
      "Good stays near Lekki's beaches don't have to break the bank. Here are the smart picks for comfort, safety and value.",
    readTime: "6 min read",
    author: "Chinedu Eze",
    authorRole: "Travel Writer, RoomFinder",
    views: 12900,
    body: [
      {
        heading: "Why Lekki costs what it costs",
        paragraphs: [
          "Lekki is Lagos at its most desirable — beaches, new estates, restaurants and nightlife — and the hotels know it. But 'expensive area' does not mean every stay is expensive. The trick is knowing where the value hides: smaller boutique hotels and well-run shortlets, a few streets back from the beach, often cost half what the big names charge.",
          "The other thing that shapes Lekki prices is the weekend. Friday and Saturday nights run noticeably higher than Sunday to Thursday, because the beach crowd comes in. If your trip can run midweek, you will pay less for the same room.",
        ],
      },
      {
        heading: "The sweet spot: ₦45,000–₦90,000 a night",
        paragraphs: [
          "In this range you can get a clean, modern room with air conditioning, a proper bathroom, fast Wi-Fi and a generator that actually runs. The hotels here are usually smaller — twenty to forty rooms — which means the staff know your name by the second day.",
          "What you give up at this price is mostly scale: no grand lobby, no spa, maybe a smaller pool or none at all. What you keep is what actually matters for a good night's sleep — comfort, safety, power and hot water.",
        ],
        bullets: [
          "Expect: AC, Wi-Fi, generator, hot water, secure parking",
          "Don't expect: a spa, a large pool, or a 24-hour buffet",
          "Ask before booking: is breakfast included, and is there a power backup?",
        ],
      },
      {
        heading: "Shortlets vs hotels",
        paragraphs: [
          "Lekki has one of the biggest shortlet markets in Nigeria, and for groups and families they often beat hotels on value. A two-bedroom apartment with a kitchen can cost less than two hotel rooms, and you get a living room to actually relax in.",
          "The trade-off is service. A hotel gives you a front desk, daily cleaning and someone to call at 2am. A shortlet gives you space and a kitchen. For a weekend with friends, take the shortlet. For a short business trip, take the hotel.",
        ],
      },
      {
        heading: "How to spot real value",
        paragraphs: [
          "A cheap room is not a good deal if the Wi-Fi drops, the water runs cold, or the generator sleeps at night. Before you book, read the most recent guest reviews and look for the same words coming up again and again — 'clean', 'quiet', 'power' and 'helpful staff' are the ones that matter.",
          "Check the location on a map, too. A hotel that says 'Lekki' might be a forty-minute drive from the beach. Lekki Phase 1 and Admiralty Way are the central, walkable areas; further out, budget for ride-hailing on every trip.",
        ],
        bullets: [
          "Read reviews from the last 3 months, not the oldest ones",
          "Confirm the exact area on a map — 'Lekki' covers a very large place",
          "Add up the extras: breakfast, Wi-Fi and parking are not always included",
        ],
      },
      {
        heading: "Saving without cutting corners",
        paragraphs: [
          "Three moves that reliably cut the price: book midweek instead of Friday–Saturday, book at least two weeks ahead, and use a promo code at checkout — RoomFinder runs deals on Lekki stays most months. And if you are staying more than three nights, message the hotel and ask for a weekly rate; many smaller hotels will quietly offer one.",
        ],
      },
    ],
  },
  {
    id: 3,
    slug: "where-to-stay-in-abuja",
    title: "Where to Stay in Abuja: Maitama, Wuse 2 and Garki Compared",
    category: "City Guides",
    date: "19 November 2026",
    image: img("photo-1525625293386-3f8f99389edd"),
    excerpt:
      "Each Abuja district has its own rhythm. We compare the three most popular areas so you can book with confidence.",
    readTime: "7 min read",
    author: "Fatima Bello",
    authorRole: "Travel Editor, RoomFinder",
    views: 11200,
    body: [
      {
        heading: "Maitama: quiet and polished",
        paragraphs: [
          "Maitama is Abuja at its calmest — wide streets, embassies, manicured gardens and the city's finest hotels. It is the district for diplomats, senior officials and anyone who wants a quiet night after a long day.",
          "The hotels here are the most expensive in the capital, and the most polished: landscaped grounds, spas, fine dining and staff who have done this for years. If your budget stretches, Maitama is the most comfortable place to stay in Abuja. If it doesn't, you can still enjoy it by day and sleep elsewhere.",
        ],
        bullets: [
          "Best for: diplomats, executives, honeymoons, quiet luxury",
          "Budget guide: from around ₦150,000 per night at the top hotels",
        ],
      },
      {
        heading: "Wuse 2: the lively middle",
        paragraphs: [
          "Wuse 2 is where Abuja goes out. Restaurants, lounges, shops and hotels sit side by side, and the district stays awake long after Maitama has gone to bed. The hotels here range from smart business properties to stylish boutiques, and the prices sit in the middle of the Abuja range.",
          "This is the best all-rounder for a first visit: you can walk to dinner, the ride to most meetings is short, and there is always somewhere to eat at 9pm. The only downside is the noise — ask for a room away from the street if you are a light sleeper.",
        ],
        bullets: [
          "Best for: first-time visitors, food lovers, business travellers who want nightlife nearby",
          "Budget guide: from around ₦70,000 per night for a good stay",
        ],
      },
      {
        heading: "Garki: value and convenience",
        paragraphs: [
          "Garki is the capital's practical heart — government offices, markets and some of the best-value hotels in the city. It is less glamorous than Maitama and less lively than Wuse 2, but the rooms are comfortable, the prices are fair, and you are never far from anywhere that matters.",
          "For longer stays and tighter budgets, Garki is the smart choice. Many hotels here offer weekly rates, and the area has good local restaurants where a proper meal costs far less than in the hotel dining rooms of Maitama.",
        ],
        bullets: [
          "Best for: longer stays, government business, value seekers",
          "Budget guide: from around ₦50,000 per night for a good stay",
        ],
      },
      {
        heading: "Getting around Abuja",
        paragraphs: [
          "Abuja is a driving city. The roads are wide and the traffic is far lighter than Lagos, but the districts are spread out, so you will want a car or ride-hailing for most trips. Most hotels can arrange a trusted driver for the day — worth it if you have several meetings.",
          "The airport sits about 40 minutes from the city centre, longer in the evening. If you have an early flight, stay somewhere with an airport shuttle or book your ride the night before.",
        ],
      },
      {
        heading: "Which area fits your trip?",
        paragraphs: [
          "Choose Maitama if quiet and polish matter most and the budget allows. Choose Wuse 2 if you want to walk to dinner and be in the middle of things. Choose Garki if you are staying a while, watching the budget, or spending your days in government offices. Whichever you pick, compare guest ratings on RoomFinder and read the newest reviews — in Abuja, the difference between a good stay and a great one is usually the staff.",
        ],
      },
    ],
  },
  {
    id: 4,
    slug: "best-weekend-getaways-in-nigeria",
    title: "Best Weekend Getaways in Nigeria for a Quick Reset",
    category: "Weekend Escapes",
    date: "14 November 2026",
    image: img("photo-1507525428034-b723cf961d3e"),
    excerpt:
      "Beaches, hills, resorts and quiet towns — six short trips from Lagos and Abuja that feel like a real holiday.",
    readTime: "9 min read",
    author: "Adaeze Okafor",
    authorRole: "Travel Editor, RoomFinder",
    views: 15800,
    body: [
      {
        heading: "Lekki and the Lagos beaches",
        paragraphs: [
          "The easiest reset of all: leave the Island on a Friday evening, check into a beachside hotel in Lekki, and let the Atlantic do the work. The private beaches are clean and calm, the seafood is fresh, and by Saturday morning you will wonder why you don't do this every month.",
          "Book a hotel with a pool as well as beach access, so a rainy hour doesn't ruin the day. And leave early on Sunday — the toll-gate traffic back into the city builds up fast after noon.",
        ],
      },
      {
        heading: "Obudu and the Cross River hills",
        paragraphs: [
          "For a proper escape, the Obudu mountain resort in Cross River is Nigeria's classic weekend away: cool air, mountain views, a cable car and a canopy walkway. It is a flight to Calabar plus a drive, so this one needs a full weekend — leave Friday, return Sunday evening.",
          "Pack a light jacket. The mountain air is genuinely cool, especially in the mornings, and it surprises everyone who expects Cross River heat.",
        ],
      },
      {
        heading: "Erin-Ijesha waterfalls and Osun",
        paragraphs: [
          "Erin-Ijesha's seven-tiered waterfall is one of the most beautiful short hikes in Nigeria, and it makes a perfect Saturday. Stay in Osogbo or Ilesa the night before, start early, wear proper shoes, and climb as many tiers as your legs allow — the top pools are the reward.",
          "The towns around the falls are quiet and affordable, and the food is excellent. It is a gentle, low-cost weekend that still feels like an adventure.",
        ],
      },
      {
        heading: "Abeokuta's rocks and heritage",
        paragraphs: [
          "Olumo Rock is the centrepiece, but Abeokuta rewards a full weekend: the rock itself, the old city, the markets, and the famous adire cloth. Stay in the city centre and you can walk to most of it.",
          "It is also one of the easiest getaways from Lagos — a comfortable drive, no flight needed, and hotels that cost far less than the Island for the same comfort.",
        ],
      },
      {
        heading: "Calabar: festivals and the marina",
        paragraphs: [
          "Calabar is the friendliest city in Nigeria, and it shows in the hotels: warm staff, good food, and rooms with river views at the marina resort. Outside festival season it is calm and affordable; in December, during the carnival, book weeks ahead and expect festive prices.",
          "The marina resort area is the best base — waterfront, walkable, and close to the city's restaurants.",
        ],
      },
      {
        heading: "How to plan a two-day trip",
        paragraphs: [
          "The formula that works: book the hotel first, then the transport. Friday departures are the busiest, so leave as early as you can. Pack light, carry cash as well as a card, and keep Sunday evening free for the journey home — the worst part of any Nigerian weekend trip is a rushed return.",
        ],
        bullets: [
          "Book the hotel before transport — good rooms go first",
          "Leave Friday morning if you can; Friday evening traffic is the worst",
          "Carry cash: not every small town spot takes cards",
          "Check the hotel's power and water in reviews before you pay",
        ],
      },
    ],
  },
  {
    id: 5,
    slug: "things-to-know-before-booking-a-hotel",
    title: "Things to Know Before Booking a Hotel in Nigeria",
    category: "Travel Tips",
    date: "9 November 2026",
    image: img("photo-1590490360182-c33d57733427"),
    excerpt:
      "Check-in times, deposits, power, location and cancellation terms — the small print that saves you surprises at the front desk.",
    readTime: "5 min read",
    author: "Chinedu Eze",
    authorRole: "Travel Writer, RoomFinder",
    views: 22100,
    body: [
      {
        heading: "Check-in and check-out times",
        paragraphs: [
          "Most Nigerian hotels check you in from 12 noon and ask you to check out by 12 noon. Arrive at 8am after a night flight and your room may not be ready — the hotel will usually store your bags and let you use the lobby and restaurant while you wait.",
          "Need an early check-in or a late check-out? Ask when you book, not when you arrive. Many hotels will hold the room for you for a small fee, or free if the night before was quiet.",
        ],
      },
      {
        heading: "Deposits and payment",
        paragraphs: [
          "Some hotels ask for a deposit at check-in — usually one night's rate — refundable when you leave. Others take a card impression. Paying by bank transfer is common, and many hotels now accept Paystack and Flutterwave links before arrival.",
          "If the rate says 'pay at hotel', confirm the exact amount in naira before you travel. And keep your booking reference and payment receipt on your phone — they settle most front-desk arguments in seconds.",
        ],
      },
      {
        heading: "Power, water and Wi-Fi",
        paragraphs: [
          "These three decide whether a stay feels premium or painful. Before you book, check recent reviews for the words 'power', 'water' and 'Wi-Fi' — and believe the bad reviews more than the good ones. A hotel that runs its generator around the clock will say so proudly; one that doesn't will stay quiet about it.",
          "If you need to work, ask the hotel directly about Wi-Fi speed and whether it reaches the rooms or only the lobby. For video calls, a hotel with fibre and an inverter is worth paying extra for.",
        ],
        bullets: [
          "Power: does the generator run 24 hours, or only at night?",
          "Water: hot water and pressure, especially on upper floors",
          "Wi-Fi: in the rooms, or lobby only — and is it fast enough for video calls?",
        ],
      },
      {
        heading: "Location beats price",
        paragraphs: [
          "A cheaper hotel an hour from your meetings is not cheaper — it costs you two hours a day and a fortune in ride-hailing. In Lagos especially, always check the hotel on a map against where you actually need to be, and ask the hotel how long the drive takes at 8am.",
          "Staying close also matters for safety at night. A hotel in a well-lit, busy area with a secure gate is worth more than a slightly cheaper room down a dark street.",
        ],
      },
      {
        heading: "Cancellation terms — read them first",
        paragraphs: [
          "Free cancellation usually ends 48 hours before check-in, but festive-season and promo rates are often non-refundable. If your plans might change, pay a little more for a flexible rate — it is cheaper than losing the whole booking.",
          "On RoomFinder, the cancellation terms are shown on the hotel page before you confirm. If they are not clear, message the hotel before you pay.",
        ],
      },
      {
        heading: "At the front desk",
        paragraphs: [
          "Bring a valid ID — hotels are required to record it. If you booked for someone else, make sure their name is on the booking, or the hotel may not release the room. And when you check in, ask about anything that isn't obvious: breakfast hours, pool hours, whether the restaurant is open late, and the Wi-Fi password. The best stays start with the questions you ask in the first five minutes.",
        ],
      },
    ],
  },
  {
    id: 6,
    slug: "best-hotels-in-port-harcourt",
    title: "Best Hotels in Port Harcourt for Business and Leisure",
    category: "City Guides",
    date: "3 November 2026",
    image: img("photo-1544551763-46a013bb70d5"),
    excerpt:
      "Old GRA, New GRA and beyond — the most comfortable stays in the Garden City, from business hotels to riverside resorts.",
    readTime: "7 min read",
    author: "Fatima Bello",
    authorRole: "Travel Editor, RoomFinder",
    views: 9700,
    body: [
      {
        heading: "Old GRA: the classic choice",
        paragraphs: [
          "Old GRA is where Port Harcourt's grand hotels live — tree-lined streets, established properties and the city's best-known restaurants. It is the first choice for most visitors, and the hotels here have been serving oil-company guests for decades, so the service is polished and the standards are high.",
          "Rooms here are comfortable rather than flashy, and the real value is the location: you are close to the business district, the waterfront and the city's best dining, without needing a car for every meal.",
        ],
        bullets: [
          "Best for: first-time visitors, business trips, classic comfort",
          "Budget guide: from around ₦70,000 per night for a good stay",
        ],
      },
      {
        heading: "New GRA: modern and central",
        paragraphs: [
          "New GRA is the city's newer, more modern quarter — wider roads, newer hotels and a growing number of restaurants and lounges. The hotels here tend to be more contemporary in design, with better gyms and pools, and the prices are competitive with Old GRA.",
          "If you like your hotels new and your evenings lively, stay here. If you prefer old-school service and tree-lined calm, stay in Old GRA. You can't really go wrong with either.",
        ],
      },
      {
        heading: "Riverside and resort stays",
        paragraphs: [
          "For a slower pace, the riverside resorts on the edge of the city offer something the GRAs can't: water views, gardens and space. They suit weekends and family trips better than business, and the drive into town is short outside rush hour.",
          "These stays are also the best value in the city for what you get — a resort room with a pool and gardens often costs less than a standard room in Old GRA.",
        ],
      },
      {
        heading: "Business travel in Port Harcourt",
        paragraphs: [
          "Port Harcourt runs on the energy industry, and the hotels know it. During major industry events and conferences, the good hotels fill up fast and prices rise — book at least two weeks ahead if your trip falls in a busy period.",
          "Look for hotels with proper conference rooms, reliable Wi-Fi and an early breakfast if you have 7am starts. And confirm the airport transfer in advance: the airport is about 45 minutes from the GRA areas, and a pre-booked car beats hunting for a ride at arrivals.",
        ],
      },
      {
        heading: "What to expect on price",
        paragraphs: [
          "A good night in Port Harcourt runs from around ₦45,000 for a clean budget stay, ₦70,000–₦100,000 for a comfortable four-star hotel, and ₦120,000 and up for the top properties. As always, compare guest ratings on RoomFinder and read the newest reviews — in this city, the hotels that look after their guests are the ones people return to.",
        ],
      },
    ],
  },
];

/** Most-read articles, ordered by demo read counts. */
export function getPopularArticles(
  all: Article[],
  count = 4,
  excludeSlug?: string
): Article[] {
  return [...all]
    .filter((a) => a.slug !== excludeSlug)
    .sort((a, b) => b.views - a.views)
    .slice(0, count);
}

/** Find an article by slug. */
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
