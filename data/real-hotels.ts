import type { Hotel } from "@/types";

/**
 * The real Lagos hotels on RoomFinder — batch 1 (researched 4 Dec 2026,
 * docs/lagos-batch-1-research.md). These are the directory listings:
 * every hotel here is UNCLAIMED until its owner claims it and the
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
    image: "/hotel-photo-coming-soon.svg",
    imageMissing: true,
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
    image: "/hotel-photo-coming-soon.svg",
    imageMissing: true,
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
];

/** One real hotel by slug, from the data file. */
export function getRealHotelBySlug(slug: string): Hotel | undefined {
  return realHotels.find((h) => h.slug === slug);
}

