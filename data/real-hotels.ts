import type { Hotel } from "@/types";

/**
 * The real Lagos hotels on RoomFinder — batch 1 (researched 4 Dec 2026,
 * docs/lagos-batch-1-research.md) plus batch 2 (researched 5 Dec 2026,
 * docs/lagos-batch-2-research.md: 15 more hotels + the first 10
 * apartments). These are the directory listings:
 * every property here is UNCLAIMED until its owner claims it and the
 * RoomFinder team verifies it in person; only then does it appear at
 * the top of the site as bookable.
 *
 * Every fact below comes from the research file. No sentences were
 * copied from any source. Prices are INDICATIVE ("from ₦…") and must
 * be re-checked before launch — sources disagree by 2–3×.
 *
 * HARD RULES honoured here (see the research file, Part C):
 * - De Phantom hall day rates are JOEL'S figures (Tonia ₦1,800,000,
 *   Stephanie ₦1,500,000 — confirmed by Joel 4 Dec 2026; the figures
 *   on the hotel's own site, ₦1,500,000 / ₦1,200,000, are wrong).
 *   Hall capacities (Tonia 250, Stephanie up to 150) are CONFIRMED —
 *   Joel's own figures, Oct/Nov 2026.
 * - Official spelling "Stephanie" (not "Stephinie"). Contact is
 *   booking@ / support@dephantomhotelgroup.com — never reservation@.
 * - No star rating shown for Sheraton (disputed), Ikate (unverified),
 *   Rockview (listing consensus only) or De Phantom Chevron
 *   (aggregator consensus only) — starsConfirmed: false hides them.
 * - No swimming pool listed for Rockview (conflicting evidence).
 * - Ibis address is 75 Toyin Street (Accor authoritative).
 * - Images are official hotel URLs only. Hotels without a verified
 *   direct image URL carry imageMissing: true and get a clean
 *   placeholder — never an aggregator photo, never another hotel's photo.
 */

const PRICE_NOTE =
  "Prices are indicative and change by date and room type — confirm the current rate with the hotel before you book.";

export const realHotels: Hotel[] = [
  {
    id: 1001,
    slug: "eko-hotels-and-suites",
    name: "Eko Hotels & Suites",
    city: "Lagos",
    area: "Victoria Island",
    address: "Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 225000,
    image:
      "https://www.ekohotels.com/assets/img/eko-hotel.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Spa",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Eko Hotels & Suites is one of the largest hotel complexes in Lagos, spread across four wings — Eko Hotel, Eko Suites, Eko Gardens and Eko Signature — on Adetokunbo Ademola Street in Victoria Island. The property overlooks Eko Atlantic City and the Atlantic Ocean, about ten minutes from the city centre and around forty-five minutes from the airport, and it has long been one of the city's best-known venues for concerts, international conferences and large events, anchored by the Eko Convention Centre. Rooms run from Classic Superior and Atlantic Superior rooms through Classic, Diplomatic and Presidential Suites, with the 88 large suites of Eko Suites set in the quietest part of the grounds. Dining is a major part of the stay: the rooftop Sky Restaurant sits in the penthouse, Lagoon Breeze serves by the pool, and the property also holds Kuramo Sports Café, the Lagos Irish Pub, RED Chinese Restaurant & Lounge and the Afro-centric Atarodo. Facilities include an outdoor swimming pool, a gym with sauna, a floodlit tennis court, a spa and salon, free high-speed Wi-Fi, a business centre and 24-hour room service. Victoria Island itself is Lagos's main business and leisure district, with corporate offices, banks, restaurants and nightlife close by, and Bar Beach is nearby.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-7K2Q9X",
    phone: "+234 201 2772700",
    email: "reservation@ekohotels.com",
    website: "https://www.ekohotels.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Eko Hotels & Suites, Victoria Island, Lagos",
    metaDescription:
      "Eko Hotels & Suites on Victoria Island — four wings, the Eko Convention Centre, rooftop Sky Restaurant and a lagoon-side pool. From ₦225,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel stands on Adetokunbo Ademola Street in Victoria Island, with Eko Atlantic City and the Atlantic Ocean on its doorstep and Bar Beach nearby. Victoria Island is Lagos's main business and leisure district — corporate offices, banks, restaurants and nightlife are all close by — so the hotel works as a base for business travellers and event attendees alike.",
          "The hotel's own site puts it about ten minutes from the city centre and around forty-five minutes from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "The property is made up of four wings: Eko Hotel, Eko Suites, Eko Gardens and Eko Signature. Room types run from Classic Superior and Atlantic Superior rooms through Classic, Diplomatic and Presidential Suites, and the 88 large suites of Eko Suites sit in the quietest part of the grounds.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Dining is a major feature. The rooftop Sky Restaurant sits in the penthouse, Lagoon Breeze serves by the pool, and the property also holds Kuramo Sports Café, the Lagos Irish Pub, RED Chinese Restaurant & Lounge and the Afro-centric Atarodo.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor swimming pool, a gym with sauna, a floodlit tennis court, a spa and salon with a nail studio, free high-speed Wi-Fi, a business centre and 24-hour room service. The Eko Convention Centre anchors the hotel's conference and events business, and pool passes are sold on site. The Hakuna Matata inflatable theme park sits nearby in Eko Atlantic City.",
        ],
      },
    ],
  },
  {
    id: 1002,
    slug: "radisson-blu-anchorage-hotel",
    name: "Radisson Blu Anchorage Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "1a Ozumba Mbadiwe Avenue, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 295000,
    image:
      "https://media.radissonhotels.net/image/radisson-blu-anchorage-hotel-lagos-vi/exterior/16256-116549-f72356807_4K.jpg?impolicy=HomeHero",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Spa",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Radisson Blu Anchorage Hotel sits on the waterfront of the Lagos Lagoon on Ozumba Mbadiwe Avenue, Victoria Island, with lagoon or city views from its 170 rooms and suites. The rooms were styled by Swedish designer Christian Lundwall, and the Scandinavian design is the hotel's signature — light, calm interiors paired with an outdoor infinity pool looking over the lagoon. Room types run from Superior rooms of 32 square metres and Premium rooms through Executive rooms to Suites of 80–90 square metres and a 100-square-metre Presidential Suite. The hotel is a business-traveller favourite: it stands close to corporate headquarters, banking districts and consulates, and its seven meeting rooms — the largest holding 200 guests — plus two boardrooms cover conferences and board meetings. Dining is at Voyage Restaurant, which serves international and Nigerian dishes with a breakfast buffet, while Surface Bar & Grill has a lagoon-view terrace and The View is the pool bar. The hotel also has a fitness centre, a wellness area with a massage room and steam room, free high-speed Wi-Fi, a concierge, luggage storage and free parking. In 2025 it won Best Luxury Business Hotel in Nigeria at the World Luxury Hotel Awards and a TripAdvisor Travellers' Choice Award. Check-in is from 2:00 PM and check-out until 12:00 noon.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4M8D2P",
    phone: "+234 708 061 0000",
    email: "info.lagos@radissonblu.com",
    website: "https://www.radissonhotels.com/en-us/hotels/radisson-blu-lagos-anchorage",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Radisson Blu Anchorage Hotel, Victoria Island",
    metaDescription:
      "Radisson Blu Anchorage Hotel on the Lagos Lagoon — 170 rooms and suites, an infinity pool, lagoon-view dining and meeting rooms for 200. From ₦295,000.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on the waterfront of the Lagos Lagoon on Ozumba Mbadiwe Avenue, Victoria Island, in the middle of the Island's business hub — offices, embassies, restaurants and nightlife are on the doorstep, and Bar Beach is about five minutes away.",
          "Nearby points include Tafawa Balewa Square (about 1.96 km), the Cathedral Church of Christ Marina (about 3.36 km), the Nike Centre for Art and Culture (about 7.18 km) and the Kalakuta Republic Museum (about 19.9 km). Murtala Muhammed International Airport is about 28 km away — roughly an hour by taxi, depending on traffic.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 170 rooms and suites, styled by Swedish designer Christian Lundwall. Superior rooms are 32 square metres, and the range runs through Premium and Executive rooms to Suites of 80–90 square metres and a 100-square-metre Presidential Suite. Rooms have lagoon or city views.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Voyage Restaurant serves international and Nigerian dishes, with a breakfast buffet. Surface Bar & Grill has a lagoon-view terrace, and The View is the pool bar.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor infinity pool overlooking the lagoon, a fitness centre, a wellness area with a massage room and steam room, free high-speed Wi-Fi, a concierge, luggage storage and free parking. There are seven meeting rooms — the largest holds 200 guests — plus two boardrooms, and the hotel is also a wedding venue. Check-in is from 2:00 PM and check-out until 12:00 noon.",
        ],
      },
    ],
  },
  {
    id: 1003,
    slug: "the-wheatbaker",
    name: "The Wheatbaker",
    city: "Lagos",
    area: "Ikoyi",
    address: "4 Onitolo Road, Ikoyi, Lagos",
    stars: 5,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image:
      "https://thewheatbakerlagos.com/oatchace/2025/06/Executive-Suite-Living-Room-RV.webp",
    imageMissing: false,
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Spa",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "The Wheatbaker is a boutique-scale luxury hotel on Onitolo Road in Ikoyi, built around art — Nigerian artwork runs through the property and the hotel runs an art and culture programme. Interiors are contemporary and minimalist, in black and white, with large beds, flat-screen TVs, minibars and robes in the rooms. The hotel is small by Lagos standards, with around 63–65 rooms, and the setting is a quiet, residential part of Ikoyi — a calmer base than Victoria Island, but minutes from its business district and from Lekki. Dining is a draw: Saraya Deli serves daily buffet lunches and international dishes, and The Grill Room cooks individual dishes from pasta and steak to burgers. The Wheatbaker Spa has four treatment rooms, including couples' rooms, with massages, facials, aromatherapy and body scrubs. Other facilities include an outdoor swimming pool, a gym, two bars and lounges plus a coffee shop and snack bar, free Wi-Fi in public spaces, free self-parking, 24-hour room service, a 24-hour business centre and conference facilities for up to 250 participants. The hotel has been operating for over a decade. The airport is about 17.8 miles away, roughly a 38-minute drive.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9X3K7M",
    phone: "+234 916 435 9466",
    email: "reservation@thewheatbakerlagos.com",
    website: "https://thewheatbakerlagos.com/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "The Wheatbaker, Ikoyi, Lagos",
    metaDescription:
      "The Wheatbaker in Ikoyi — a boutique art hotel with around 64 rooms, the Wheatbaker Spa, Saraya Deli and the Grill Room. From ₦250,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on Onitolo Road in Ikoyi, one of Lagos's most affluent, leafy residential districts — quieter than Victoria Island but minutes from its business district and from Lekki, close to Falomo and the Ikoyi–Lekki link. Murtala Muhammed International Airport is about 17.8 miles away, roughly a 38-minute drive.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are around 63–65 rooms, with contemporary minimalist interiors in black and white. Rooms have large beds, flat-screen TVs, minibars and robes. The small scale is the point: a calm, personal stay rather than a large resort.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Saraya Deli serves daily buffet lunches and international dishes, and is noted for its milkshakes. The Grill Room cooks individual dishes, from pasta and steak to burgers. There are also two bars and lounges, a coffee shop and café, a snack bar and deli, and the KÓFÍ coffee experience.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor swimming pool, the Wheatbaker Spa — four treatment rooms including couples' rooms, with massages, facials, aromatherapy and body scrubs — a gym, free Wi-Fi in public spaces, free self-parking and 24-hour room service. Conference facilities take up to 250 participants, there is a 24-hour business centre, and an airport shuttle is available on request for a fee.",
        ],
      },
    ],
  },
  {
    id: 1004,
    slug: "movenpick-hotel-ikoyi-lagos",
    name: "Mövenpick Hotel Ikoyi Lagos",
    city: "Lagos",
    area: "Ikoyi",
    address: "47 Alfred Rewane Road, Ikoyi, Lagos",
    stars: 4,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 195000,
    image:
      "https://m.ahstatic.com/is/image/accorhotels/6494-16:8by10?fmt=jpg&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1&wid=335&hei=418&qlt=80",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Spa",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Mövenpick Hotel Ikoyi Lagos stands on Alfred Rewane Road in Ikoyi, in a leafy garden the hotel presents as an urban oasis between Ikoyi's business district and Victoria Island. The property was formerly branded Southern Sun Ikoyi and is now part of Accor's Mövenpick brand — the address, phone and building are unchanged. Rooms include Standard rooms of 22 square metres, Deluxe rooms of 26 square metres and Deluxe Suites. Facilities include an outdoor swimming pool, a fitness centre, a spa and sauna, an all-day restaurant serving Nigerian and international dishes à la carte or buffet, the Pool Terrace Café, a bar and free Wi-Fi. The hotel is known for its conference and events spaces, from small boardrooms to larger gatherings and gala dinners, and it runs the Mövenpick signature Chocolate Hour every afternoon — a daily complimentary chocolate ritual. Other practical points: a shuttle on call, free parking, wheelchair access, a 100% non-smoking property and 24-hour room service. Ikoyi Golf Club is within about a five-minute drive, Omenka Gallery is nearby, the British Council Lagos is about a seven-minute walk, and Victoria Island is about 2.9 km away. The airport is roughly 17 miles away, about a 35-minute drive.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2P5Q8R",
    phone: "+234 201 280 0630",
    email: "Movenpickikoyi.RE@movenpick.com",
    website: "https://movenpick.accor.com/en/hotels/lagos/C0S0.html",
    metaTitle: "Mövenpick Hotel Ikoyi Lagos",
    metaDescription:
      "Mövenpick Hotel Ikoyi Lagos — a leafy urban oasis with a pool, spa, conference spaces and the daily Chocolate Hour. From ₦195,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on Alfred Rewane Road in Ikoyi, set in a leafy garden between Ikoyi's business district and Victoria Island. Ikoyi Golf Club is within about a five-minute drive, Omenka Gallery is nearby, and the British Council Lagos is about a seven-minute walk. Victoria Island is about 2.9 km away, Freedom Park about 3.7 km, and the Lagos Regatta Jetty about 2 km. Murtala Muhammed International Airport is roughly 17 miles away, about a 35-minute drive.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "Room types include Standard rooms of 22 square metres, Deluxe rooms of 26 square metres and Deluxe Suites. The hotel's room count differs between sources, so RoomFinder does not publish a single figure for it.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The all-day restaurant serves Nigerian and international dishes, à la carte or buffet. The Pool Terrace Café sits by the pool, there is a bar, and every afternoon the hotel runs the Mövenpick signature Chocolate Hour — a daily complimentary chocolate ritual.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor swimming pool, a fitness centre, a spa and sauna, flexible meeting, conference and event spaces, a shuttle on call, free parking and wheelchair access. The whole property is non-smoking, and room service runs 24 hours. Note: the hotel's own pages give different check-in and check-out times — confirm them with the hotel when you book.",
        ],
      },
    ],
  },
  {
    id: 1005,
    slug: "sheraton-lagos-hotel",
    name: "Sheraton Lagos Hotel",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "30 Mobolaji Bank Anthony Way, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 407666,
    image:
      "https://marriott.scene7.com/is/image/marriotts7prod/lossi-swimming-pool-7524:Wide-Hor?wid=1318&fit=constrain",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Sheraton Lagos Hotel has stood on Mobolaji Bank Anthony Way in Ikeja GRA since 1985, one of the first international-brand hotels in Lagos and still a well-known landmark on the mainland. The hotel sits about 8.3 km from Murtala Muhammed International Airport, which makes it a practical base for early or late flights, government and corporate business, and guests who want mainland access rather than the Island. Rooms include Standard King and Twin rooms, Premium King and Twin rooms with club-lounge access on the high floors, and suites including Junior, Business, Diplomatic and Presidential. Dining covers several venues: Pumpkin Leaf, the all-day restaurant serving West African and international buffet; La Giara, the Italian restaurant; a poolside restaurant and bar; a lobby bar and lounge; and Goodies Pub, an English-style pub. Leisure facilities are unusually broad for Ikeja: an outdoor swimming pool, a fitness centre and gym, outdoor tennis courts and a mini golf range. The hotel also has six meeting and event venues, a renovated Club Lounge, a business centre, 24-hour room service, same-day dry cleaning and on-site laundry, a concierge, a gift shop and convenience store, electric-car charging and a hair salon. Check-in is from 3:00 PM and check-out until 12:00 noon. There is no hotel shuttle.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-6K9W3D",
    phone: "+234 813-984 4430",
    website:
      "https://www.marriott.com/en-us/hotels/lossi-sheraton-lagos-hotel/overview/?EM=DNM_SHERATONLAGOS.COM",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Sheraton Lagos Hotel, Ikeja GRA",
    metaDescription:
      "Sheraton Lagos Hotel in Ikeja GRA — an established landmark near the airport, with a pool, tennis, mini golf and six event venues. From ₦407,666.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is in Ikeja GRA, Lagos State's administrative centre, about 8.3 km from Murtala Muhammed International Airport. Nearby are Ikeja City Mall, Purple Maryland Mall, the Afrika Shrine, Ikeja Golf Club and Ndubuisi Kanu Park, with Allen Avenue and Computer Village close by. It suits guests who want mainland access — early or late flights, government and corporate business — rather than the Island.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "Room types include Standard King and Twin rooms, Premium King and Twin rooms with club-lounge access on the high floors, and Junior, Business, Diplomatic and Presidential suites. The hotel's room count differs between sources, so RoomFinder does not publish a single figure for it.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Pumpkin Leaf is the all-day restaurant, serving West African and international buffet. La Giara is the Italian restaurant, including pizza. There is also a poolside restaurant and bar, a lobby bar and lounge, and Goodies Pub, an English-style pub.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor swimming pool, a fitness centre and gym, outdoor tennis courts and a mini golf range — unusually broad for Ikeja — plus six meeting and event venues, a renovated Club Lounge, a business centre, 24-hour room service, same-day dry cleaning and on-site laundry, a concierge, a gift shop and convenience store, electric-car charging and a hair salon. Parking is complimentary, and Wi-Fi is complimentary for Marriott Bonvoy members. Pets are not allowed. Check-in is from 3:00 PM and check-out until 12:00 noon, and there is no hotel shuttle.",
          "Star rating: Marriott's own page places the hotel among its 4-star hotels in Ikeja, while some booking sites list it as 5-star. RoomFinder does not display a star rating for this hotel until the hotel confirms it.",
        ],
      },
    ],
  },
  {
    id: 1006,
    slug: "four-points-by-sheraton-lagos",
    name: "Four Points by Sheraton Lagos",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "Plot 9/10 Block 2, Oniru Chieftaincy Estate, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 248640,
    image:
      "https://cache.marriott.com/content/dam/marriott-renditions/LOSFP/losfp-brazzerie-restaurant-8283-hor-clsc.jpg?output-quality=70&interpolation=progressive-bilinear&downsize=750px:*",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Four Points by Sheraton Lagos sits on the Oniru Chieftaincy Estate in Victoria Island, at the edge of the Island toward Lekki — close enough for Victoria Island and Ikoyi business, and placed for Lekki's beaches, shopping and events. The hotel has 235 rooms and suites, with categories including Superior, Deluxe, Executive, Extended Stay Suite and Classic Suite. The main restaurant is the Brazzerie, with 102 seats, serving African, Asian, French, Mediterranean and seafood dishes as a buffet, including breakfast and brunch. The Palm Terrace is the rooftop bar, with live music at weekends and Nigerian dishes alongside barbecue items. Facilities include an indoor swimming pool, a fitness centre, complimentary on-site parking, complimentary Wi-Fi for Marriott Bonvoy members, a business centre, meeting and event space, a restaurant and bar, 24-hour room service, same-day dry cleaning and on-site laundry, a hair salon and a convenience store. Mobile key is available. Check-in is from 3:00 PM and check-out until 12:00 noon. There is no hotel shuttle, and airport transfers are available through third parties at a charge. Landmark Beach is about six minutes' drive away, the Palms Shopping Mall is nearby, and Ikoyi is about 4 km away. The airport is about 34 km away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-8D4M6K",
    phone: "+234 905-382-2225",
    website:
      "https://www.marriott.com/en-us/hotels/losfp-four-points-by-sheraton-lagos/overview/",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Four Points by Sheraton Lagos, Oniru",
    metaDescription:
      "Four Points by Sheraton Lagos in Oniru — 235 rooms and suites, the Brazzerie restaurant and a rooftop Palm Terrace bar. From ₦248,640 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on the Oniru Chieftaincy Estate, Victoria Island — on the Victoria Island and Lekki axis, not simply in Lekki. Landmark Beach is about six minutes' drive away, the Palms Shopping Mall is nearby, and Nike Art Gallery, Lekki Conservation Centre and Tarkwa Bay Beach are in the wider area. Ikoyi is about 4 km away and the National Museum about 6 km. Murtala Muhammed International Airport is about 34 km away.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 235 rooms and suites. Categories include Superior, Deluxe, Executive, Extended Stay Suite and Classic Suite, with city views from the upper floors. The hotel positions itself for both work and leisure.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Brazzerie is the main restaurant, with 102 seats, serving African, Asian, French, Mediterranean and seafood dishes as a buffet, including breakfast and brunch. The Palm Terrace is the rooftop bar, with live music at weekends and Nigerian dishes alongside barbecue items.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an indoor swimming pool, a fitness centre, complimentary on-site parking, complimentary Wi-Fi for Marriott Bonvoy members, a business centre, meeting and event space, 24-hour room service, same-day dry cleaning and on-site laundry, a hair salon and a convenience store. Mobile key is available. There is no free breakfast, and pets are not allowed. Check-in is from 3:00 PM and check-out until 12:00 noon. There is no hotel shuttle; airport transfers are available through third parties at a charge.",
        ],
      },
    ],
  },
  {
    id: 1007,
    slug: "ibis-lagos-ikeja",
    name: "Ibis Lagos Ikeja",
    city: "Lagos",
    area: "Ikeja",
    address: "75 Toyin Street, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 130000,
    image:
      "https://m.ahstatic.com/is/image/accorhotels/aja_p_3003-28:4by3?$1024_768$",
    imageMissing: false,
    type: "Budget",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Ibis Lagos Ikeja is a 165-room Accor ibis hotel on Toyin Street in central Ikeja, five floors built for business and transit travellers who want a predictable international-brand stay near the airport. The airport is about 3 km away, roughly ten minutes' drive, and the hotel runs a free airport shuttle on request, which is its main selling point for early departures and late arrivals. Rooms are standard double-bed rooms and a larger Premium Room of 18 square metres with extra items such as a bathrobe and slippers; all rooms have air conditioning, Wi-Fi, a safe and tea and coffee facilities. Dining centres on Ibis Kitchen, an international buffet restaurant open for breakfast, lunch and dinner, with a Sunday brunch buffet; drinks are served at the lobby bar and the pool bar. Facilities include an outdoor swimming pool with a pool bar, the Ibis Gym, five meeting rooms, a self-service business centre, room service and breakfast from 4 am. The hotel is wheelchair accessible, including five rooms for people with reduced mobility, and is a 100% non-smoking property. Check-in is from 2:00 PM and check-out until 12:00 noon. Allen Avenue and Computer Village are within walking distance, the Kalakuta Museum is about a fifteen-minute walk, and Ikeja City Mall is about 7 km away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-3Q7X2N",
    phone: "+234 201 277 7888",
    email: "H7577-re@accor.com",
    website: "https://all.accor.com/hotel/7577/index.en.shtml",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Ibis Lagos Ikeja — Near the Airport",
    metaDescription:
      "Ibis Lagos Ikeja — a 165-room Accor hotel near the airport with a free shuttle, pool, gym and Ibis Kitchen restaurant. From ₦130,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on Toyin Street in central Ikeja, near Allen Avenue — about 3 km, or ten minutes' drive, from Murtala Muhammed International Airport, and about five minutes from the domestic airport. Allen Avenue and Computer Village are within walking distance, the Kalakuta Museum (Fela Kuti Memorial) is about a fifteen-minute walk, and Ikeja City Mall is about 7 km away. Ikeja is the practical base for airport transit, Computer Village trading and mainland business.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 165 rooms over five floors. Standard double-bed rooms come with air conditioning, Wi-Fi, a safe and tea and coffee facilities, and the larger Premium Room is 18 square metres, with extra items such as a bathrobe and slippers.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Ibis Kitchen is the international buffet restaurant, open for breakfast, lunch and dinner, with a Sunday brunch buffet. Breakfast is served from 4 am. Drinks are served at the lobby bar and the pool bar.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor swimming pool with a pool bar, the Ibis Gym, five meeting rooms, a self-service business centre and room service. The free airport shuttle runs on request, and the hotel is wheelchair accessible, including five rooms for people with reduced mobility. The whole property is non-smoking. Check-in is from 2:00 PM and check-out until 12:00 noon.",
          "Note: the hotel's own Accor page says renovation works are scheduled to start in the second quarter of 2027 — worth knowing so guests are not surprised by future works.",
        ],
      },
    ],
  },
  {
    id: 1008,
    slug: "rockview-hotel-apapa",
    name: "Rockview Hotel Apapa",
    city: "Lagos",
    area: "Apapa GRA",
    address: "17b Park Lane, Apapa GRA, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 65023,
    image:
      "https://apapa.rockviewhotels.ng/wp-content/uploads/2025/07/44.jpg",
    imageMissing: false,
    type: "Luxury",
    facilities: [
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Rockview Hotel Apapa is a 100-room, six-storey hotel on Park Lane in Apapa GRA, opened in 2010 as the Rockview group's Apapa branch. It serves mainly port, shipping, oil-and-gas and corporate guests working in Apapa, plus weddings and social events in the area. Room categories include Classic Room, Deluxe Room, Kings Room, Royal Suites and Ambassadorial Suites, fitted with air conditioning, satellite TV, Wi-Fi, a work desk, water heater, direct-dial phone, kettle, sofa and en-suite bathroom. Food is a notable feature: an African restaurant and a continental restaurant, with Nigerian and Chinese dishes, complimentary breakfast, and a bar with cocktails and finger food. Events are a major part of the hotel — five event spaces from about 20 to 1,000 guests, including Neni Hall, Apapa Hall, Executive Hall, Umueze Hall and Classic Hall. Other facilities include an ultramodern fitness centre and gym, free Wi-Fi, parking, laundry, car hire, airport pickup and 24-hour room service, plus an elevator and in-house shops. Check-in is from 1:00 PM and check-out until 12:00 noon. Apapa is a working port district — guests stay here to be close to the port and port-side companies, not for beach or Island nightlife — and access into Apapa from the airport and other parts of Lagos can be slow because of traffic and road conditions.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-5W9K4P",
    phone: "+234 706 118 7297",
    email: "reservationsapapa@rockviewhotelsltd.com",
    website: "https://apapa.rockviewhotels.ng/",
    checkIn: "1:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Rockview Hotel Apapa, Lagos",
    metaDescription:
      "Rockview Hotel Apapa — 100 rooms in Apapa GRA for port and corporate guests, with restaurants, a gym and five event halls. From ₦65,023 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is in Apapa GRA, minutes from the Apapa Premier Sea Port and the multinational and shipping companies based there. Nearby points include Apapa Club, Shoprite Apapa, Polysonic Shopping Centre and Leventis Food, and a shopping mall is about a four-minute walk away. Apapa is a working port district — guests stay here to be close to the port and port-side companies, not for beach or Island nightlife — and access into Apapa from the airport and other parts of Lagos can be slow because of traffic and road conditions.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 100 rooms over six storeys. Categories on the hotel's own site include Classic Room, Deluxe Room, Kings Room, Royal Suites and Ambassadorial Suites, fitted with air conditioning, satellite TV, Wi-Fi, a work desk, water heater, direct-dial phone, kettle, sofa and en-suite bathroom.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel has an African restaurant and a continental restaurant, serving Nigerian and Chinese dishes, with complimentary breakfast. The bar serves cocktails and finger food, with executive and general bars in smoking and non-smoking sections.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an ultramodern fitness centre and gym, five event spaces from about 20 to 1,000 guests — Neni Hall, Apapa Hall, Executive Hall, Umueze Hall and Classic Hall — free Wi-Fi, parking, laundry, car hire, airport pickup, 24-hour room service, an elevator and in-house shops. Check-in is from 1:00 PM and check-out until 12:00 noon.",
          "Two things RoomFinder does not publish for this hotel: a swimming pool — the evidence conflicts, and the hotel has not confirmed one — and a star rating, because several listings call it 4-star while the hotel's own site states none.",
        ],
      },
    ],
  },
  {
    id: 1009,
    slug: "de-phantom-continental-hotel-chevron",
    name: "De Phantom Continental Hotel Chevron",
    city: "Lagos",
    area: "Chevron Drive, Lekki",
    address: "Plot 20, Alternative Route, Off Chevron Drive, Lekki, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 64000,
    image: "https://web.archive.org/web/20220919175144id_/https://dephantomhotelgroup.com/wp-content/uploads/2019/10/IMGL8780-1-scaled.jpg",
    imageMissing: false,
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Spa",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "De Phantom Continental Hotel Chevron is a modern multi-storey hotel on Chevron Drive in Lekki, positioned as an upscale stay for business and leisure travellers. The hotel has 92 rooms, from compact doubles to four-guest suites, with the top tiers adding living space and balconies. Room types run from the Phantom Mini through Phantom High and Phantom Affluent to the Rolls Royce Mini Suite, Phantom Cullinan, Premium Suite, Continental and Luxury suites. Rooms have king beds, marble bathrooms, air conditioning, a work area, a wardrobe and free Wi-Fi; suites add living areas and balconies. Dining is on site through a restaurant serving local and international food, a bar and lounge and a coffee shop, with free continental breakfast. Leisure facilities include a swimming pool, a fitness centre and gym, and a spa and wellness area. Two in-house event halls — Tonia Hall and Stephanie Hall — make the hotel a venue for weddings, conferences and corporate gatherings, with day-hire rates published by the hotel. Practical points for guests: free parking including valet, 24-hour reception and room service, currency exchange and car rental. Lekki Conservation Centre is about 5 km away, and Elegushi Beach, Lekki Arts and Crafts Market and Dream World Africa are nearby; the airport is about 40 km away. Chevron Drive is a business and residential hub, so the hotel suits corporate stays as well as leisure.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9M2D7Q",
    phone: "+234 912 3000 011",
    email: "booking@dephantomhotelgroup.com",
    website: "https://chevron.dephantomhotelgroup.com",
    metaTitle: "De Phantom Continental Hotel Chevron, Lekki",
    metaDescription:
      "De Phantom Continental Hotel Chevron, Lekki — 92 rooms, a pool, spa and two event halls, Tonia and Stephanie. From ₦64,000 a night.",
    priceNote: PRICE_NOTE,
    eventHalls: [
      // JOEL'S figures, confirmed 4 Dec 2026. The hotel's own site lists
      // ₦1,500,000 / ₦1,200,000 — those are wrong, do not use them.
      { name: "Tonia Hall", pricePerDay: 1800000, capacity: 250 },
      { name: "Stephanie Hall", pricePerDay: 1500000, capacity: 150 },
    ],
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on Chevron Drive in Lekki, at Plot 20 on the Alternative Route off Chevron Drive. Lekki Conservation Centre is about 5 km away — roughly seven minutes' drive — and Elegushi Beach, Lekki Arts and Crafts Market and Dream World Africa are nearby. Nike Art Gallery is about 7 km away, and The Palms Shopping Mall, Spar and Atlantic Mall are close by. Murtala Muhammed International Airport is about 40 km away. Chevron Drive is a business and residential hub, so the hotel suits corporate stays as well as leisure.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 92 rooms, from compact doubles to four-guest suites. Room types run from the Phantom Mini through Phantom High and Phantom Affluent to the Rolls Royce Mini Suite, Phantom Cullinan, Premium Suite, Continental and Luxury suites. Rooms have king beds, marble bathrooms, air conditioning, a work area, a wardrobe and free Wi-Fi; suites add living areas and balconies, and the top suites sleep four.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Dining is on site through a restaurant serving local and international food, a bar and lounge and a coffee shop, with free continental breakfast.",
        ],
      },
      {
        heading: "Event halls",
        paragraphs: [
          "Two in-house event halls make the hotel a venue for weddings, conferences and corporate gatherings: Tonia Hall and Stephanie Hall. Day-hire rates and capacities are published by the hotel and shown below.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a swimming pool, a fitness centre and gym, a spa and wellness area, free Wi-Fi throughout, free on-site and valet parking, 24-hour reception and room service, laundry, a concierge, currency exchange, an elevator, a business centre, an airport shuttle, CCTV, 24-hour electricity and car rental. Check-in and check-out times differ between sources — confirm them with the hotel when you book.",
        ],
      },
    ],
  },
  {
    id: 1010,
    slug: "de-phantom-continental-hotel-ikate",
    name: "De Phantom Continental Hotel Ikate",
    city: "Lagos",
    area: "Ikate, Lekki Phase 1",
    address: "Plot 5, Block 139A, Nike Art Gallery Road, Ikate, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 75000,
    // Generated stand-in image (no official photo found anywhere, incl. the
    // hotel's own site and archives). Replace with a real photo at claim time.
    image: "/images/hotels/de-phantom-ikate.jpg",
    imageMissing: false,
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
    ],
    description:
      "De Phantom Continental Hotel Ikate sits immediately beside the Nike Art Gallery on Nike Art Gallery Road, in the cultural and entertainment heart of Lekki Phase 1. The hotel presents itself as a quiet, secure retreat aimed at business, leisure and special-occasion stays, with personalised service. Rooms follow the same Phantom naming as the Chevron branch, from the entry Mini up to Rolls Royce-branded suites and a penthouse, with the top rooms sleeping four. Room types include the Phantom Mini, Phantom Affluent, Phantom Royal, Phantom Mini Rolls Royce, Phantom Cullinan, Phantom Rolls Royce Penthouse and Phantom Rolls Royce Premium Suite. Most rooms are listed for two guests. On-site dining and drinking run through a restaurant and a bar and lounge, with free breakfast and round-the-clock room service. Leisure and practical facilities include a pool, a gym, a garden, free parking and laundry, with wheelchair access and a pet-friendly policy. Its location puts guests within walking distance of Lekki Phase 1's restaurant and nightlife strip and the Ikate bus stops, with the airport about 46 minutes away by car. There are no event halls at this branch — the Tonia and Stephanie halls belong to the Chevron branch.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4X6K9W",
    phone: "+234 912 3000 011",
    email: "booking@dephantomhotelgroup.com",
    website: "https://lekki.dephantomhotelgroup.com",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "De Phantom Continental Hotel Ikate, Lekki",
    metaDescription:
      "De Phantom Continental Hotel Ikate, Lekki Phase 1 — beside the Nike Art Gallery, with Phantom suites, a pool and garden. From ₦75,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on Nike Art Gallery Road in Ikate, Lekki Phase 1, immediately beside the Nike Art Gallery. The Ikate 3rd Roundabout and Ikate Bus Stop are about a ten-to-eleven-minute walk away, and Lekki Phase 1's restaurants are within a few minutes — Nostalgia Lagos, Zayda, Paradis Lagos, Elysium Lagos, The Pelican Lagos and SEE Lagos. Elegushi Beach and Lekki Conservation Centre are the nearby leisure draws, and the airport is about 46 minutes away by car.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "Rooms follow the same Phantom naming as the Chevron branch: Phantom Mini, Phantom Affluent, Phantom Royal, Phantom Mini Rolls Royce, Phantom Cullinan, Phantom Rolls Royce Penthouse, Phantom Rolls Royce Premium Suite and Phantom Cullinan Luxury. Most rooms are listed for two guests, and the top rooms sleep four.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site dining and drinking run through a restaurant and a bar and lounge, with free breakfast and round-the-clock room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a swimming pool, a fitness centre and gym, a garden, free parking, laundry and luggage storage, with wheelchair access and a pet-friendly policy. Check-in is from 2:00 PM and check-out until 12:00 noon, with a 24-hour reception.",
          "Two things to know about this branch: there are no event halls here — the Tonia and Stephanie halls belong to the Chevron branch — and no star rating is assigned to this branch, because no source confirms one for Ikate specifically. RoomFinder does not display a star rating for it.",
        ],
      },
    ],
  },
  {
    id: 1011,
    slug: "lagos-continental-hotel",
    name: "Lagos Continental Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "52A Kofo Abayomi Street, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 277000,
    image:
      "https://image-tc.galaxy.tf/wijpeg-5ghyt284opnpieh6yfo80fe2q/lc-20210223-073120_standard.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Rising 23 floors above Kofo Abayomi Street, Lagos Continental is the tallest hotel in West Africa and one of the most prominent addresses on Victoria Island. Its 358 rooms and 37 suites are sized for comfort rather than show, with upper-floor rooms offering wide views across the city, the creek and the Atlantic, plus complimentary Wi-Fi, a mini bar and round-the-clock room service. Six places to eat and drink cover most moods: a buffet restaurant with live cooking, an award-winning fine-dining room, an Italian trattoria with private dining, a premium bar, a poolside rooftop lounge and a lobby café known for its afternoon tea. Business guests get a 1,400-square-metre ballroom and six smaller meeting rooms, all with modern audio-visual kit, while leisure guests can use the gym and the rooftop pool deck. Set in the island's business district, the hotel sits close to consulates, malls and museums, and about 29 kilometres from the international airport.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-3534XQ",
    phone: "+234 201 236 6666",
    email: "info@thelagoscontinental.com",
    website: "https://www.thelagoscontinental.com/",
    metaTitle: "Lagos Continental Hotel | Victoria Island, Lagos",
    metaDescription:
      "Stay at Lagos Continental Hotel, a 5-star tower on Kofo Abayomi Street, Victoria Island — 358 rooms, six restaurants and sweeping Atlantic views.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel stands on Plot 52A, Kofo Abayomi Street, in the heart of Victoria Island's central business district. Embassies, museums, shopping malls and local markets are all nearby, and Murtala Muhammed International Airport is roughly 29 km away by road.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 358 rooms and 37 suites over 23 floors. Superior and Club rooms measure around 42 square metres, studios around 46.5 square metres, and one-bedroom suites add separate living space. The three-bedroom Presidential Suite covers 285 square metres with a study, dining facility and kitchenette. Expect panoramic city or ocean views from the higher floors, complimentary Wi-Fi, a mini bar and 24-hour room service.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Six outlets. Ekaabo serves lavish buffets spanning Continental, African, Indian, Arabic and Far Eastern cooking, with live stations and a Sunday brunch. Soho is the award-winning fine-dining restaurant. Milano Trattoria covers Italian food across a restaurant, bar and private dining room, while Milano Bar pours premium spirits and wines. Sugar 52 is the rooftop poolside lounge, and the Lobby Café does grab-and-go breakfast, sandwiches, pastries and afternoon tea.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a gym club, a rooftop pool deck, a 1,400-square-metre Grand African Ballroom with six break-out rooms, and a loyalty programme. Check-in and check-out times are not published on the hotel's own site, so confirm them directly before arrival. The hotel was formerly the InterContinental Lagos Hotel and now trades under the Continental Hotels Group.",
        ],
      },
    ],
  },
  {
    id: 1012,
    slug: "federal-palace-hotel-and-casino",
    name: "Federal Palace Hotel & Casino",
    city: "Lagos",
    area: "Victoria Island",
    address: "6-8 Ahmadu Bello Way, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 175000,
    image:
      "https://wa-uploads.profitroom.com/federalpalace/1920x1080/17274434119351_federalpalaceexteriorbanner.jpg.sunimage.1920.550.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Spa",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Few Lagos hotels carry as much history as the Federal Palace. Opened in 1960 on Ahmadu Bello Way, the building is where Nigeria's independence declaration was signed, and it still anchors the Victoria Island business district today. Behind the classic facade is a full five-star operation: rooms, suites and apartments with minibars and workspaces, a concierge, on-site banking and free parking. The headline act is the casino, the largest hotel gaming floor in the city, with more than a hundred slot machines and five tables for blackjack, poker and roulette. Families lean on the Pool Club, a lagoon-side leisure club with slides and children's pools that residents use free, while the gym, tennis courts and spa cover quieter hours. Explorers restaurant serves breakfast, lunch and dinner, and the Deck at the Pool Club handles poolside meals. Eleven meeting rooms, including a ballroom for 500, make it a regular choice for conferences and weddings.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4PAATW",
    phone: "+234 201 277 9000",
    email: "reservations@federalpalace.com",
    website: "https://www.federalpalace.com/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Federal Palace Hotel & Casino | Victoria Island",
    metaDescription:
      "Federal Palace Hotel & Casino on Ahmadu Bello Way, Victoria Island — 5-star rooms, a casino, Pool Club, spa and meeting rooms by the lagoon.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 6-8 Ahmadu Bello Way, in the commercial heart of Victoria Island, minutes on foot from Silverbird Galleria and a short drive from the island's restaurants and offices.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "Rooms, suites and one- and two-bedroom apartments, all air-conditioned with minibars, safes, satellite TV and tea/coffee facilities; upgraded rooms add lagoon views. Listings put the total at 146 rooms over four floors. Buffet breakfast is charged separately.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Explorers is the main restaurant, open for breakfast, lunch and dinner. The Deck Restaurant sits at the Pool Club, Ancestors Spirits is the on-site bar, and a snack bar/deli plus 24-hour room service cover late hours.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include the casino (18+, slots midweek 12:00-03:15, weekends 10:00-03:15), the Pool Club with slides and children's pools, a gym, tennis courts, a spa, a business centre and eleven meeting rooms. Check-in is from 2:00 PM and check-out by 11:00 AM. Parking is free for guests; airport transfers cost about NGN 17,000 per person each way.",
        ],
      },
    ],
  },
  {
    id: 1013,
    slug: "lagos-oriental-hotel",
    name: "Lagos Oriental Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "3 Lekki Road, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 300000,
    image: "https://www.lagosoriental.com/Image/Building1.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Set where Victoria Island meets Lekki, Lagos Oriental Hotel is a tall, Asian-styled tower looking out over the Five Cowrie Lagoon. Its 136 rooms run from Classic Kings to two-storey suites, and the pricing is unusually transparent: every rate is published in naira on the hotel's own site, with breakfast for two, internet, mini-bar, pool and gym all included. Rooms are large by Lagos standards — Superior and Deluxe rooms measure 60 square metres — and the top suites stretch to nearly 300 square metres with dining tables for eight, jacuzzis and champagne on arrival. Food is the hotel's calling card, with a Chinese restaurant above the lagoon, a do-it-yourself hot-pot room, a coffee shop that never closes, and a poolside bar with a live band on Friday nights. A grand ballroom, a second ballroom and glass-walled terrace halls handle weddings and conferences, while the pool and gym sit ready for downtime between meetings.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-63AVA5",
    phone: "+234 201 280 6600",
    email: "reservation@lagosoriental.com",
    website: "https://www.lagosoriental.com/",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Lagos Oriental Hotel | Victoria Island, Lagos",
    metaDescription:
      "Lagos Oriental Hotel on Lekki Road, Victoria Island — 136 rooms and suites, lagoon views, Chinese and African dining, a pool, gym and grand ballroom.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 3 Lekki Road, on the Lekki-Epe Expressway at the Victoria Island-Lekki gateway, facing the Five Cowrie Lagoon. The international airport is about 40 minutes away by road, per travel listings.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 136 rooms including executive suites. Classic King ₦300,000; Classic Superior ₦450,000 (60 sqm); Classic Deluxe ₦600,000 (60 sqm); Junior Suite ₦800,000 (101 sqm); Executive Junior Suite ₦1,000,000 (171 sqm); Business Suite ₦1,200,000 (200 sqm); Diplomatic Suite ₦1,500,000 (290 sqm); Ambassador Suite ₦2,000,000 (276 sqm); Presidential Suite ₦2,500,000 (297 sqm). All rates include taxes, breakfast for two, internet, mini-bar, pool and gym. Every room has air conditioning with individual control, a large window, a deep bathtub, a safe and tea/coffee facilities.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Oriental Garden Chinese Restaurant (3rd floor, 11:00 AM-10:00 PM, lagoon views, VIP room for 40); Hot Pot (3rd floor, Tuesday-Sunday 12:00-10:00 PM, closed Mondays); Five Cowries Coffee Shop (ground floor, open 24 hours); Skyview Restaurant (4th floor, breakfast buffet 7:00-11:00 AM); African Bar (2nd floor, 3:00 PM-midnight, cocktails, pool table, karaoke); Poolside (live band Friday nights 8:00 PM-midnight).",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor pool, a gym, a concierge, laundry, room service, grand and second ballrooms, Skyline Terrace Halls and four function rooms. Check-in is 3:00 PM and check-out 12:00 noon; late check-out to 6:00 PM costs half the room rate. Full payment is due on check-in. No star rating is displayed for this hotel: the hotel's own site states none, though Google Hotels lists it as 5-star.",
        ],
      },
    ],
  },
  {
    id: 1014,
    slug: "park-inn-by-radisson-lagos-victoria-island",
    name: "Park Inn by Radisson Serviced Apartments, Lagos Victoria Island",
    city: "Lagos",
    area: "Victoria Island",
    address: "1700 Violet Yough Close, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 168000,
    image:
      "https://media.radissonhotels.net/image/park-inn-by-radisson-serviced-apartments-lagos-victoria-island/exterior/16256-117732-f75440412_3xl.jpg?impolicy=HomeHero",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Park Inn by Radisson on Victoria Island is the quiet achiever of the Radisson family in Lagos: a low-rise, serviced-apartment hotel that suits travellers who want space and flexibility without a big-tower feel. Its 56 rooms and four suites are dressed in calm beige and grey, and several look out over the pool, the waterfront or the business district. Studio apartments and one-bedroom suites add kitchenettes, so longer stays are easy. The RBG restaurant never closes, serving breakfast buffets in the morning and local dishes or burgers and fries at any hour, with a bar terrace for evenings. Days can be spent by the outdoor pool or in the gym, and the two conference rooms plus a boardroom handle meetings of up to 45 people. Free parking, free Wi-Fi and an airport shuttle on request keep the practical side simple, and the beach is five minutes away when work is done.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-8NGLQX",
    phone: "+234 908 444 0666",
    email: "info.lagos.vi@parkinn.com",
    website:
      "https://www.radissonhotels.com/en-us/hotels/park-inn-apartments-lagos-victoria-island",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Park Inn by Radisson | Victoria Island, Lagos",
    metaDescription:
      "Park Inn by Radisson Serviced Apartments on Victoria Island — 56 rooms and suites, all-day dining, outdoor pool, gym and meeting rooms.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 1700 Violet Yough Close, in the Victoria Island hotel district near the waterfront. The island's restaurants, bars and boutiques are close by; the airport is about 32 km away by the expressway, and the hotel can arrange transfers.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 56 rooms and 4 suites. Standard Room 23 sqm; Superior Room with balcony 24 sqm; Premium Room with balcony 31 sqm; Studio Apartment 24 sqm with kitchenette; One Bedroom Suite 52 sqm; Executive Suite 52 sqm. All have free Wi-Fi and coffee/tea facilities, and sleep two adults (plus children in most categories).",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "RBG restaurant, open 24 hours, with an all-day menu from local dishes to gourmet burgers and fries, plus a bar with an indoor area and outdoor terrace. Breakfast buffet: weekdays 06:30-10:30, weekends 06:00-11:00; NGN 8,500 for adults and NGN 4,250 for under-12s. Dietary options include vegetarian, vegan, halal and gluten-free.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor pool, a gym (07:00-11:00 daily), two conference rooms for up to 45 delegates and a boardroom for 12, free indoor parking (24 spots), laundry, baggage storage and accessibility features. Check-in is 2:00 PM and check-out 11:00 AM. Pets are not allowed, though service and emotional-support dogs are accepted with prior notice. The hotel holds Safe Hotels certification. No star rating is displayed: Radisson publishes none for this property.",
        ],
      },
    ],
  },
  {
    id: 1015,
    slug: "radisson-hotel-lagos-ikeja",
    name: "Radisson Hotel, Lagos Ikeja",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "42/44 Isaac John Street, Ikeja GRA, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 289000,
    image:
      "https://media.radissonhotels.net/image/radisson-hotel-lagos-ikeja/exterior/16256-117733-f64637406_4K.jpg?impolicy=HomeHero",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Radisson Hotel Lagos Ikeja is a calm, business-first base in the Government Reservation Area, the quiet administrative quarter of Ikeja, and one of the closest international-brand hotels to the airport at roughly eight kilometres. Its 94 rooms are compact but well finished, from 21-square-metre Standards to an 85-square-metre Presidential Suite with a pool view, all with free Wi-Fi and air conditioning. Collage restaurant serves international and local dishes for breakfast, lunch and dinner, with a bar and courtyard attached, and the outdoor pool and fitness centre are there for the end of the working day. Four meeting rooms add up to 288 square metres for up to 296 guests, and the hotel has a dedicated weddings team. Free indoor parking, an airport shuttle, laundry, a gift shop and a concierge cover the practical details, and the whole property is smoke-free. Computer Village, the Kalakuta Museum and Ikeja City Mall are all within a few kilometres.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-97ZGR7",
    phone: "+234 201 466 2380",
    email: "reservations.ikeja@radisson.com",
    website: "https://www.radissonhotels.com/en-us/hotels/radisson-lagos-ikeja",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Radisson Hotel Lagos Ikeja | Ikeja GRA, Lagos",
    metaDescription:
      "Radisson Hotel Lagos Ikeja in the GRA — 94 rooms, outdoor pool, Collage restaurant, gym and meeting space for up to 296 guests near the airport.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 42/44 Isaac John Street, in the Ikeja GRA, surrounded by government offices and company headquarters. Murtala Muhammed International Airport is about 8 km to the west, and the hotel arranges transport to and from it.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 94 rooms. Standard Room 21 sqm; Superior Room with pool view 21 sqm; Premium Room 37 sqm; Junior Suite 40 sqm; Suite with pool view 70 sqm; Presidential Suite with pool view 85 sqm. All sleep two adults (three in the Presidential Suite) plus one child under 12, with a king bed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Collage restaurant for international and local cuisine at breakfast, lunch and dinner, with an attached bar and courtyard. Breakfast buffet: weekdays 06:00-10:30, weekends and public holidays 06:00-11:00; NGN 11,900 for adults, NGN 5,950 for under-12s; room-service breakfast runs 06:00-10:30.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor pool, a fitness centre, four meeting rooms (288 sqm, up to 296 guests), wedding services, free indoor parking (80 spots), an airport shuttle, a gift shop, dry cleaning/laundry, a concierge, room service and baggage storage. The hotel is entirely smoke-free. Check-in is 2:00 PM and check-out 11:00 AM. Note: this is not the Radisson Blu Hotel Lagos Ikeja, a separate property nearby. No star rating is displayed: Radisson publishes none for this property.",
        ],
      },
    ],
  },
  {
    id: 1016,
    slug: "protea-hotel-ikeja-select",
    name: "Protea Hotel by Marriott Ikeja Select",
    city: "Lagos",
    area: "Ikeja",
    address: "Plot 2 Assibifi Road, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 180000,
    image:
      "https://marriott.scene7.com/is/image/marriotts7prod/lospr-pool-0043:Wide-Hor?wid=1318&fit=constrain",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Set on a quiet road in the Ikeja central business district, Protea Hotel by Marriott Ikeja Select is a practical base for business trips, airport stopovers and short city stays. Its 116 rooms are fitted for work as much as rest, with desks, international plug points, flat-screen televisions, safes and tea and coffee facilities, while complimentary Wi-Fi runs throughout the building. Days start with a free buffet breakfast in the Ikeja Select Restaurant, which also serves local and intercontinental dishes for dinner, and wind down around the outdoor pool or in the 24-hour gym. Meeting rooms take up to 150 delegates, and the front desk can arrange an airport shuttle on request. The location does much of the work: Murtala Muhammed International Airport is about five kilometres away, Ikeja City Mall sits across the road, and the Lagos State Secretariat is a short drive. A 2021 Tripadvisor Travellers' Choice award and steady guest praise for warm staff and clean rooms round out a dependable, brand-backed stay.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-A4BB36",
    phone: "+234 813 984 3800",
    website:
      "https://www.marriott.com/en-us/hotels/lospr-protea-hotel-ikeja-select/overview/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Protea Hotel Ikeja Select | Ikeja, Lagos",
    metaDescription:
      "Stay at Protea Hotel Ikeja Select in Ikeja CBD — 116 rooms, outdoor pool, gym and restaurant, minutes from the airport and Ikeja City Mall.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is in Ikeja CBD on Assibifi Road, across from Ikeja City Mall and roughly 5 km from the international airport, with the Ikeja Bus Terminal and Ikeja Railway Station nearby. The setting is a quieter pocket of Ikeja, suited to travellers who want the business district without its busiest roads.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 116 rooms, each with air conditioning, a flat-screen TV, electronic safe, mini-bar fridge, work desk, international plug points and tea/coffee facilities. Room types include standard rooms and junior suites, plus executive rooms with lounge access for qualifying Marriott Bonvoy members.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Ikeja Select Restaurant and bar serves a free buffet breakfast every morning from 6:00 to 11:00 am, plus buffet dinner and an à la carte menu mixing local and intercontinental dishes. Room service runs 24 hours.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor pool, a 24-hour gym, a business centre and meeting space for up to 150 delegates, a concierge and laundry, free on-site parking and a bookable airport shuttle. Check-in is 2:00 pm and check-out 11:00 am. The hotel is smoke-free, does not allow pets, and has lifts and accessible rooms. Wi-Fi is complimentary but capped at 500 MB per day. No star rating is displayed: the live Marriott page says 4-star, but an older crawl of the same page and Google Travel list it as 3-star, so the rating is disputed.",
        ],
      },
    ],
  },
  {
    id: 1017,
    slug: "maison-fahrenheit",
    name: "Maison Fahrenheit",
    city: "Lagos",
    area: "Victoria Island",
    address: "80 Adetokunbo Ademola Street, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 180000,
    image: "https://www.maisonfahrenheit.com/assets/luxury-D_wED25M.png",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
    ],
    description:
      "Maison Fahrenheit brings boutique character to one of Victoria Island's best-known streets. The hotel pairs bold, modern design with the service habits of a traditional five-star stay, aimed at travellers who want somewhere stylish rather than standard. Rooms are dressed for comfort and work, with free Wi-Fi, a desk, a safe, a mini fridge and a breakfast buffet included, and the Executive category steps up to a marble bathroom and a proper ergonomic chair. Downstairs, the restaurant serves Afro-continental cooking, while the rooftop and pool give the stay its social side, with views across the city and towards the ocean. Valet parking and round-the-clock room service keep things easy, and the address puts restaurants, nightlife, offices and shopping within a few minutes. It suits couples, business travellers and anyone who picks a hotel for its atmosphere as much as its bed. Apartment-style suites add a separate living area, a kitchenette and a sofa bed alongside the king-size bed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AW7RED",
    phone: "+234 909 876 2063",
    website: "https://maisonfahrenheit.com/",
    metaTitle: "Maison Fahrenheit | Victoria Island, Lagos",
    metaDescription:
      "Maison Fahrenheit is a boutique hotel on Victoria Island with stylish rooms, a rooftop lounge, pool and restaurant on Adetokunbo Ademola Street.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 80 Adetokunbo Ademola Street, Victoria Island — a central strip close to Terra Kulture, Kuramo Beach, corporate offices, restaurants and nightlife, with the Atlantic a short distance away.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "Deluxe Rooms from ₦180,000 a night and Executive rooms from ₦250,000, plus Maison Suites. Expect free Wi-Fi, a work desk, safe, mini fridge, kettle and breakfast buffet; Executive rooms add a premium marble bathroom. Apartment-style suites (La Maison Apartments) add a living area, a kitchenette, a king-size bed, a walk-in closet and a glass-enclosed shower.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant (La Spiga) serving African and international dishes, 24/7 room service, and a rooftop lounge bar for drinks with a view. The rooftop event spaces suit proposals and small gatherings.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include free Wi-Fi, valet parking, a swimming pool, a rooftop, a restaurant and a 24-hour front desk, plus a spa, a 24/7 fitness centre, a business centre and a gift shop. Check-in and check-out times are not published on the official site; booking sites list 2:00 PM and 12:00 PM. No star rating is displayed: the official site makes no star claim and booking sites list it as 4-star. Formerly Fahrenheit Lofts; the property now trades as Maison Fahrenheit.",
        ],
      },
    ],
  },
  {
    id: 1018,
    slug: "welcome-centre-hotels",
    name: "Welcome Centre Hotels",
    city: "Lagos",
    area: "Ikeja",
    address: "70 International Airport Road, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35950,
    image: "https://web.archive.org/web/20260810074942im_/https://welcomecentrehotels.com/wp-content/uploads/2024/03/WCH-Building-e1716502118696.jpg",
    imageMissing: false,
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Conference rooms",
    ],
    description:
      "Welcome Centre Hotels has stood on International Airport Road since October 2008, pitching itself as affordable luxury a few minutes from the airport. Its 80 rooms are deliberately oversized, with king-sized beds, free Wi-Fi, cable TV and in-room safes, and the rate card starts at ₦35,950 for a Standard Room, rising through Superior and Deluxe rooms to Business and Penthouse Suites. What sets it apart is scale: the conference and events halls seat more than 3,000 people, making it a wedding and corporate venue as much as a hotel, and the leisure side is just as generous, with a 10-foot-deep pool, gym, squash and tennis courts, volleyball, badminton and games for younger guests. Security is tight, with CCTV, armed guards and a fenced perimeter, and the restaurant covers local and continental dishes. For airport travellers, event organisers and families who want space without a five-star bill, it is one of Ikeja's most practical picks.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BXX6FT",
    phone: "+234 805 476 3801",
    email: "info@welcomecentrehotels.com",
    website: "http://www.welcomecentrehotels.com/",
    metaTitle: "Welcome Centre Hotels | Ikeja, Lagos",
    metaDescription:
      "Welcome Centre Hotels in Ikeja offers 80 rooms, a pool, gym, sports courts and huge event halls, five minutes from Lagos international airport.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 70 International Airport Road, Ikeja, opposite Ajao Estate and overlooking the airport complex — about five minutes by road from Murtala Muhammed International Airport, with quick access to the Apapa-Oshodi Expressway and on to Victoria Island, Ikoyi and Lekki.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 80 air-conditioned rooms: Standard from ₦35,950, Superior from ₦39,950, Deluxe from ₦44,950, Business Suite from ₦69,950 and Penthouse Suite from ₦130,000. All come with king-sized beds, free Wi-Fi, cable TV and an in-room safe.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant serving a mix of local and continental cuisine, plus a bar. Breakfast is included in the room rate according to guest reviews on the official site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a swimming pool, a gym, a squash court, lawn tennis, volleyball, badminton, table soccer and air hockey, landscaped gardens, and event halls seating over 3,000. CCTV, armed guards and a secured perimeter; parking for over 200 cars. Check-in and check-out times are not confirmed on the official site — sources conflict — so confirm them with the hotel before publishing. No star rating is displayed: the 4-star figure is the hotel's own description, with no independent classification confirmed.",
        ],
      },
    ],
  },
  {
    id: 1019,
    slug: "de-rembrandt-hotels-and-suites",
    name: "De Rembrandt Hotels & Suites",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "172 Obafemi Awolowo Way, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image:
      "https://derembrandthotels.com/wp-content/uploads/2019/02/Hotel-Image-10.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "De Rembrandt Hotels & Suites — the hotel formerly known as De Renaissance — sits on Obafemi Awolowo Way in Ikeja GRA, two blocks from Ikeja City Mall and a short walk from the Lagos State Secretariat. Its six floors hold 61 rooms, from Standard Rooms at ₦90,000 a night up to Family Rooms and a Presidential Suite, all air-conditioned with safes, flat-screen televisions, fridges and free Wi-Fi. Breakfast is included, as is access to the swimming pool and fitness centre, and the restaurant covers local and international dishes around the clock. Conference and event spaces take up to 300 guests, which makes the hotel as much a meeting venue as a place to sleep. The location is the real draw: Computer Village is about twenty minutes away, the airports thirty to thirty-five, and the mall next door handles shopping and eating. For business travellers who want a full-service hotel in the government district without Ikoyi prices, it is a solid, central choice.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CQEH9G",
    phone: "+234 806 550 5845",
    email: "info@derembrandthotels.com",
    website: "https://derembrandthotels.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "De Rembrandt Hotels & Suites | Ikeja, Lagos",
    metaDescription:
      "De Rembrandt Hotels & Suites in Ikeja GRA offers 61 rooms, free breakfast and Wi-Fi, a pool, gym and event spaces beside Ikeja City Mall.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 172 Obafemi Awolowo Way, Alausa, Ikeja GRA — beside Ikeja City Mall, near the Governor's office and the Lagos State Secretariat, with Allen Avenue and the Ikeja golf course a short drive away.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 61 rooms in five categories — Standard ₦90,000, Mini Suite ₦112,000, Executive Suite ₦140,000, Presidential Suite ₦170,000 and Family Room ₦180,000 per night. Rooms include air conditioning, safe, fridge, flat-screen TV and free Wi-Fi.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel restaurant serves breakfast, lunch and dinner with Nigerian, Chinese and continental menus, plus buffet and à la carte options, and a pool bar for drinks. Room service is available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a swimming pool with pool bar, a fitness centre, conference rooms for up to 300, free breakfast and Wi-Fi, and security with an emergency medical subscription. Check-in is 2:00 PM and check-out 12:00 PM per the hotel's own social promotion — the times are not stated on the website. No star rating is displayed: the 4-star figure is the hotel's own description and booking sites disagree. Formerly De Renaissance Hotel.",
        ],
      },
    ],
  },
  {
    id: 1020,
    slug: "festival-hotel-festac-lagos",
    name: "Festival Hotel Conference Centre & Spa",
    city: "Lagos",
    area: "Festac Town",
    address:
      "Diamond Estate, Janet Fajemigbesin Street, off Festac Link Bridge, Festac Town, Amuwo Odofin, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image: "https://festivalhotellagos.com/assets/festival-hotel-exterior.webp",
    type: "Luxury",
    facilities: [
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Festival Hotel Conference Centre & Spa anchors FESTAC Town with 200 rooms and one of the mainland's most capable event operations. The hotel's history runs back to the FESTAC '77 festival and the old Durbar Hotel, through a Golden Tulip era, to its current life under Premium Swiss Hospitality — and the present-day offer is firmly business-first: Classic Rooms from ₦70,000 a night, Deluxe and Executive Twin options, and a 60-square-metre Executive Suite with its own lounge. Festac Restaurant and two bars cover the day from breakfast to nightcap, a Bodyline-run gym keeps routines intact, and high-speed Wi-Fi and round-the-clock secure parking come with every stay. The conference centre is the headline for many guests, with halls that flex from boardroom to several-hundred-seat banquet, in-house catering and a dedicated coordinator. Fifteen kilometres from the airport and minutes from Festival Mall, it suits conferences, weddings and travellers who want a full-service base on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CWXNCK",
    phone: "+234 805 049 7475",
    email: "info@festivalhotellagos.com",
    website: "https://festivalhotellagos.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Festival Hotel Festac | Festac Town, Lagos",
    metaDescription:
      "Festival Hotel Festac is a 200-room conference hotel in FESTAC Town with dining, a gym, secure parking and event halls near Festival Mall.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is in FESTAC Town, Amuwo Odofin, just off the Lagos-Badagry Expressway — about 15 km from Murtala Muhammed International Airport, minutes from Festival Mall and the Festac First Gate, and roughly 45 minutes from the Lagos Island business district.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 200 rooms: Classic from ₦70,000, Deluxe from ₦80,000, Executive Twin from ₦100,000 and Executive Suite from ₦150,000 a night. Each has an en-suite bathroom, air conditioning, flat-screen TV, work area and free high-speed Wi-Fi; suites add a separate lounge and a second bathroom.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Festac Restaurant serves Nigerian favourites and international dishes for breakfast, lunch and dinner; the Island Bar is the relaxed poolside spot and the Rendezvous Bar the indoor lounge. Dining runs daily 6:30 am-11:00 pm, and the kitchen also handles indoor and outdoor catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a Bodyline-managed gym (daily 6:00 am-9:00 pm, Sundays from noon), secure 24/7 parking under CCTV, conference and event halls for up to several hundred guests, a 24-hour front desk, daily housekeeping and group rates. Check-in is 2:00 pm and check-out 12:00 pm; cards, transfers and cash accepted. The 471-room figure in older listings is from the Golden Tulip era — the hotel now states 200 rooms. No star rating is displayed: the official site makes no star claim. Formerly Golden Tulip Festac Lagos; Golden Tulip management ended in 2018.",
        ],
      },
    ],
  },
  {
    id: 1021,
    slug: "the-blowfish-hotel",
    name: "The Blowfish Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "17 Oju Olobun Close, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 139150,
    image: "https://theblowfishhotel.com/wp-content/uploads/2023/06/lagos-hotel.jpg",
    imageMissing: false,
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Set on a quiet close off Adeola Odeku in Victoria Island, The Blowfish Hotel is a modern boutique stay that packs a surprising amount into one low-rise building. Its fifty rooms and suites run from the entry Level rooms to the Supreme Suite, all furnished in a clean, contemporary style with orthopaedic beds, air conditioning, a safe, a mini-bar and free Wi-Fi. What sets the hotel apart is the food: seven restaurants and bars share the site, from Italian cooking at La Veranda beside the pool to Asian dishes at Woks, Japanese at Izanagi and Lebanese grilling at Mahawis. Outside, an outdoor pool with a poolside bar, a fitness centre and a children's playground give the place a resort feel in the middle of the business district. A 35-delegate conference room, a lounge and round-the-clock reception make it workable for meetings and events as well as for short business trips, family visits and weekend breaks. Laundry and an airport shuttle are available, and Victoria Island offices and shops are close by.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HGZPN5",
    phone: "+234 708 007 0329",
    email: "reservation@theblowfishhotel.com",
    website: "https://theblowfishhotel.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "The Blowfish Hotel | Victoria Island, Lagos",
    metaDescription:
      "The Blowfish Hotel on Oju Olobun Close, Victoria Island — 50 rooms, an outdoor pool, gym and seven restaurants and bars. From ₦139,150 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on 17 Oju Olobun Close, a short walk from Adeola Odeku Street in Victoria Island, close to offices, malls and restaurants. The hotel's own description puts Murtala Muhammed International Airport about 35 minutes away by road.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are fifty rooms and suites in four groups — Level, Focus, Deluxe and Supreme — each with air conditioning, a flat-screen TV, a safe, a mini-bar, tea and coffee facilities and free Wi-Fi. Deluxe rooms add a king-size bed, a sitting area with a couch and complimentary breakfast.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Seven restaurants and bars on site. La Veranda serves Italian food overlooking the pool; Woks covers Chinese, Indian and Thai cooking; the Purple Restaurant serves continental dishes; Izanagi is Japanese and Mahawis is a Lebanese grill. There is also a 24-hour bar and a poolside bar.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor swimming pool, a poolside bar, a fitness centre, a children's playground, a 35-delegate conference room, a lounge, 24-hour reception and security, laundry and dry-cleaning, free Wi-Fi, on-site parking and a supermarket on site. Check-in is 2:00 pm and check-out is 12:00 pm. Cancellations less than 24 hours before arrival attract a full night's charge. No star rating is displayed: the official site states none and aggregators disagree (Google Hotels 5-star, others 4-star).",
        ],
      },
    ],
  },
  {
    id: 1022,
    slug: "leawood-hotel",
    name: "Leawood Hotel",
    city: "Lagos",
    area: "Ajah",
    address: "Km 23, Lekki-Epe Expressway, Ajah, Lekki, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 27000,
    image: "/images/hotels/leawood-hotel.jpg",
    imageMissing: false,
    type: "Boutique",
    facilities: ["Free Wi-Fi", "Restaurant", "Gym", "Parking", "Bar"],
    description:
      "Leawood Hotel sits on the Lekki-Epe Expressway at Km 23 in Ajah, a practical base for anyone doing business or visiting along the Lekki corridor. The three-star boutique hotel lists forty rooms, each with its own balcony, air conditioning, a private bathroom and free Wi-Fi, and its featured Junior Rooms add a city view and space for three guests. Mornings start with a complimentary continental breakfast, and parking — self-park or valet — is free, which matters on this stretch of the expressway. The hotel also offers a restaurant and bar, room service, a gym, laundry and dry-cleaning, a 24-hour front desk and car hire, covering the basics for short business stays and weekend visits alike. Its location is the main draw: Lagos Business School and the Novare Lekki mall are about five minutes away by car, and the Lekki Conservation Centre is roughly ten minutes away. The hotel opened as a boutique property aiming for attentive, personal service at modest rates, and it still trades on that combination of a quiet setting, straightforward comfort and easy expressway access.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-JB882Q",
    metaTitle: "Leawood Hotel | Ajah, Lekki, Lagos",
    metaDescription:
      "Boutique 3-star hotel on the Lekki-Epe Expressway in Ajah, with 40 balcony rooms, free Wi-Fi, complimentary breakfast and parking. From ₦27,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at Km 23 on the Lekki-Epe Expressway, Ajah, on the Sangotedo side of Lekki. Lagos Business School and Novare Lekki are about five minutes away by car; Lekki Conservation Centre is about ten minutes away.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "Forty rooms are listed on current booking channels, including Junior Rooms with a balcony and city view (26 sqm, king bed, sleeps three). Rooms have air conditioning, a private bathroom with a bathtub or shower, a flat-screen TV, a refrigerator and free Wi-Fi. The hotel opened with 43 rooms including Mini and Diplomatic suites.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar on site, with room service and a complimentary continental breakfast served in the morning (7:00-11:00 am on Hotels.com; 7:00-10:00 am on Almosafer — hours differ by source).",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include free Wi-Fi, free on-site self and valet parking, a gym, laundry and dry-cleaning, a 24-hour front desk, a concierge, luggage storage and car hire. Check-in and check-out times are not confirmed on any official site; third-party listings say check-in 12:00-20:00 and check-out before 12:00. Pets are not allowed. No official website could be verified for this hotel, so its details rest on independent listings and should be confirmed with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1023,
    slug: "ibis-lagos-airport",
    name: "ibis Lagos Airport",
    city: "Lagos",
    area: "Ajao Estate",
    address:
      "35/37 Murtala Muhammed International Airport Road, Ajao Estate, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 110000,
    image: "https://www.ahstatic.com/photos/6708_ho_00_p_1024x768.jpg",
    imageMissing: false,
    type: "Budget",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Conference rooms",
    ],
    description:
      "ibis Lagos Airport is the practical choice for travellers who want to be close to Murtala Muhammed International Airport without paying island prices. The hotel stands on Airport Road in Ajao Estate, about five minutes by car from the terminals, and its 188 rooms are set up in the plain, functional ibis style: air conditioning, a desk, a private bathroom and free Wi-Fi throughout the building. Guests can start the day with a hot buffet breakfast, eat at the OOPEN Pasta & Grill restaurant, which serves international and traditional dishes with vegetarian and gluten-free options, or wind down at the ibis Bar. Families get baby cots, high chairs and a playground; business travellers get three meeting rooms, laundry and room service. An outdoor pool and a fitness centre round out the stay, and secure private parking is available for those driving in. The hotel suits short overnight stops, flight crews, airport meetings and anyone who wants a predictable, budget-priced base on the mainland side of the airport.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-JU88GC",
    metaTitle: "ibis Lagos Airport Hotel, Ajao Estate | RoomFinder",
    metaDescription:
      "Budget hotel on Airport Road, Ajao Estate, minutes from Murtala Muhammed Airport, with 188 rooms, a pool, gym and restaurant. From ₦110,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 35/37 Murtala Muhammed International Airport Road, Ajao Estate, about five minutes by car from the airport and roughly 25 minutes from central Lagos. It is a different hotel from ibis Lagos Ikeja on Toyin Street — never confuse the two.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "There are 188 rooms over five floors, each with air conditioning, a desk and a private bathroom. Room types listed on booking channels include a Standard Double Room. Tea and coffee facilities and kitchen facilities are available in rooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "OOPEN Pasta & Grill serves international and traditional cuisine, including vegetarian and gluten-free dishes, and a hot buffet breakfast is available to eat in or take away. The ibis Bar offers drinks in a relaxed setting, and room service is available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include free Wi-Fi, an outdoor swimming pool, a fitness centre, three meeting rooms, a 24-hour front desk, secure private parking, laundry service, an airport shuttle (fee applies), massage treatments and babysitting services. Breakfast costs extra on some booking channels (about ₦15,000 per adult on Traveloka). Check-in and check-out times are not confirmed on any official site; third-party listings say from 14:30 and before 12:00. Accor affiliation needs a phone check before publishing it as Accor-branded: the dedicated Accor property page returns HTTP 410, although Accor's Lagos budget page still lists the hotel.",
        ],
      },
    ],
  },
  {
    id: 1024,
    slug: "elomaz-hotel-maryland",
    name: "Elomaz Hotel",
    city: "Lagos",
    area: "Maryland",
    address:
      "3/5 Immanuel Street, off Mobolaji Bank-Anthony Way, Maryland, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 47000,
    image:
      "https://www.elomazhotels.com/wp-content/uploads/2026/11/maryland-1.png",
    type: "Budget",
    facilities: [
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Elomaz Hotel sits on Immanuel Street in Maryland, Ikeja, a mainland location that trades on easy road access rather than island glamour. From here, Mobolaji Bank-Anthony Way and Ikorodu Road are close by, the local and international airports are about fifteen minutes away, and the hotel suits business trips, training courses and family visits on the mainland. Rooms run from Classic rooms to Business and Deluxe Suites, all with air conditioning, multi-channel DSTV, a mini-bar, an electronic safe and a bathtub, and the larger suites add a separate living area. Downstairs, the restaurant and bar serve local and continental dishes, a rooftop bar gives the hotel an evening draw, and the gym, laundry service, car hire and round-the-clock power cover the practical side of a stay. The conference room and banquet hall are busy with professional courses and events, and the large car park is repeatedly mentioned by guests as a real advantage. It is an affordable, locally run hotel that suits travellers who want comfort and function on the mainland without paying Victoria Island or Ikoyi rates.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LL43VR",
    website: "https://www.elomazhotels.com/",
    metaTitle: "Elomaz Hotel Maryland, Ikeja Lagos | RoomFinder",
    metaDescription:
      "Affordable hotel on Immanuel Street, Maryland, Ikeja, with a rooftop bar, gym, restaurant and banquet hall, close to the airports. From ₦47,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 3/5 Immanuel Street, off Mobolaji Bank-Anthony Way, Maryland, Ikeja — close to the Maryland bus stop and about fifteen minutes' drive from the Ikeja airports, with Ikorodu Road nearby for trips towards the Island.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "En-suite Classic rooms, Business Suites and Deluxe Suites with a living area and bedroom. Rooms have remote-controlled air conditioning, multi-channel DSTV, bathtubs, mini-bars, electronic safes and electronic door locks, with VIP turndown service in business and deluxe rooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar serving local and continental dishes, plus a rooftop bar. The chain's menus cover the Maryland restaurant; the rooftop bar is one of the hotel's best-known features.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a conference room, a banquet hall, a cybercafe, a gym, car hire, laundry, Wi-Fi, 24-hour power and a large car park. Check-in and check-out times are not confirmed on the official site. Note: a swimming pool is claimed by one booking site but denied by a guest review and absent from the official facilities list — do not advertise a pool until the hotel confirms it. This is the independent Elomaz Hotel in Maryland, not the Best Western Plus Elomaz Hotel in Asaba, Delta State. No star rating is displayed: the official site states none.",
        ],
      },
    ],
  },
  {
    id: 1025,
    slug: "the-george-hotel-ikoyi",
    name: "The George",
    city: "Lagos",
    area: "Ikoyi",
    address: "30 Lugard Avenue, Ikoyi, Lagos",
    stars: 5,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 495000,
    image:
      "https://www.thegeorgelagos.com/assets/george-hotel/images/accommodation.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "The George is Ikoyi's quiet answer to the big Lagos hotels: a five-star boutique property set on more than three acres of leafy ground at 30 Lugard Avenue, managed by the Mantis Group. Its sixty-one rooms and suites are spread over five floors, from 25-square-metre Classic Rooms built for business travellers to Studio Rooms with pool and garden views, Executive Rooms with two televisions and a sitting area, Classic Suites with two bathrooms, and one- and two-bedroom penthouses with balconies and kitchenettes. The hotel is themed around the Renaissance, with Renaissance works displayed through the building. Dining centres on the Da Vinci Bar & Restaurant, which serves intercontinental dishes with a wine list chosen by a Master Sommelier and private dining for guests who value discretion. A courtyard swimming pool, a fully equipped gym and four meeting rooms complete the offer. It is a hotel built for diplomats, executives and travellers who want privacy, calm and attentive service rather than scale.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LP7ULT",
    phone: "+234 903 775 5748",
    email: "reservations@thegeorgelagos.com",
    website: "https://www.thegeorgelagos.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "The George Hotel Ikoyi – Luxury Boutique | RoomFinder",
    metaDescription:
      "Five-star boutique hotel on Lugard Avenue, Ikoyi, with 61 Renaissance-themed rooms, a pool, gym and Da Vinci restaurant. From ₦495,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at 30 Lugard Avenue, Ikoyi, on a leafy residential street in one of Lagos's most secure and affluent districts. Victoria Island is about ten minutes away and the airport about forty minutes; the Lagos central business district and Lekki are both within easy reach.",
        ],
      },
      {
        heading: "Rooms & suites",
        paragraphs: [
          "Sixty-one rooms and suites: 26 Classic Rooms (25 sqm, queen bed, work desk, minibar, 24-hour room service), 9 Deluxe Rooms, 12 Studio Rooms (about 37 sqm, lounge seating, pool and garden views), 8 Classic Suites (living room, two bathrooms, pool view), 2 Deluxe Suites and 4 Penthouse Suites, plus 'The Fifth' fifth-floor collection with welcome wine, cookies, fruit and a complimentary minibar. No extra beds in Classic and Executive rooms; baby cots on request.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Da Vinci Bar & Restaurant serves intercontinental cuisine in a Renaissance-themed dining room, with private fine dining and a wine list selected by a Master Sommelier. A Sunday buffet with live music is a regular feature. Buffet breakfast is included for a single occupant.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a courtyard swimming pool, a fully equipped gymnasium, a restaurant and bar, four conference and meeting rooms with full audio-visual facilities including video conferencing (up to 100 people), complimentary high-speed Wi-Fi, complimentary in-room refreshments and 24-hour room service. Check-in is 2:00 pm and check-out 12:00 pm; early check-in and late check-out attract a surcharge. Rates include 5% VAT, 5% Lagos State Consumption Tax and 10% service charge. Distinct from George Residence, a serviced-apartment operator in Parkview Estate — a different property.",
        ],
      },
    ],
  },
  {
    id: 1026,
    slug: "amber-residence-ikoyi",
    name: "Amber Residence Ikoyi",
    city: "Lagos",
    area: "Ikoyi",
    address: "31 Oyinkan Abayomi Drive, Ikoyi, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 82225,
    // Generated stand-in image (the hotel's own site is a domain-parking page
    // and no official photo exists anywhere). Replace with a real photo at claim time.
    image: "/images/hotels/amber-residence-ikoyi.jpg",
    imageMissing: false,
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Gym", "Parking", "Bar"],
    description:
      "Amber Residence Ikoyi sits on Oyinkan Abayomi Drive, one of Ikoyi's quiet, tree-lined streets, and offers a calmer alternative to the busier hotel strips of Victoria Island. The property holds around forty individually furnished rooms, including one-bedroom apartments, each arranged with a separate sitting area and a desk, so longer stays feel more like living somewhere than passing through. An outdoor pool, a restaurant and a bar and lounge cover the basics on site, while a concierge and a 24-hour front desk handle the rest, from laundry to airport transfers. Housekeeping comes on request. The location suits travellers who want Ikoyi's calm without giving up access: the Terra Kulture arts centre is roughly a 25-minute walk away, and the Lekki-Ikoyi Link Bridge, the shops and the restaurants of the neighbourhood are all close by.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MGESKB",
    metaTitle: "Amber Residence Ikoyi | RoomFinder",
    metaDescription:
      "Amber Residence Ikoyi offers apartment-style stays with sitting areas, an outdoor pool and concierge service on Oyinkan Abayomi Drive.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The residence is on Oyinkan Abayomi Drive in Ikoyi, a quiet residential street close to the Lekki-Ikoyi Link Bridge. Terra Kulture is about a 25-minute walk away; the Cathedral of the Holy Cross is roughly a 15-minute drive.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Around 40 rooms including one-bedroom apartments. Rooms have separate sitting areas, desks, air conditioning and flat-screen TVs; some include a refrigerator and electric kettle. Housekeeping is provided on request. Formerly trading as H31 Royal Classic Apartments.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar/lounge; breakfast is included in the room fare according to the property's listing. Ikoyi's restaurants and cafés are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor pool, a concierge, a 24-hour front desk, free self-parking, free Wi-Fi, laundry and dry cleaning, a fitness centre, a spa and wellness area, a business centre and an airport shuttle. No pets, according to the property's listing. Check-in and check-out times are not published on an official site; one listing gives 3:00 PM and 12:00 PM. No star rating is displayed. The property's own website is no longer live, so its details rest on independent listings and should be confirmed with the owner at claim time.",
        ],
      },
    ],
  },
  {
    id: 1027,
    slug: "beni-apartments",
    name: "Beni Apartments",
    city: "Lagos",
    area: "Victoria Island",
    address: "Plot 37 Ahmed Onibudo Street, Victoria Island, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "https://web.archive.org/web/20120217095852im_/http://www.beniapartments.com/images/bed_pic.jpg",
    imageMissing: false,
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Beni Apartments is a nine-storey serviced-apartment block on Ahmed Onibudo Street, right in the middle of Victoria Island and a two-minute drive from the British Embassy. Its sixty apartments are built for stays that last longer than a night or two: every unit has a kitchenette with full cooking facilities, a refrigerator and tea and coffee making equipment, while the larger Classic Deluxe apartments add a separate living room, a dining table and sofas. The building covers the rest of a longer stay as well, with a restaurant serving local and international dishes, an open bar, a large swimming pool, a gym and health club with spa services, and a conference hall for thirty delegates backed by a business centre. Around-the-clock reception and room service, valet parking, laundry, a personal chef on request and an airport shuttle fill in the practical details. The Nigerian Law School and Muri Okunola Park are nearby, and the shops, offices and restaurants of the Island are all within a short drive.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-N2F85F",
    metaTitle: "Beni Apartments Victoria Island | RoomFinder",
    metaDescription:
      "Beni Apartments on Ahmed Onibudo Street, Victoria Island, offers 60 serviced apartments with kitchenettes, a pool, gym and restaurant from ₦40,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The apartments stand on Ahmed Onibudo Street off Adeola Hopewell, in the heart of Victoria Island — about two minutes by car from the British Embassy, near the Nigerian Law School and Muri Okunola Park, with the Island's offices, malls and restaurants close by.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "There are 60 apartments: 11 Classic Twin (twin beds, kitchenette, balcony or terrace) and 49 Classic Deluxe (larger bed, separate living room with kitchenette, dining table for four, sofas). All units have air conditioning, satellite TV, a refrigerator and tea/coffee facilities.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serving local and international dishes, an open bar, and complimentary breakfast according to the property's listing. Personal chef service is available on request, and 24-hour room service runs throughout.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a large swimming pool, a gym and health club with spa services, a conference hall for 30 delegates, a business centre, free Wi-Fi, free uncovered parking, valet service, laundry, babysitting and an airport shuttle at a nominal fee. Children stay free (crib and rollaway bed available); pets are not allowed. Check-in and check-out times are not published on an official site; one listing gives 12:00 PM for both. No star rating is displayed. The property's own website is no longer live, so its details rest on independent listings and should be confirmed with the owner at claim time.",
        ],
      },
    ],
  },
  {
    id: 1028,
    slug: "the-avenue-suites",
    name: "The Avenue Suites",
    city: "Lagos",
    area: "Victoria Island",
    address: "1390 Tiamiyu Savage Street, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 165000,
    image:
      "https://avenue-suites.com/assets/img/avenue-gallery/lagos-the-avenue-suites-photo-003.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Restaurant", "Parking", "Bar"],
    description:
      "The Avenue Suites stands on Tiamiyu Savage Street, facing the Eko Atlantic shoreline at the edge of Victoria Island, and presents itself as a lifestyle stay rather than a plain hotel. Its forty rooms are modern and soundproofed, fitted with flat-screen TVs, mini-bars and electric kettles, and some look out over the sea. The ground floor is built around food and drink: the DT Avenue restaurant serves fusion dishes alongside African and international cooking, the lobby bar pours signature cocktails, an outdoor coffee spot handles slower mornings, and a casino card room and the Mr. Panther lounge cover the evenings. A buffet breakfast is served each morning, and a scenic terrace gives guests somewhere to sit above the street. The location suits both business and leisure — the Nigerian National Museum is about ten minutes away, the Terra Kulture arts centre is a short drive, and the airport is roughly twenty-two minutes by car.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Q5H955",
    phone: "+234 807 222 7722",
    email: "info@avenue-suites.com",
    website: "https://avenue-suites.com/",
    metaTitle: "The Avenue Suites Victoria Island | RoomFinder",
    metaDescription:
      "The Avenue Suites on Tiamiyu Savage Street, Victoria Island, offers 40 soundproofed rooms and suites with a fusion restaurant, lobby bar and terrace.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The suites stand at 1390 Tiamiyu Savage Street, Victoria Island, directly opposite the Eko Atlantic / former Bar Beach area. The Nigerian National Museum is about 10 minutes away; Necom House, Tafawa Balewa Square and Terra Kulture are a short drive; the airport is about 22 minutes by car.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "There are 40 modern, soundproofed rooms (older material lists 65 apartments in Classic, Deluxe, Executive and Royal Suite categories). Rooms have LCD TVs, mini-bars, electric kettles, refrigerators, reading tables and walk-in showers; select rooms have sea views. No kitchenette is mentioned on the official site.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "DT Avenue à la carte fusion restaurant (international and African cuisine), Avenue Lobby Bar with signature cocktails, Vicky outdoor luxury coffee experience, and a casino card room. Buffet breakfast is served every morning. A nearby restaurant, L'Afric, is about a 13-minute walk away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a scenic terrace, complimentary Wi-Fi throughout, the Mr. Panther lounge and a casino card room. Older listings mention a swimming pool, gym, event hall, car hire and laundry, but these do not appear on the current official homepage. Check-in and check-out times are not published on the official site; one listing gives 2:00 PM and 12:00 noon. No star rating is displayed.",
        ],
      },
    ],
  },
  {
    id: 1029,
    slug: "pearl-court-residence",
    name: "Pearl Court Residence",
    city: "Lagos",
    area: "Ikoyi",
    address: "204 Aso Street, Parkview, Onikoyi Estate, Ikoyi, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60720,
    image: "https://web.archive.org/web/20111212044221im_/http://pearlcourthotel.com/appres/images/rooms_icons/view3_je3kvh8etj27n6sujhxe.JPG",
    imageMissing: false,
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Parking",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Pearl Court Residence sits inside Parkview Estate, one of Ikoyi's quietest gated neighbourhoods, on Aso Street a short walk from the Lekki-Ikoyi Link Bridge. The property is built around apartment-style rooms rather than standard hotel rooms: each has a small lounge, a king-size bed, a desk and an en-suite bathroom with a bathtub, which makes it a comfortable base for stays of several days. A swimming pool, restaurant and bar and lounge cover the daytime and evenings on site, while an event hall and conference facilities handle small gatherings, and 24-hour reception and housekeeping keep things running. The location is the main draw — Ikoyi Golf Club is a few minutes' drive away, the bridge puts Lekki within easy reach, and the estate itself is secure and residential, a world away from the traffic of the Island.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-R24VWF",
    metaTitle: "Pearl Court Residence Ikoyi | RoomFinder",
    metaDescription:
      "Pearl Court Residence in Parkview, Ikoyi, offers apartment-style rooms with a pool, restaurant and bar, close to the Lekki–Ikoyi Link Bridge.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The residence is at 204 Aso Street, Parkview, Onikoyi Estate, Ikoyi — a gated residential estate about 500 metres from the Lekki-Ikoyi Link Bridge, roughly a 4-minute drive from Ikoyi Golf Club and about 6 minutes from Lagos City Mall.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Apartment-style rooms with a small lounge — Signature Room and Business Room, each with one king bed sleeping three, a desk, wardrobe, flat-screen TV, couch and en-suite bathroom with a bathtub. No kitchenette is mentioned in any listing.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar and lounge; a nightclub is also listed for the property. Parkview and the surrounding Ikoyi streets have further restaurants a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor swimming pool, a restaurant, a bar, an event hall, a conference facility, a business centre, laundry, a concierge, 24-hour reception, an elevator, a terrace and housekeeping. A gym and hot tub are listed by one aggregator. Check-in and check-out times are not published on an official site; listings disagree (2:00 PM vs 1:00 PM check-in, 12:00 PM check-out). No star rating is displayed. The property's own website is no longer live, so its details rest on independent listings and should be confirmed with the owner at claim time.",
        ],
      },
    ],
  },
  {
    id: 1030,
    slug: "the-habitat-suites-lekki",
    name: "The Habitat Suites",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "20 Caroline Atuonah Street, off Durosinmi Etti Drive, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 110000,
    image:
      "https://www.habitatsuiteslagos.com.ng/wp-content/uploads/2023/09/executive-1024x683.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "The Habitat Suites brings its suites-and-apartments format to Lekki Phase 1, on Caroline Atuonah Street off Durosinmi Etti Drive. The idea is a furnished flat rather than a standard hotel room: a bedroom, a separate living area and a kitchen, with daily housekeeping, fast WiFi, a smart TV and air conditioning included. The building sits in a quiet residential street a short drive from Admiralty Way, so guests get the restaurants, shops and nightlife of Lekki Phase 1 without staying on a main road. The brand has run the same format near the airport in Ajao Estate for years, and its Lekki branch is aimed at the same kind of stay — business trips, relocations and longer visits where cooking, working and spreading out matter more than a lobby. Security runs round the clock and parking is on site. Rates start around ₦110,000 a night and move with dates and unit size, so the figure here is a guide rather than a fixed tariff.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-R57ACG",
    phone: "+234 802 274 5543",
    website: "http://habitatsuiteslagos.com.ng/",
    metaTitle: "The Habitat Suites Lekki | RoomFinder",
    metaDescription:
      "Serviced suites and apartments in Lekki Phase 1, Lagos, with kitchens, daily housekeeping and WiFi, off Durosinmi Etti Drive.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The suites stand at 20 Caroline Atuonah Street, off Durosinmi Etti Drive, Lekki Phase 1 — a residential street inside Lekki Phase 1, close to Admiralty Way and the Lekki-Ikoyi Link Bridge for Ikoyi and Victoria Island. The brand's other two sites are in Ajao Estate, near Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Furnished suites and apartments with a bedroom, a living area and a kitchen. Official photos show leather sofas, a wall-mounted TV, a mini-fridge and air conditioning. Daily housekeeping is included. Named unit types for the Lekki branch are not published, so sizes and bed counts should be confirmed with the property.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Each unit has a kitchen for self-catering. The brand runs a restaurant at its Ajao Estate site; no restaurant is confirmed for the Lekki branch, and Lekki Phase 1's restaurants along Admiralty Way are minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include fast WiFi, a smart TV, air conditioning, 24/7 security, on-site parking and daily housekeeping. The official website still shows the Lekki branch as 'Coming soon' even though the brand advertises it as open on its official social pages — confirm the current position with the owner at claim time. No email address is published. The verified photo comes from the official site's media library and is not labelled by branch, so it may show an Ajao Estate suite rather than a Lekki unit.",
        ],
      },
    ],
  },
  {
    id: 1031,
    slug: "villa-angelia-ikoyi",
    name: "Villa Angelia",
    city: "Lagos",
    area: "Ikoyi",
    address: "6 Okunola Martins Close, off Okotie Eboh Street, off Awolowo Road, Ikoyi, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 180000,
    image:
      "https://villaangeliahotels.com/_next/image?url=%2Fvilla_angelia%2Fimages%2Fmaster-suite.jpg&w=1200&q=75",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Kitchenette",
    ],
    description:
      "Villa Angelia began on a quiet close off Awolowo Road in Ikoyi, and the Ikoyi house is still the brand's home base — a low-key, leafy address minutes from the business district. Alongside its classic and deluxe rooms, the house sells two proper apartment units: a One-Bedroom Apartment in Annex 1 from ₦180,000 a night, and a Two-Bedroom Maisonette in the Main Building from ₦270,000, with two king-size bedrooms, a separate living room and a kitchenette for stays of up to four people. Everything is serviced around the clock, and the shared facilities give apartment guests more than a flat on its own — a pool and gym, the Paradise Bar, the Fusion African Restaurant, laundry, and the Villa Dome event hall next door for weddings and corporate events. Check-in is from 2pm and check-out by noon, rates include VAT, and bookings can be cancelled free up to 24 hours ahead. It suits executives and families who want Ikoyi quiet with hotel service attached.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-T6QR7J",
    phone: "+234 810 568 6003",
    email: "info@villaangeliahotels.com",
    website: "https://villaangeliahotels.com/hotels/ikoyi",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Villa Angelia Ikoyi | RoomFinder",
    metaDescription:
      "Serviced one- and two-bedroom apartments in Ikoyi with a kitchenette, pool, gym and restaurant, off Awolowo Road. From ₦180,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The house is at 6 Okunola Martins Close, off Okotie Eboh Street, off Awolowo Road, Ikoyi — a quiet residential close in leafy Ikoyi, minutes from the business district and a short drive from Victoria Island over Falomo Bridge.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-Bedroom Apartment (Annex 1, queen bed, shower) from ₦180,000; Two-Bedroom Maisonette (Main Building, two king beds, living room, kitchenette, sleeps 4) from ₦270,000. Junior and Signature Suites add separate living rooms. All units are serviced around the clock, with good linen and workspace wiring.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Fusion African Restaurant on site, plus the Paradise Bar. Bed-and-breakfast rates include one breakfast per night (two for the maisonette). The maisonette's kitchenette allows light self-catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a swimming pool, a gym, WashPRO laundry, high-speed internet, secure parking and the Villa Dome event hall for weddings, birthdays and corporate events. Check-in is from 2:00 PM, check-out by 12:00 noon; rates include VAT; free cancellation up to 24 hours before check-in. No star rating is published. This listing covers the apartment units; Villa Angelia is a boutique hotel first, and the verified photo is the Master Suite, not one of the apartment units.",
        ],
      },
    ],
  },
  {
    id: 1032,
    slug: "limewood-villa",
    name: "Limewood Villa",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "21A Babatunde Dabiri Street, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image:
      "https://limewoodvillahotel.com/assets/images/rooms/apartment-lite-1.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Parking",
      "Bar",
      "Kitchenette",
    ],
    description:
      "Limewood Villa is a boutique hotel and serviced-apartment house on Babatunde Dabiri Street in Lekki Phase 1, a short run from Victoria Island. Its six room categories cover short business stays, but the two apartments are the reason it belongs in this batch: the Lime Apartment Lite from ₦250,000 a night and the Lime Apartment Luxe from ₦350,000, both fully serviced and individually designed, with a living room, a fitted kitchen and breakfast included. The shared side of the house is generous — Woodbar restaurant for breakfast and dinner, a pool with a pool bar, a garden terrace for quiet hours and a rooftop sports bar with a pool table and big screens. High-speed WiFi runs throughout, the front desk is staffed round the clock, and the team confirms availability by phone or WhatsApp, including for stays of a few months. It fits travellers who want a flat of their own with a hotel's restaurant, pool and front desk attached.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-UR53KA",
    phone: "+234 805 030 0881",
    email: "info@limewoodvillahotel.com",
    website: "https://limewoodvillahotel.com/",
    metaTitle: "Limewood Villa Lekki | RoomFinder",
    metaDescription:
      "Boutique hotel and serviced apartments in Lekki Phase 1 with a pool, Woodbar restaurant and breakfast included. Apartments from ₦250,000.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The villa is at 21A Babatunde Dabiri Street, Lekki Phase 1 — in the heart of Lekki Phase 1, close to Victoria Island and Admiralty Way's restaurants and shops.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two fully serviced apartments: Lime Apartment Lite (₦250,000) and Lime Apartment Luxe (₦350,000). Official photos show a furnished living room with a sofa and bar area plus a fitted kitchen. Six room categories (Standard to Executive Suite, ₦120,000–₦200,000) sit alongside them. Stays from a night to a few months are invited.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Breakfast is complimentary with every stay, served at Woodbar, the on-site restaurant, which is also open to Lagos at large for dinner. A pool bar and a rooftop sports bar cover drinks.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a swimming pool, a pool bar, a garden terrace, a rooftop sports bar, a lobby lounge, high-speed WiFi and a 24-hour front desk. Availability is confirmed by phone or WhatsApp after an enquiry. Check-in and check-out times are not published on the official site (third-party listings say 2:00 PM and 12:00 noon) and no star rating is published.",
        ],
      },
    ],
  },
  {
    id: 1033,
    slug: "george-residence-ikoyi",
    name: "George Residence",
    city: "Lagos",
    area: "Ikoyi",
    address: "6 Olufemi Pedro Street, Parkview Estate, Ikoyi, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image:
      "https://georgeresidence.com/wp-content/uploads/2025/08/GR-288-copy-1024x614.webp",
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Gym", "Parking", "Kitchenette"],
    description:
      "George Residence is a serviced-apartment operator rather than a hotel, and its Ikoyi portfolio is its flagship: fully furnished two- and three-bedroom apartments and penthouses spread across central Ikoyi, Parkview Estate and Banana Island Road, from 132 square metres up to 350. Each flat comes with a private kitchen, high-speed WiFi, backup power, round-the-clock security and housekeeping, with a pool and gym for guests — the setup is built for executives, diplomats and families who need a home, not a room, near the business districts. Check-in is 3pm and check-out is noon, the minimum stay is a single night, and monthly and quarterly rates drop for longer assignments. The head office sits at 6 Olufemi Pedro Street in Parkview Estate, and the exact address of a booked apartment is shared once the booking is confirmed. Rates start at ₦250,000 a night and move with the area and the size of the flat, so the figure is a starting point rather than a fixed price.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-WUFCFQ",
    phone: "+234 907 788 9944",
    email: "info@georgeresidence.com",
    website: "https://georgeresidence.com/ikoyi/",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "George Residence Ikoyi | RoomFinder",
    metaDescription:
      "Luxury serviced apartments in Ikoyi from ₦250,000 a night — 2- and 3-bedroom flats with kitchens, housekeeping and 24-hour support.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Apartments across three pockets of Ikoyi — central Ikoyi, Parkview Estate and Banana Island Road — with the head office at 6 Olufemi Pedro Street, Parkview Estate. Victoria Island is a short drive over Falomo Bridge and Lekki is reachable over the Link Bridge. Exact apartment addresses are shared at booking confirmation.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two- and three-bedroom apartments and penthouses, 132–350 sqm, sleeping 4–6 guests. Every unit is fully furnished with a private kitchen, high-speed WiFi, backup power and 24-hour security. Housekeeping is included. Named units include Olive, Kava, Filbert, Clover, Burdock and the Ormonde penthouse suite.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is part of the apartment offer — each flat has its own private kitchen for self-catering. Ikoyi's restaurants, clubs and supermarkets are minutes away, and the sister hotel George Residence TLC in Lekki has a restaurant.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a pool and gym for guests, 24-hour guest support by phone, WhatsApp or email, and reduced monthly/quarterly rates. Check-in is 3pm, check-out 12 noon, minimum stay one night. Booking is direct on the website, by WhatsApp or by phone; the operator states direct booking is always its lowest price. No star rating is published. Distinct from The George hotel at 30 Lugard Avenue — a different property.",
        ],
      },
    ],
  },
  {
    id: 1034,
    slug: "proof-residence",
    name: "Proof Residence",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "6a Kingsley Odo Close, off Chief Collins Street, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image:
      "https://proofhotels.com/mylounge/uploads/2024/10/best-oniru-hotel-deluxe-room-1.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Parking", "Kitchenette", "Spa"],
    description:
      "Proof Residence is the shortlet-apartment side of Proof Hotel & Lounge, tucked into Kingsley Odo Close off Chief Collins Street in Lekki Phase 1. The flats are sold by name — a Two-Bedroom Suite from ₦150,000 a night, Russet and Greige Suites for up to six guests at ₦268,750, and the Serpia Suite for solo travellers and couples — and every unit is set up for actually living in: a fully equipped kitchen, a washing machine, a private bathroom and a terrace or balcony, with uninterrupted power and high-speed WiFi for remote work. Guests also get the hotel side's outdoor pool and spa. The pitch is aimed at digital nomads, families and longer stays, with Elegushi Beach a short drive east and the restaurants of Lekki Phase 1 close by. Pricing is presented as transparent, with a refundable security deposit and no hidden cleaning, diesel or service fees on top of the booked rate.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-XGCNTW",
    phone: "+234 913 333 8000",
    email: "reservations@prooflounge.co.uk",
    website: "https://proofhotels.com/proof-residence/",
    metaTitle: "Proof Residence Lekki | RoomFinder",
    metaDescription:
      "Shortlet serviced apartments in Lekki Phase 1 with full kitchens, 24/7 power, a pool and spa. Two-bedroom suites from ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The residence is at 6a Kingsley Odo Close, off Chief Collins Street, Lekki Phase 1 — a quiet close inside Lekki Phase 1, near Admiralty Way and a short drive from Elegushi Beach. The sister Proof Hotel & Lounge is nearby at 8 Rafiat Ayinke Tinubu Close, off T. F. Kuboye Street, Oniru.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Shortlet suites with kitchens and washing machines: Two-Bedroom Suite (up to 6 guests, ₦150,000), Russet and Greige Suites (up to 6 guests, ₦268,750) and the Serpia Suite for one or two guests. Units have a terrace or balcony, a private bathroom and a seating area, with PS4 and Netflix in the listing details.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Each apartment has a fully equipped kitchen for self-catering. The sister hotel has a restaurant and lounge, and Lekki Phase 1's restaurants are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include an outdoor pool open all year, a spa, a steam room, a hot tub, a terrace, 24-hour reception and laundry service. A refundable security deposit is standard; the official page states no hidden cleaning fees, diesel surcharges or service fees. Check-in and check-out times are not published on the residence page, and no star rating is published for the Residence itself.",
        ],
      },
    ],
  },
  {
    id: 1035,
    slug: "dominion-court-apartments",
    name: "Dominion Court Apartments",
    city: "Lagos",
    area: "Ojodu Berger",
    address: "19/21 Dipo Abe Street, Ojodu Berger, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image:
      "https://dominioncourt.com.ng/wp-content/uploads/2024/08/Dominion-court-apartment-2-bedroom-apartment-1.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Parking",
      "Bar",
      "Kitchenette",
    ],
    description:
      "Dominion Court Apartments sits on Dipo Abe Street in Ojodu Berger, a short drive from both of Lagos's airports — about ten to fifteen minutes from either terminal. The property offers spacious apartments with kitchenettes, led by the Deluxe Apartment, a one-bedroom flat that sleeps two adults and two children, with a living area, a television, sofas and a coffee table. A restaurant, a lounge bar and a games and bush bar cover food and evenings, while a swimming pool, a gym, laundry, DSTV and air conditioning cover the rest of a stay. Security runs 24 hours, Wi-Fi is free, and airport transportation can be arranged. The location suits travellers who want to be close to the airports and the mainland business districts without paying island rates, and the apartment format suits families and longer stays better than a standard hotel room.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Y94DNJ",
    phone: "+234 703 882 8418",
    email: "booking@dominioncourt.com.ng",
    website: "https://dominioncourt.com.ng/",
    metaTitle: "Dominion Court Apartments | Ojodu Berger, Lagos",
    metaDescription:
      "Serviced apartments in Ojodu Berger, Lagos, with kitchenettes, a pool, restaurant, gym and 24/7 security, minutes from both airports.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The apartments stand at 19/21 Dipo Abe Street, Ojodu Berger, Lagos — about 10–15 minutes from both Murtala Muhammed International Airport and the domestic terminal, with easy access to the mainland business districts and Ikeja.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Apartments with kitchenettes, led by the Deluxe Apartment — a spacious one-bedroom flat for two adults and two children, with a living area, television, sofas and a coffee table. Two-bedroom apartments are also listed on the official site. All units have air conditioning, DSTV and free Wi-Fi.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant serves local and international dishes, with a lounge bar and a games and bush bar for evenings. Each apartment's kitchenette allows light self-catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include a swimming pool, a gym, a restaurant, a lounge bar, a games and bush bar, laundry service, 24/7 security and free Wi-Fi, with airport transportation available on request. Check-in and check-out times are not published on the official site, so confirm them with the property before arrival. No star rating is published; the site describes the property as luxury.",
        ],
      },
    ],
  },
];

/** One real hotel by slug, from the data file. */
export function getRealHotelBySlug(slug: string): Hotel | undefined {
  return realHotels.find((h) => h.slug === slug);
}

