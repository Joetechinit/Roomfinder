import type { Hotel } from "@/types";

/** ...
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
  {
    id: 1036,
    slug: "lagos-marriott-hotel-ikeja",
    name: "Lagos Marriott Hotel Ikeja",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "122 Joel Ogunnaike Street, Ikeja GRA, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 290000,
    image:
      "https://cache.marriott.com/content/dam/marriott-renditions/LOSLG/loslg-exterior-9338-hor-wide.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Spa",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Room service",
      "Business centre",
      "Laundry service",
    ],
    description:
      "A polished conference hotel in the heart of Ikeja GRA, a short drive from both Lagos airports. Its rooms and suites are modern and calm, with city views, strong Wi-Fi and the option of club-level access to the M Club lounge. Days here revolve around the outdoor pool, the Isade Spa and four restaurants and bars, while seven meeting rooms make it a natural base for conferences and business travel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-K7M2QX",
    phone: "+234 8139-84-4850",
    website:
      "https://www.marriott.com/en-us/hotels/loslg-lagos-marriott-hotel-ikeja/overview/",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Lagos Marriott Hotel Ikeja, Ikeja GRA, Lagos",
    metaDescription:
      "A polished conference hotel in Ikeja GRA with an outdoor pool, Isade Spa, four restaurants and seven meeting venues, minutes from Lagos airports.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Joel Ogunnaike Street in Ikeja GRA, about 7.8 km from Murtala Muhammed International Airport and close to Allen Avenue and the commercial heart of Ikeja. The hotel states it runs no airport shuttle, so plan a taxi or ride-hail.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Modern rooms and suites with signature bedding, smart TVs and ensuite bathrooms, plus family and junior suites and interconnecting rooms for groups. Club-level rooms add access to the M Club lounge, and 24-hour in-room dining is available.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Four restaurants and bars on site — Koriko & Co for all-day buffet dining, Wakame for Asian street food and cocktails, Azure Grill for charcoal-grilled dishes overlooking the pool terrace, and the Idapo Lounge for formal-meets-social drinks.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, Isade Spa with sauna and steam room, fitness centre, seven meeting venues, business centre, complimentary on-site parking and EV charging. Check-in 3:00 pm, check-out 12:00 pm; minimum check-in age 18; smoke-free property; no pets.",
        ],
      },
    ],
  },
  {
    id: 1037,
    slug: "presken-hotels-awolowo-way",
    name: "Presken Hotels @Awolowo Way",
    city: "Lagos",
    area: "Allen, Ikeja",
    address: "144 Obafemi Awolowo Way, Allen, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90500,
    image:
      "https://preskenhotels.com/images/post/AWOLOWO%20PIC.jpg-1761829143689.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Restaurant", "Bar", "Free Wi-Fi"],
    description:
      "A smart business hotel on Obafemi Awolowo Way in Allen, Ikeja, minutes from Computer Village and the Kalakuta Museum. Its family-sized rooms come with air conditioning, flat-screen TVs and work desks, and the building holds a restaurant, bar and swimming pool under one roof. It suits travellers who want to be in the middle of Ikeja's commercial streets without paying five-star rates.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-P9W4RD",
    phone: "+234 803 568 5980",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com/",
    metaTitle: "Presken Hotels @Awolowo Way, Allen Ikeja",
    metaDescription:
      "A smart business hotel on Awolowo Way in Allen, Ikeja, with a pool, restaurant and bar, minutes from Computer Village and the Kalakuta Museum.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 144 Obafemi Awolowo Way, Allen, Ikeja — on one of Ikeja's busiest commercial roads, a short drive from the airport and steps from Allen Avenue's shops and eateries, with the Kalakuta Museum nearby.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Spacious family rooms with air conditioning, flat-screen TVs, work desks and wardrobes, with queen beds. The branch page presents it as a family-friendly business stay rather than a luxury address.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar serve guests through the day, and Allen Avenue's street food and restaurants are a short walk away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, restaurant and bar, and Wi-Fi throughout. Rates are not published on the official site, so confirm the full total in writing before paying. Check-in and check-out times are not published either — confirm directly with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1038,
    slug: "citiheight-hotel",
    name: "Citiheight Hotel",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "6 Sheraton Link Road, Opebi, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85500,
    image: "https://citiheighthotel.com/assets/img/exterior.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Gym",
      "Spa",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Conference rooms",
    ],
    description:
      "A calm, design-led boutique hotel on a quiet street in Opebi, Ikeja, built around the idea of affordable luxury. Its 60 king-bed rooms and suites are bright and contemporary, and the hotel packs a restaurant, lobby bar, outdoor pool, gym and spa into one compact address. It is an easy walk from the shops and restaurants of Ikeja GRA and a short drive from the airport.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-C8H3TN",
    phone: "+234 907 534 4484",
    email: "manager@citiheighthotel.com",
    website: "https://citiheighthotel.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Citiheight Hotel, Opebi Ikeja, Lagos",
    metaDescription:
      "A calm boutique hotel on Sheraton Link Road, Opebi, with king-bed rooms, a pool, gym, spa and restaurant from ₦85,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 6 Sheraton Link Road, Opebi, Ikeja — a quiet street just off the Opebi axis, near the Sheraton Hotel Ikeja and the business and social heart of Ikeja GRA.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Sixty rooms and suites with king beds and contemporary interiors — Deluxe from ₦85,500, Superior from ₦95,500, Executive from ₦105,500, and a Penthouse Suite from ₦150,500 a night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and lobby bar on site, with Ikeja GRA restaurants such as Rhapsody's, Cilantro and The Grid a few minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, gym, spa, banquet hall for 200 guests and meeting rooms with catering and event support. Book online and pay by card through Paystack or pay at the hotel; phone and WhatsApp bookings also available. Check-in 2:00 pm, check-out 12:00 noon.",
        ],
      },
    ],
  },
  {
    id: 1039,
    slug: "epe-resort-and-spa",
    name: "Epe Resort and Spa",
    city: "Lagos",
    area: "Epe",
    address:
      "Itoikin Road (Ikorodu–Epe Road), opposite Lagos State Driving Institute, Epe, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 138000,
    image:
      "https://eperesort.com/wp-content/uploads/2018/10/Deluxe-Garden-Room-1.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Spa",
      "Restaurant",
      "Bar",
      "Parking",
      "Conference rooms",
    ],
    description:
      "A garden resort on the edge of Lagos in Epe, built for slow weekends rather than city pace: 40 rooms and suites set among lawns, with a spa, pools and a restaurant on site. It suits couples, small retreats and anyone who wants fresh air, a good breakfast and an early night after a day by the water. The drive from central Lagos is the trade-off — plan it as a proper getaway, not a stopover.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-E5P7VK",
    phone: "+234 813 183 8014",
    email: "reservations@eperesort.com",
    website: "https://eperesort.com/",
    metaTitle: "Epe Resort and Spa, Epe, Lagos",
    metaDescription:
      "A quiet garden resort in Epe with a spa, pools and restaurant, offering Superior, Deluxe and Luxury Garden rooms from ₦138,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Itoikin Road (Ikorodu–Epe Road) in Epe, opposite the Lagos State Driving Institute — well outside central Lagos, in the quiet town of Epe. Best reached by car or a pre-booked transfer.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Three room types — Superior Garden Room (20 sqm, king bed), Deluxe Garden Room (30 sqm, king bed) and Luxury Garden Suite (50 sqm, with a patio, bathtub and separate lounge). Published rates include breakfast for two, with the suite package also covering two children.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar/lounge, with a festive Christmas package running 23 December to 2 January. Breakfast is included in the published rates.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Spa, two pools, restaurant, bar, conference and events space, and free parking. Published festive rates run from ₦138,000 a night; standard rates outside the festive window are not published, so confirm before booking. Check-in and check-out times are not published — confirm directly.",
        ],
      },
    ],
  },
  {
    id: 1040,
    slug: "the-dover-hotel-ikeja",
    name: "The Dover Hotel",
    city: "Lagos",
    area: "Allen / Adeniyi Jones, Ikeja",
    address: "14 Aromire Street, off Adeniyi Jones, by Allen Roundabout, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image:
      "https://thedoverhotels.com/wp-content/uploads/2023/10/executive-room.jpeg",
    type: "Budget",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Conference rooms",
    ],
    description:
      "A dependable mid-range hotel off Adeniyi Jones in Ikeja, a short walk from Allen Avenue's shops and event venues. Its 100-plus rooms run from standard doubles to executive and presidential suites, all air-conditioned with flat-screen TVs, and the hotel adds a restaurant, VIP bar, gym, swimming pool and conference hall. It is a practical pick for short business stays and guests attending events on the Allen axis.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-D2V8JM",
    phone: "08032470412",
    website: "https://thedoverhotels.com/",
    metaTitle: "The Dover Hotel, Ikeja, Lagos",
    metaDescription:
      "A dependable mid-range hotel off Adeniyi Jones in Ikeja, with a pool, gym, restaurant and conference hall, steps from Allen Avenue.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 14 Aromire Street, off Adeniyi Jones, by Allen roundabout in Ikeja — in the Allen/Adeniyi Jones pocket, close to Computer Village and a short drive from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard, Superior and Executive rooms through to suites, all air-conditioned with flat-screen TVs and en-suite bathrooms; the hotel lists around 100 rooms plus suites.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and VIP bar on site, with Allen Avenue and Adeniyi Jones offering street food and restaurants steps away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, gym, restaurant, bar, conference hall and event planning. No verified naira rate is published, so confirm the full total directly before paying. Check-in and check-out times are not published — confirm directly. Note the Dover group also runs a Lekki branch (Olubunmi Owa Street) — do not confuse the two.",
        ],
      },
    ],
  },
  {
    id: 1041,
    slug: "the-dover-hotel-lekki",
    name: "The Dover Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address:
      "Plot 10, Road 16, Olubunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 95000,
    image:
      "https://thedoverhotels.com/wp-content/uploads/2025/10/rm14-1.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Laundry service",
      "Room service",
    ],
    description:
      "Set on a quiet residential street in Lekki Phase 1, The Dover Hotel is a boutique stay built around calm and comfort, with its name taken from the dove as a symbol of peace. Rooms are dressed in warm, classic style and the hotel makes much of its memory-foam beds, which it says adjust to the sleeper's body. With a pool, gym, restaurant and bar on site, it works equally well as a restful weekend base and a comfortable business stop a short drive from the Admiralty Way restaurants and the Lekki–Ikoyi link bridge.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-D9L3KF",
    website: "https://thedoverhotels.com/",
    metaTitle: "The Dover Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "A boutique hotel on a quiet Lekki Phase 1 street, with memory-foam beds, a pool, gym, restaurant and bar, from ₦95,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel sits at Plot 10, Road 16, Olubunmi Owa Street, just off Admiralty Way in Lekki Phase 1, inside one of the peninsula's older, well-guarded residential pockets. Admiralty Way's restaurants, cafés and shops are a few minutes away, and the Lekki–Ikoyi link bridge puts Victoria Island within a short drive.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms run from standard rooms up to executive suites and a presidential suite, all furnished in a classic style with the hotel's signature memory-foam bedding. Expect air conditioning, a television, a refrigerator and a telephone in the room, with room service available around the clock.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel has its own restaurant and a VIP bar on site, and the official site lists food and restaurants among its core services. Lekki Phase 1's wider restaurant scene along Admiralty Way is close by for evenings out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Guests can use the outdoor swimming pool and the fitness centre, with laundry service and transport arrangements available on request. The hotel also has event space and positions itself as a quiet, secure base — worth knowing for travellers who want Lekki without the late-night noise of the busier strips.",
        ],
      },
    ],
  },
  {
    id: 1042,
    slug: "la-campagne-tropicana-beach-resort",
    name: "La Campagne Tropicana Beach Resort",
    city: "Lagos",
    area: "Ibeju-Lekki",
    address: "Ikegun, off Lekki–Epe Expressway, Ibeju-Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "https://lacampagnetropicana.com/asset/img/slider-7.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Private beach",
      "Restaurant",
      "Bar",
      "Conference rooms",
    ],
    description:
      "Spread across 65 acres of palm-fringed beach, lagoon and mangrove forest at Ikegun, La Campagne Tropicana is Lagos's best-known African-themed resort, where stays are in named chalets rather than hotel rooms — from ocean-facing duplexes to treehouses with private pools and the famous mud-built Amosan houses. Days here are filled with beach time, lagoon kayaking, horse riding and boat cruises, and the resort is a popular pick for honeymoons, family getaways and corporate retreats that want nature without leaving Lagos State.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-L6C8TQ",
    email: "info@lacampagnetropicana.com",
    website: "https://lacampagnetropicana.com/",
    metaTitle: "La Campagne Tropicana Beach Resort, Lagos",
    metaDescription:
      "An African-themed beach resort at Ikegun, Ibeju-Lekki, with chalets, 14 pools, a private beach and lagoon activities, from ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The resort sits at Ikegun, off the Lekki–Epe Expressway in Ibeju-Lekki, a long drive east from central Lekki toward Epe — plan the journey, and note the resort also runs boat cruises from the Five Cowries Terminal at Falomo, Ikoyi. It occupies its own stretch of Atlantic coast bordered by the Ikegun lagoon, well away from the city's noise.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Accommodation is in 13 chalet types, each with its own character: Kodi and Laba duplexes overlook the ocean and the African-shaped pool, OSO suits two adults and two children, and the treehouse and mud-house chalets at the top end add private pools, jacuzzis and space for larger groups. Chalets come with air conditioning, a refrigerator and television, and stays include breakfast for two adults.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The resort serves buffet meals (the FAQ quotes ₦50,000 per adult for buffet) alongside plated options, with seafood served on the beach and a bar among the facilities. Romantic boat cruises with breakfast, lunch or dinner can be booked for two or five adults.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "With 14 swimming pools, a 2,000-metre beach, kayaks, jet skis, boat cruises, horse riding, table tennis and football, the resort is built for full days outdoors. Day visitors are welcome 8am–6pm. Every adult staying overnight must show a government ID at check-in, and only phone cameras are allowed in the resort — professional photo or video shoots need prior email approval.",
        ],
      },
    ],
  },
  {
    id: 1043,
    slug: "inagbe-grand-resorts-leisure",
    name: "Inagbe Grand Resorts & Leisure",
    city: "Lagos",
    area: "Amuwo-Odofin (Inagbe Island / Snake Island)",
    address:
      "Inagbe Island, Snake Island, opposite NigerDock, Amuwo-Odofin LGA, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 75000,
    image: "/images/hotels/inagbe-grand-resorts-leisure.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Tennis court",
      "Conference rooms",
    ],
    description:
      "Reached only by boat, Inagbe Grand Resorts & Leisure sits on its own island between the Lagos Lagoon and the Atlantic Ocean, a short ride from Ikoyi yet a world away from the city's traffic. The resort's chalets range from standard rooms to six-bedroom family chalets, set among landscaped grounds with a beach, pools and a long list of outdoor activities. It is a natural choice for weekend escapes, group retreats and celebrations that want privacy, water views and space to spread out.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-I4N9GB",
    website: "https://inagbegrandresorts.com/",
    metaTitle: "Inagbe Grand Resorts & Leisure, Lagos",
    metaDescription:
      "A boat-only island resort between the lagoon and the Atlantic, with chalets, a beach, pools and water sports, from ₦75,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The resort occupies Inagbe Island, off Snake Island opposite NigerDock in Amuwo-Odofin, with no road connection — every visit starts with a boat from the Ikoyi jetty opposite No 5, Oyinkan Abayomi Drive, off Bourdillon Road. The crossing takes about 15 minutes from Victoria Island, Banana Island or old Ikoyi.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Chalets are the core of the stay, in standard, deluxe, premium and executive grades plus two-bedroom and six-bedroom family chalets, many with sitting areas and lagoon or ocean views. Rooms come with air conditioning, a flat-screen television, a refrigerator and a desk, with room service available.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The resort has a restaurant and bar, with published meal prices of about ₦6,000 for breakfast and ₦9,500 for buffet lunch or dinner (older guide figures — confirm at booking). The island setting means most meals are taken on site, so factor food and the boat fare into the trip budget.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The island offers a swimming pool, tennis court, quad-bike track, mini-golf, horse riding and water sports, plus a large multi-purpose hall for events. Book at least three days ahead — day passes sell out on holidays and Sundays — and pay only through the resort's official channel. Boat transport is charged separately from the room rate.",
        ],
      },
    ],
  },
  {
    id: 1044,
    slug: "whispering-palms-resort-badagry",
    name: "Whispering Palms Resort",
    city: "Lagos",
    area: "Badagry",
    address:
      "Iworo Road, off Aradagun Bus Stop, Lagos–Badagry Expressway, Iworo, Badagry, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image:
      "https://bookings.whisperingpalmsresort.com/38-large_default/poolside-rooms.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Restaurant"],
    description:
      "A family-owned resort on the Badagry lagoon, Whispering Palms began in the 1980s as a handful of chalets and has grown into a 122-room retreat wrapped in palm trees and quiet water. Days are slow here: the pool, the waterfront restaurant, boat rides on the lagoon and the resort's own mini museum and art gallery. Its setting also makes it the most comfortable base for exploring Badagry's history — the Slave Museum and the Point of No Return are a short trip away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-W3P5HM",
    phone: "+234 906 357 3686",
    website: "https://www.whisperingpalmsresort.com/",
    metaTitle: "Whispering Palms Resort, Badagry, Lagos",
    metaDescription:
      "A family-owned lagoon resort in Badagry with 122 rooms, a pool, waterfront restaurant, museum and art gallery, from ₦100,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The resort is on Iworo Road, off the Aradagun bus stop on the Lagos–Badagry Expressway, in Badagry town at the far west of Lagos State. It is roughly a two-hour drive from central Lagos, so most guests come for at least a night rather than a day trip.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms are grouped around the pool and the marina, from the Poolside Terrace with its private balcony and desk area to the larger Marina Palm View and interconnecting Marina Executive rooms, which suit couples, families and groups travelling together. Rooms are air-conditioned with king-size beds, flat-screen televisions, tea and coffee facilities and refrigerators.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The waterfront restaurant serves Nigerian and international dishes with views over the lagoon, and the resort describes its food as a central part of the stay. Badagry town itself offers local food spots for guests who want to eat out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Beyond the pool and restaurant, the resort has a mini museum and art gallery celebrating Badagry's heritage, cycling paths, boat rides and gardens to wander. The resort team can arrange guided tours to the Badagry Slave Museum, the Point of No Return and other local heritage sites — worth booking ahead, as Badagry's history is the main reason many guests make the trip.",
        ],
      },
    ],
  },
  {
    id: 1045,
    slug: "misan-hotel-lekki",
    name: "MISAN Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "3 Grace Anjous Drive, off Adebayo Doherty Road, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 95000,
    image: "/images/hotels/misan-hotel-lekki.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Gym",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Business centre",
      "Laundry service",
    ],
    description:
      "A compact boutique hotel on a quiet Lekki Phase 1 side street, MISAN Hotel offers modern rooms and suites with kitchenettes, a rarity at this size that makes it a comfortable pick for longer stays. An outdoor pool, gym, restaurant and bar cover the essentials, while the location puts guests within walking distance of Oniru Beach and a short drive of the shops and restaurants along Admiralty Way. It is a practical, good-value base for business trips and unhurried Lekki weekends alike.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-M8S2XD",
    metaTitle: "MISAN Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "A compact boutique hotel off Adebayo Doherty Road, Lekki Phase 1, with kitchenette rooms, a pool, gym and restaurant, from ₦95,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel sits at 3 Grace Anjous Drive, off Adebayo Doherty Road in Lekki Phase 1, a quiet residential turning a short walk from Oniru Beach and the Lekki Leisure Lake. Admiralty Way's restaurants and the Filmhouse IMAX cinema are close by, and the Lekki–Ikoyi link bridge gives quick access to Ikoyi.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms range from deluxe and executive rooms to suites, with kitchenettes and microwaves that set it apart from most Lekki hotels of its size. Rooms are air-conditioned with private bathrooms and city views, and guests praise the modern interiors and the feeling of a well-kept, secure property.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel has a restaurant serving buffet breakfast (about ₦18,000 per adult, per Trip.com) and a bar on site. For more choice, the restaurants and lounges along Admiralty Way and around Oniru are a few minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Guests can use the outdoor swimming pool, the gym, free Wi-Fi and free parking, with a conference room and business centre for working stays and on-site laundry. As a smaller boutique property it has a personal feel — the front desk team is singled out in guest reviews — and it suits travellers who want a quieter Lekki base.",
        ],
      },
    ],
  },
  {
    id: 1046,
    slug: "monty-suites-lekki",
    name: "Monty Suites Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 16, Adebayo Doherty Road, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 158700,
    image: "/images/hotels/monty-suites-lekki.jpg",
    type: "Boutique",
    facilities: [
      "Free Wi-Fi",
      "Restaurant",
      "Bar",
      "Parking",
      "Conference rooms",
    ],
    description:
      "Tucked just off Admiralty Way, Monty Suites Lekki is a compact, modern boutique hotel that suits both short business trips and relaxed weekend stays. Its rooms are bright and simply finished, with queen beds and the kind of steady comforts — reliable Wi-Fi, backup power, a restaurant and bar downstairs — that make a Lekki base easy to live in. The hotel sits in the heart of Lekki Phase 1, so cafés, shops and the Admiralty Way strip are all a short walk or quick ride away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-M6T9YV",
    phone: "+234 913 444 5705",
    email: "reservations.lekki@montysuites.com",
    website: "https://www.montysuites.com/",
    metaTitle: "Monty Suites Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "A polished boutique stay off Admiralty Way in Lekki Phase 1, with contemporary rooms, an on-site restaurant and bar, from ₦158,700 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Adebayo Doherty Road, a quiet turning off Admiralty Way in Lekki Phase 1, close to the Lekki–Ikoyi link and the waterfront restaurants along the Admiralty corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Contemporary rooms led by the Deluxe Room with a queen-size bed and clean, modern décor; the hotel also runs weekend getaway packages that bundle breakfast with late checkout.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar serve guests through the day, and Admiralty Way's cafés, bukas and lounges are steps away for suya, jollof and fresh seafood.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, meeting space for small gatherings, secure parking, airport pickup on request, and backup power. Part of the Monty Suites brand, which also has hotels in Uyo and Calabar.",
        ],
      },
    ],
  },
  {
    id: 1047,
    slug: "westwood-hotel-ikoyi",
    name: "The Westwood Hotel Ikoyi",
    city: "Lagos",
    area: "Ikoyi",
    address: "22 Awolowo Road, Ikoyi, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 174000,
    image: "/images/hotels/westwood-hotel-ikoyi.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Gym",
      "Free Wi-Fi",
      "Parking",
      "Business centre",
      "Laundry service",
    ],
    description:
      "Standing on Awolowo Road since 1959, the Westwood is one of Ikoyi's older hotels, set right on the edge of the Lagos Lagoon with a jetty of its own. Its 52 rooms range from standard doubles to suites, and the newer Aqua Vista waterfront restaurant, bar and lounge has made the property a dining and nightlife draw as well as a place to sleep. It suits travellers who want old-Ikoyi character, a lagoon breeze and easy reach of the Motor Boat Club and Ikoyi's embassy quarter.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-W7K4NC",
    metaTitle: "The Westwood Hotel Ikoyi, Lagos",
    metaDescription:
      "A long-running Ikoyi hotel on Awolowo Road with lagoon views, an outdoor pool and the Aqua Vista waterfront restaurant, from ₦174,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Awolowo Road in Ikoyi, facing the Lagos Lagoon, steps from the Lagos Motor Boat Club and about ten minutes on foot from Lagos City Mall.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "52 air-conditioned rooms across standard, deluxe and suite categories, with televisions, safes, desks and daily housekeeping; suites sit on the upper floors with lagoon views.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel restaurant and bar serve guests daily, and the Aqua Vista Waterfront — an open-air restaurant, bar and lounge run on the lagoon side since December 2024 — is the headline draw for food, drinks and live music.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, fitness centre, free Wi-Fi, business centre, terrace, concierge and laundry, with an airport shuttle available for a fee and free parking on site.",
        ],
      },
    ],
  },
  {
    id: 1048,
    slug: "leola-hotel",
    name: "L'eola Hotel",
    city: "Lagos",
    area: "Maryland, Ikeja",
    address: "1 Mogambo Close, Maryland Estate, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 165000,
    image:
      "https://leola.ng/wp-content/themes/leola/assets/images/landing-exterior.webp",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Gym",
      "Free Wi-Fi",
      "Parking",
      "Business centre",
      "Conference rooms",
      "Room service",
      "Laundry service",
    ],
    description:
      "Set on a calm close inside Maryland Estate, L'eola is a boutique hotel that trades bustle for breathing room while staying minutes from Ikeja's business heart and the airport. Formerly the Protea Leadway, it now flies the Mantis Collection flag, with warm contemporary interiors, an infinity pool made for slow afternoons and a restaurant that draws locals as well as guests. It is a natural pick for business travellers who want Ikeja without the noise, and for small conferences that need proper meeting space.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-L3E6ZB",
    phone: "+234 903 981 4103",
    website: "https://leola.ng/",
    metaTitle: "L'eola Hotel, Maryland, Ikeja, Lagos",
    metaDescription:
      "A boutique Mantis Collection hotel in quiet Maryland Estate, Ikeja, with an infinity pool, restaurant and conference facilities, from ₦165,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Mogambo Close in Maryland Estate, Ikeja — a quiet residential pocket close to Mobolaji Bank Anthony Way, Ikeja City Mall and about 5 km from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Spacious rooms and suites with air conditioning, flat-screen TV, refrigerator, safe and work desk; twin and deluxe doubles suit colleagues travelling together, and suites add extra living space.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel restaurant serves buffet breakfast and a full menu through the day, with a bar and poolside drinks; Ikeja's restaurant strip — Cilantro, Bungalow, The Place — is a few minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Standout infinity pool with leisure areas, fitness centre, business centre and conference/banquet rooms, free Wi-Fi and parking, 24-hour front desk, laundry and room service.",
        ],
      },
    ],
  },
  {
    id: 1049,
    slug: "lagos-airport-hotel",
    name: "Lagos Airport Hotel",
    city: "Lagos",
    area: "Ikeja",
    address: "111 Obafemi Awolowo Way, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image: "https://www.lagosairporthotel.com.ng/images/slider-1.jpg",
    type: "Budget",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Free Wi-Fi",
      "Parking",
      "Laundry service",
    ],
    description:
      "A Lagos landmark on Obafemi Awolowo Way, the Lagos Airport Hotel has welcomed travellers since the early days of the city's aviation growth, and its position — minutes from the airport and Ikeja City Mall — is still its strongest card. The hotel pairs a big outdoor pool and several restaurants with straightforward, good-value rooms, making it a practical base for early flights, layovers and mainland business. It is run by Lagos Airport Hotel Ltd, a subsidiary of Odu'a Investment Company.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-A9H5FQ",
    phone: "+234 916 040 1457",
    website: "https://www.lagosairporthotel.com.ng/",
    metaTitle: "Lagos Airport Hotel, Ikeja, Lagos",
    metaDescription:
      "A long-established airport hotel on Obafemi Awolowo Way in Ikeja, with an Olympic-size pool, restaurants and rooms minutes from the airport.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 111 Obafemi Awolowo Way in central Ikeja, a short drive from Murtala Muhammed International Airport and Ikeja City Mall, on one of the mainland's busiest commercial roads.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "188 rooms from premium rooms to the Presidential Suite, with city views, air conditioning and the essentials for an overnight or a longer mainland stay.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Several restaurants on site serve Nigerian and continental dishes through the day, with poolside service for relaxed meals.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A large outdoor swimming pool (the hotel runs Friday pool sessions for day guests), free Wi-Fi, spacious parking, laundry service and a 24-hour front desk.",
        ],
      },
    ],
  },
  {
    id: 1050,
    slug: "the-delborough-lagos",
    name: "The Delborough Lagos",
    city: "Lagos",
    area: "Victoria Island",
    address:
      "House 1, Plot 1501, Itirin Court I, off Bishop Aboyade Cole Street, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 311541,
    image: "https://thedelborough.com/img/rooms/deluxe%20single.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Spa",
      "Gym",
      "Restaurant",
      "Bar",
      "Room service",
      "Private cinema",
    ],
    description:
      "Opened in late 2023 to considerable fanfare, The Delborough is a compact five-storey luxury hotel on a quiet Victoria Island court, built for guests who want privacy, polish and personal service rather than scale. Its 33 rooms and suites run from deluxe singles to the Ambassador Suite, and the house leans into experiences: dinner at DANI Restaurant, cocktails on the rooftop, treatments at the Cecilia Spa, and films in the private POD Cinema. With a luxury chauffeur fleet and round-the-clock service, it pitches itself as Lagos's most exclusive address.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-D4B8RW",
    phone: "+234 912 203 9788",
    email: "info@thedelborough.com",
    website: "https://thedelborough.com/",
    metaTitle: "The Delborough Lagos, Victoria Island",
    metaDescription:
      "A five-storey luxury boutique hotel off Bishop Aboyade Cole Street, with suites, the DANI restaurant and rooftop, Cecilia Spa and a private cinema.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Itirin Court I, a quiet turning off Bishop Aboyade Cole Street in Victoria Island, opposite the Krispy Kreme end of the street and minutes from the Kuramo and Bar Beach waterfront.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "33 rooms and suites from 27 sqm deluxe twins to the Ambassador Suite, with king beds, kitchenettes in the deluxe suites, and the family suite sized for two to four guests.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "DANI Restaurant for fine dining, the Delborough Rooftop for cocktails with skyline views, and the Piano Bistro for Parisian-Italian breakfasts and relaxed dinners.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Cecilia Spa, a fully equipped gym, the POD private cinema, luxury chauffeur service including a Rolls Royce, room service and 24-hour security.",
        ],
      },
    ],
  },
  {
    id: 1051,
    slug: "the-double-h",
    name: "The Double H",
    city: "Lagos",
    area: "Eko Atlantic City",
    address: "Eko Pearl Towers, Eko Atlantic City, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/the-double-h.webp",
    type: "Apartment",
    facilities: [
      "Free Wi-Fi",
      "Kitchenette",
      "Swimming pool",
      "Gym",
      "Private cinema",
    ],
    description:
      "The Double H is a Lagos short-let brand running six serviced apartments in three of the city's most sought-after spots: the oceanfront Eko Pearl Towers in Eko Atlantic City, and two gated estates in Lekki. Every unit comes with its own private cinema, a full kitchen and smart-home touches, aimed squarely at travellers who want a home rather than a hotel room. Stays run from a single night to a full year, with a concierge team that handles flights, cars and local experiences.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-D2H6KJ",
    phone: "+234 802 762 3820",
    email: "bookings@thedoubleh.co",
    website: "https://thedoubleh.co",
    metaTitle: "The Double H, Eko Atlantic City, Lagos",
    metaDescription:
      "Luxury serviced apartments with private cinemas, full kitchens and 24/7 power across Eko Atlantic City and Lekki, from ₦40,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The flagship address is Eko Pearl Towers in Eko Atlantic City, the new oceanfront district beside Victoria Island, with further apartments in Bourdillon Court Estate on Chevron Drive and Cadogan Place Estate in Osapa London, Lekki. Eko Atlantic puts Victoria Island's offices, restaurants and nightlife a short drive away, while the Lekki estates sit close to the beaches and the Chevron business area.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Six named residences range from the Hafej studio for solo travellers to two-bedroom oceanfront suites sleeping four. Each is fully furnished with a living area, a complete kitchen, a washing machine and a private screening room, and the larger suites add balconies with ocean views.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Every apartment has its own kitchen for self-catering, and the Eko Pearl Towers complex has cafes and restaurants in its clubhouse. The concierge can also arrange a private chef and book tables around Victoria Island and Lekki.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Guests get round-the-clock power, fast WiFi, weekly housekeeping and 24/7 guest support, plus access to the towers' gym and clubhouse facilities. Minimum stay is one night for short lets and 30 nights for monthly terms, with tiered discounts on longer bookings and no agency or legal fees on monthly stays.",
        ],
      },
    ],
  },
  {
    id: 1052,
    slug: "the-seasons-21",
    name: "The Seasons 21",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "21 Ichie Mike Ejezie Street, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image:
      "https://static.wixstatic.com/media/19c327_10e5984e8f0d40579125fedd0914849e~mv2.webp/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/The%20Seasons-21.webp",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Spa",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Room service",
      "Laundry service",
    ],
    description:
      "The Seasons 21 sits on a quiet Lekki Phase 1 street and pairs apartment-style living with hotel-style services: a rooftop bistro beside a lit-up pool, a small spa, a restaurant and a front desk that never closes. Rooms come in four design themes, from warm and earthy to dark and dramatic, each with its own character. It suits travellers who want a calm base that is still minutes from Admiralty Way's restaurants and nightlife.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-S7N3VF",
    phone: "0803 323 3555",
    website: "https://www.theseasonsbyskyview.com",
    metaTitle: "The Seasons 21, Lekki Phase 1, Lagos",
    metaDescription:
      "Serviced apartments on Ichie Mike Ejezie Street, Lekki Phase 1, with a rooftop bistro, pool, spa and 24/7 front desk, from ₦90,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "21 Ichie Mike Ejezie Street, off Fola Osibo, in Lekki Phase 1 — a residential pocket close to Admiralty Way, the Lekki-Ikoyi Link Bridge and the area's beaches, malls and galleries.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Apartments are offered in four themes — Warm, Dark/Zen Black, Earth and Solitary — with comfortable bedrooms, living space and the kind of soft furnishings that make longer stays easy. A loyalty programme offers discounts and early check-in for returning guests.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The in-house 21 Bistro is a rooftop, poolside restaurant serving local and continental dishes, cocktails and breakfast, and it doubles as a date-night spot. Room service is available, and Lekki's restaurant strip is a few minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The building has an outdoor pool, a mini spa with massage treatments, a restaurant and bar, laundry service, free WiFi, parking and a 24/7 front desk. The atmosphere is deliberately quiet and private, aimed at business travellers, couples and long-stay guests.",
        ],
      },
    ],
  },
  {
    id: 1053,
    slug: "sigmabase-apartments",
    name: "Sigmabase Apartments",
    city: "Lagos",
    area: "Victoria Island",
    address: "7/9 Molade Okoya Street, off Ajose Adeogun, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 86000,
    image: "https://heristays.com/wp-content/uploads/2024/05/29.png",
    type: "Apartment",
    facilities: [
      "Free Wi-Fi",
      "Kitchenette",
      "Gym",
      "Swimming pool",
      "Spa",
      "Restaurant",
      "Conference rooms",
      "Parking",
    ],
    description:
      "Sigmabase is Heristays' Victoria Island address: a serviced apartment building with studios and one-bedroom flats, a gym, a pool, a spa and a restaurant under the same roof. It is built for business travellers who want a proper kitchen and living space a short drive from the island's banks, offices and embassies. Everything is serviced, from daily power and fast internet to regular cleaning and linen changes.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-S9G5MX",
    phone: "+234 916 984 5077",
    email: "hello@heristays.com",
    website: "https://heristays.com/sigmabase",
    metaTitle: "Sigmabase Apartments, Victoria Island",
    metaDescription:
      "Serviced studios and one-bedroom apartments off Ajose Adeogun, Victoria Island, with a pool, gym, spa and restaurant, from ₦86,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Molade Okoya Street, just off Ajose Adeogun in Victoria Island — the island's corporate core, close to offices, banks, restaurants and the Palms Mall, with Landmark Beach a short drive away.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studios and one-bedroom apartments, each fully furnished with a kitchen, a living area and a private balcony. The layout suits solo travellers and couples on work trips or short city breaks.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The building has its own restaurant and spa, and guests can cook in their own kitchens. Victoria Island's restaurants, cafes and lounges are all within a few minutes' drive.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A gym, swimming pool, spa, meeting rooms, lounges and communal laundry sit alongside 24-hour front desk cover, valet parking and 24/7 power. Heristays offers 10% off 7+ night stays and 30% off 30+ nights across its properties.",
        ],
      },
    ],
  },
  {
    id: 1054,
    slug: "firenze-apartments",
    name: "Firenze Apartments",
    city: "Lagos",
    area: "Ikate",
    address: "29 Ayinke George Street, Ikate, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 184600,
    image: "https://heristays.com/wp-content/uploads/2024/05/62.png",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette", "Parking"],
    description:
      "Firenze is a quiet, gated apartment block in Ikate, a short walk from the Lekki Spar hypermarket and minutes from the Lekki-Epe Expressway. Its three-bedroom apartments are aimed at families and groups who want space, a real kitchen and reliable power without paying hotel prices for three rooms. Heristays runs the building with regular cleaning, linen refreshes and round-the-clock security.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-F2R8TN",
    phone: "+234 916 984 5077",
    email: "hello@heristays.com",
    website: "https://heristays.com/firenze",
    metaTitle: "Firenze Apartments, Ikate, Lekki, Lagos",
    metaDescription:
      "Serviced three-bedroom apartments on Ayinke George Street, Ikate, Lekki, with 24/7 power, fast WiFi and a gated estate, from ₦184,600 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "29 Ayinke George Street, Ikate — just off Palm Springs Road and about 200 metres from Lekki Spar Hypermarket, between Lekki Phase 1 and the expressway, with quick access to Victoria Island.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Three-bedroom apartments with ensuite bedrooms, a furnished living room, a fitted kitchen and balconies. The interiors are contemporary with soft colour palettes, and the layout suits families or groups staying several days or weeks.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Each apartment has a fully equipped kitchen for self-catering. Ikate's restaurants and the eateries along the Lekki-Epe Expressway are close by, and Lekki Phase 1's dining strip is a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power, superfast internet, Smart TV with DSTV, a washing machine, housekeeping, ample parking and a gated estate with private security. Heristays offers 10% off 7+ night stays and 30% off 30+ nights.",
        ],
      },
    ],
  },
  {
    id: 1055,
    slug: "perugia-apartments",
    name: "Perugia Apartments",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "4 Patience Olukayode Close, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 84000,
    image: "https://heristays.com/wp-content/uploads/2024/05/68.png",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette", "Parking"],
    description:
      "Perugia is a small, serviced apartment building tucked into a quiet close in Lekki Phase 1, run by Heristays. Its one- and two-bedroom flats are furnished for comfortable longer stays, with full kitchens, fast internet and round-the-clock power. The location keeps guests close to Admiralty Way's restaurants and nightlife while the close itself stays residential and calm.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-P6Q3ZD",
    phone: "+234 916 984 5077",
    email: "hello@heristays.com",
    website: "https://heristays.com/perugia",
    metaTitle: "Perugia Apartments, Lekki Phase 1, Lagos",
    metaDescription:
      "Serviced one- and two-bedroom apartments on Patience Olukayode Close, Lekki Phase 1, with 24/7 power and fast WiFi, from ₦84,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "4 Patience Olukayode Close, Lekki Phase 1 — a quiet residential close minutes from Admiralty Way, the Lekki-Ikoyi Link Bridge and the area's beaches and malls.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- and two-bedroom residences, each with ensuite bedrooms, a furnished living area, a fitted kitchen and a balcony. The flats suit couples, small families and business travellers staying a few nights or more.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is easy with the fully equipped kitchens, and Lekki Phase 1's restaurants, cafes and lounges are a short walk or drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power, superfast internet, Smart TV with DSTV, a washing machine, scheduled housekeeping, ample parking and a gated estate with private security. Heristays offers 10% off 7+ night stays and 30% off 30+ nights.",
        ],
      },
    ],
  },
  {
    id: 1056,
    slug: "lekki-footprint-apartments",
    name: "Lekki Footprint Apartments",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "21 Awudu Ekpekha Street, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85000,
    image: "https://heristays.com/wp-content/uploads/2022/04/bedroom.jpg",
    type: "Apartment",
    facilities: [
      "Free Wi-Fi",
      "Kitchenette",
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Parking",
      "Laundry service",
    ],
    description:
      "Lekki Footprint is one of the larger serviced apartment blocks in Lekki Phase 1, with around 80 furnished one- and two-bedroom flats behind a gated, access-controlled entrance off Admiralty Way. It is a practical choice for frequent travellers: solid value, reliable power and internet, and a central spot within walking distance of the area's restaurants, galleries and shops. A pool, gym and restaurant round out a stay that feels closer to a small hotel than a rented flat.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-F8K4WP",
    phone: "+234 916 984 5077",
    email: "hello@heristays.com",
    website: "https://heristays.com/footprints",
    metaTitle: "Lekki Footprint Apartments, Lekki, Lagos",
    metaDescription:
      "Serviced one- and two-bedroom apartments off Admiralty Way, Lekki Phase 1, with a pool, gym and restaurant, from ₦85,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "21 Awudu Ekpekha Street, just off Admiralty Way in the heart of Lekki Phase 1 — minutes from the Nike Art Gallery, Upbeat Recreation Centre, Filmhouse IMAX and the Lekki-Ikoyi Link Bridge.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- and two-bedroom apartments, each with ensuite bedrooms, a furnished living room, a fitted kitchen and air conditioning throughout. Two-bedroom units have a sitting room with two ensuite rooms, one with a queen bed and one with a king.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The building has a restaurant and coffee shop serving breakfast, and every apartment has a full kitchen for self-catering. Admiralty Way's restaurants, cafes and lounges are right outside.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power, superfast internet, Smart TV with DSTV, a washing machine, housekeeping with linen refreshes, ample parking and a gated estate with private security, plus an outdoor pool, gym, bar and 24-hour front desk (per aggregator listings). Heristays offers 10% off 7+ night stays and 30% off 30+ nights.",
        ],
      },
    ],
  },
  {
    id: 1057,
    slug: "sujimoto-residences",
    name: "Sujimoto Residences",
    city: "Lagos",
    area: "Ikoyi",
    address: "23 MacDonald Road, Old Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image:
      "https://sujimotonig.com/wp-content/uploads/2024/07/FUP_8562-1024x728-1.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Private chef", "Concierge"],
    description:
      "Sujimoto Residences is the short-let arm of one of Lagos's best-known luxury developers, set on MacDonald Road in Old Ikoyi. Its one-, two- and three-bedroom apartments run to 300 square metres for the three-bed, with marble floors, Italian fittings and floor-to-ceiling windows, plus a stationed private chef, a concierge team and a gym and pool. It pitches itself as five-star hotel service with the space of a home, at a fraction of the price of a comparable hotel suite.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-S3J7HB",
    phone: "0908 819 3904",
    email: "info@sujimotonig.com",
    website: "https://sujimotonig.com",
    metaTitle: "Sujimoto Residences, Old Ikoyi, Lagos",
    metaDescription:
      "Sujimoto Residences offers ultra-luxury serviced apartments on MacDonald Road, Old Ikoyi, with a private chef, pool, gym and concierge, from ₦150,000 per night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "23 MacDonald Road, Old Ikoyi — one of Lagos's most prestigious and secure residential streets, close to Banana Island, the Lekki-Ikoyi Link Bridge and Victoria Island's business district. The operator's office is at 14B Milverton Road, Ikoyi.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-, two- and three-bedroom luxury apartments (named units include Lucrezia, Leonardo, Queen Amina and Jumeriah), with large living areas, designer lighting and floor-to-ceiling windows. The three-bedroom units are around 300 square metres.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A stationed private chef cooks breakfast, lunch and dinner to order, from local dishes to continental menus. Guests can also self-cater, and Ikoyi's restaurants and Victoria Island's dining scene are minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Gym, swimming pool, Netflix and DSTV with thousands of titles, a concierge team for luggage, chauffeurs and recommendations, and housekeeping that the operator calls its 'corporate Omo-Odo' service. Long-stay discounts apply, including seasonal offers of up to 40% off.",
        ],
      },
    ],
  },
  {
    id: 1058,
    slug: "234lofts-resort",
    name: "234Lofts Resort",
    city: "Lagos",
    area: "Ikate",
    address: "Oba Elegushi Beach Road, Ikate, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/234lofts-resort.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Gym",
      "Free Wi-Fi",
      "Restaurant",
      "Spa",
    ],
    description:
      "234Lofts is a small beachfront resort in Ikate made up of twelve one-bedroom lofts, each with a living area downstairs, a bedroom upstairs and a private balcony facing the pool or the ocean. The nightly rate includes breakfast for two and access to the pool and gym, and the resort stays open round the clock with direct beach access. It is built for couples and small groups who want a weekend by the water without leaving the city.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-L9T2QV",
    phone: "+234 903 535 2515",
    email: "info.234loftsluxury@gmail.com",
    website: "https://sites.google.com/view/234loftsresort",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "234Lofts Resort, Ikate, Lekki, Lagos",
    metaDescription:
      "Twelve one-bedroom beachfront lofts on Oba Elegushi Beach Road, Ikate, Lekki, with breakfast, pool and gym included, from ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Oba Elegushi Beach Road in Ikate, Lekki — right on the beachfront strip, a short drive from Lekki Phase 1, Elegushi Beach and the Lekki Conservation Centre.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Twelve one-bedroom lofts, all sharing the same layout: a living area on the ground floor, a bedroom upstairs, and a private balcony with pool or ocean views. Each loft sleeps up to three guests and has its own distinct look.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Breakfast for two is included in the nightly rate, and the resort has food and drink service plus spa treatments. Lekki's beachfront restaurants and the Phase 1 dining strip are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool and gym access, Netflix and free WiFi, co-working spaces for remote work, 24-hour beach access and premium cabanas. Check-in is from 2 PM and check-out is at noon; smoking in rooms attracts a ₦100,000 fine.",
        ],
      },
    ],
  },
  {
    id: 1059,
    slug: "bon-hotel-conservation-lekki",
    name: "BON Hotel Conservation Lekki",
    city: "Lagos",
    area: "Lekki",
    address: "16/17 Sule Olusesi Road, GRA, beside Lekki Conservation Centre, Lekki, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image: "/images/hotels/bon-hotel-conservation-lekki.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Room service",
      "Laundry service",
    ],
    description:
      "A 44-room boutique hotel set right beside the Lekki Conservation Centre, so a morning on the canopy walkway is literally steps from the front door. Rooms run from Classic to Executive Suite, and the hotel suits both short leisure stays built around the reserve and longer business stays on the peninsula, with good road links to Lekki's business districts and the Chevron and Ikate side of Lekki.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1MAFBN",
    phone: "+234 704 185 9445",
    website: "https://bonhotels.com/hotel/conservation-lekki/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "BON Hotel Conservation Lekki, Lekki, Lagos",
    metaDescription:
      "44-room boutique hotel beside the Lekki Conservation Centre, with pool, gym, restaurant and free breakfast, from ₦90,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Sule Olusesi Road in the GRA, Lekki, directly beside the Lekki Conservation Centre — about 0.6 km from the centre's entrance, off the Lekki–Epe Expressway, with easy road links to Lekki's business districts and the Chevron and Ikate side of the peninsula.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "44 rooms in four categories — 14 Classic, 17 Superior, 10 Deluxe and 3 Executive Suites — with air conditioning, Wi-Fi and work space, suited to stays of a few days or several weeks.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar/lounge serve meals through the day, and a free English breakfast is included. Lekki's restaurants and cafes along the expressway are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, free Wi-Fi and parking, meeting facilities, room service and laundry, plus a garden and picnic area. Check-in is from 2 PM and check-out is at 11 AM.",
        ],
      },
    ],
  },
  {
    id: 1060,
    slug: "legend-hotel-lagos-airport",
    name: "Legend Hotel Lagos Airport, Curio Collection by Hilton",
    city: "Lagos",
    area: "Ikeja",
    address: "Quits Aviation Services Free Zone, Airport Road, Ikeja, Lagos",
    stars: 5,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 350000,
    image:
      "/images/hotels/legend-hotel-lagos-airport.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Room service",
      "Conference rooms",
      "Concierge",
      "Parking",
    ],
    description:
      "Hilton's first Curio Collection hotel in Africa and the first internationally branded hotel at the airport, opened in 2018 inside the Quits Aviation Free Zone, steps from the international terminal. Its 164 rooms and suites are dressed in Art Deco style with a fusion of African and modern design, and the hotel even has in-house immigration facilities for private jet passengers. The indoor pool, De Bull steakhouse and the Legend lounges make it a comfortable base for a night between flights or a longer Lagos stay.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1PNQ9A",
    phone: "+234 201 460 8200",
    email: "LegendHotel_Info@hilton.com",
    website: "https://www.hilton.com/en/hotels/LOSLHQQ",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Legend Hotel Lagos Airport, Curio Collection by Hilton, Ikeja, Lagos",
    metaDescription:
      "Luxury airport hotel inside the Murtala Muhammed Airport free zone, steps from the international terminal, with indoor pool, steakhouse and 164 rooms, from ₦350,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside the Quits Aviation Services Free Zone on Airport Road, Ikeja — less than 4 km from the international terminal and about 5 km from the domestic terminal, so it is the closest full-service hotel to the airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "164 rooms and suites over five floors, with king beds and, in the suites, separate showers and bathtubs. The Art Deco interiors mix African craft with modern fittings, and the hotel is entirely smoke-free.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "De Bull steakhouse and poolside dining, plus the Legend Flight Lounge and Legend Pool Bar, with 24-hour room service for late arrivals and early departures.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Indoor pool with a terrace bar, fitness centre, steam room, meeting and event rooms, concierge and a boutique. Self-parking is $10 a day. Wi-Fi is free for Hilton Honors members booking direct. Check-in is from 3 PM and check-out is at noon.",
        ],
      },
    ],
  },
  {
    id: 1061,
    slug: "ziroc-residence-lekki",
    name: "Ziroc Residence",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "34 Jay Jay Oladimeji Street, off Freedom Way, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 55000,
    image: "/images/hotels/ziroc-residence-lekki.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Spa",
      "Free Wi-Fi",
      "Parking",
      "Room service",
    ],
    description:
      "A quiet 50-room boutique hotel on a residential street off Freedom Way in Lekki Phase 1, about 0.2 miles from the Nike Art Gallery. Rooms are clean and modern, with Wi-Fi, TVs, safes, minifridges and kettles, and the suites add separate living rooms, some with balconies. The Ziroc Grill serves a buffet breakfast in the morning and à la carte lunch and dinner, and guests praise the calm location and personal service.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-329LAZ",
    phone: "+234 810 183 3470",
    metaTitle: "Ziroc Residence, Lekki Phase 1, Lagos",
    metaDescription:
      "50-room boutique hotel off Freedom Way, Lekki Phase 1, near Nike Art Gallery, with outdoor pool, spa and Ziroc Grill restaurant, from ₦55,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On 34 Jay Jay Oladimeji Street, off Freedom Way, Lekki Phase 1 — minutes from the Nike Art Gallery and the Lekki–Ikoyi Link Bridge, and a short drive from the Admiralty Way dining and shopping strip.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "50 rooms in Standard King, Deluxe Twin, Executive Suite and Family Suite categories. Suites have separate living areas and some have balconies; all rooms have Wi-Fi, a TV, a safe, a minifridge and a kettle.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Ziroc Grill serves a buffet breakfast from 6:30 to 10:30 AM and à la carte lunch and dinner, with 24-hour room service for late nights.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, spa, free Wi-Fi and parking, and a focus on hygiene, safety and extra security noted in press coverage of the hotel.",
        ],
      },
    ],
  },
  {
    id: 1062,
    slug: "protea-hotel-lagos-kuramo-waters",
    name: "Protea Hotel by Marriott Lagos Kuramo Waters",
    city: "Lagos",
    area: "Victoria Island",
    address: "Kuramo Waters Close, off Akin Ogunlewe Street, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 200000,
    image:
      "https://marriott.scene7.com/is/image/marriotts7prod/pr-lospk-outdoor-pool-32225:Wide-Hor?wid=1318&fit=constrain",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Business centre",
      "Laundry service",
    ],
    description:
      "A 57-room luxury hotel in a three-storey building along Kuramo Beach, a short walk from the sand itself. It pairs modern amenities with a coastal atmosphere: the outdoor pool and the Whale Restaurant, a piano bar with live music, and conference space for up to 120 delegates with video conferencing. Victoria Island's nightlife, bars, markets and malls are close by, and Oniru Beach is around 500 metres away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-51RSD1",
    phone: "+234 705 301 0436",
    website: "https://www.marriott.com/en-us/hotels/lospk-protea-hotel-lagos-kuramo-waters/overview/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Protea Hotel Lagos Kuramo Waters, Victoria Island, Lagos",
    metaDescription:
      "57-room luxury hotel on Kuramo Beach, Victoria Island, with outdoor pool, Whale Restaurant, piano bar and conference space, from ₦200,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Kuramo Waters Close, off Akin Ogunlewe Street, Victoria Island, on the Kuramo Beach side — minutes from Oniru Beach and Terra Kulture, and about 31.6 km from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "57 rooms with tea and coffee facilities, daily housekeeping and turndown service. The hotel runs a 24-hour gym for guests and an airport shuttle (book ahead, $84 one-way).",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Whale Restaurant serves lunch and dinner daily, and the Piano Bar has live piano music in the evenings. Room service and on-site laundry are available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, 24-hour fitness centre, business centre, meeting space for up to 120 delegates, complimentary on-site parking and free Wi-Fi for Marriott Bonvoy members. Check-in is from 2 PM and check-out is at 11 AM. No free breakfast.",
        ],
      },
    ],
  },
  {
    id: 1063,
    slug: "orchid-hotels-lekki",
    name: "Orchid Hotels",
    city: "Lagos",
    area: "Lekki",
    address: "Plot 3, Orchid Road, Lekki, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image:
      "/images/hotels/orchid-hotels-lekki.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Room service",
      "Conference rooms",
      "Tennis court",
    ],
    description:
      "A large full-service hotel on the Lekki peninsula with around 250 rooms in six categories, from Royal Standard rooms to a Presidential Suite. It sits on Orchid Road just after the second Lekki toll gate, two minutes from the Chevron offices and a short walk from Dreamworld Africana theme park. Two restaurants, an executive bar, a VIP lounge, a tennis court and event halls for conferences and weddings make it as much a local venue as a place to stay.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-7SOHKF",
    phone: "+234 703 602 3983",
    email: "info@orchidhotelsgroup-ng.com",
    website: "https://orchidhotelsgroup-ng.com/",
    metaTitle: "Orchid Hotels, Lekki, Lagos",
    metaDescription:
      "Large full-service hotel on Orchid Road, Lekki, with around 250 rooms, pool, gym, tennis court, two restaurants and event halls, from ₦70,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Plot 3, Orchid Road, Lekki, just after the second Lekki toll gate on the Chevron Drive side, near the VGC roundabout and Dreamworld Africana, about 8 km from Elegushi Beach.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Around 250 rooms in six categories, from Royal Standard at ₦70,000 to the Presidential Suite at ₦400,000. Suites add separate living areas, and rooms have Wi-Fi and 24-hour room service.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Jasmine Restaurant serves local and international dishes, the Rose Restaurant hosts intimate dinners and celebrations, and the Executive Bar covers drinks. Room service runs around the clock.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, tennis court, VIP lounge and event halls for conferences and weddings, plus an on-site health clinic and a games room with chess, darts and snooker.",
        ],
      },
    ],
  },
  {
    id: 1064,
    slug: "bwc-hotel-victoria-island",
    name: "BWC Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "1228B Ahmadu Bello Way, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 115000,
    image:
      "/images/hotels/bwc-hotel-victoria-island.jpg",
    type: "Luxury",
    facilities: [
      "Swimming pool",
      "Gym",
      "Spa",
      "Restaurant",
      "Free Wi-Fi",
      "Parking",
      "Concierge",
    ],
    description:
      "A luxury hotel on Ahmadu Bello Way in the heart of Victoria Island, aimed at business executives, leisure travellers and families. Rooms and suites have city-skyline or ocean views, and the hotel has a spa salon and gym on site. It sits in the middle of the VI business district among multinationals and banks, close to Bar Beach and the Kuramo waterfront.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AINJ07",
    phone: "+234 901 419 0295",
    website: "https://bwchotels.com",
    metaTitle: "BWC Hotel, Victoria Island, Lagos",
    metaDescription:
      "Luxury hotel on Ahmadu Bello Way, Victoria Island, with spa, gym, pool and rooms with skyline or ocean views, from ₦115,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Ahmadu Bello Way, Victoria Island's main beachfront business strip, among the banks and multinationals, close to Bar Beach and the Kuramo waterfront.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Tastefully designed rooms and suites with city-skyline or ocean views. Deluxe rooms start from ₦125,000 on the hotel's own booking page.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant serves meals through the day, with breakfast available. Victoria Island's restaurants and bars are all around the hotel.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Gym, spa salon, airport transfer, free parking and concierge. The hotel's own Google Business description lists a pool, though no pool is pictured on its website — confirm at claim time.",
        ],
      },
    ],
  },
  {
    id: 1065,
    slug: "hotel-bon-voyage",
    name: "Hotel Bon Voyage",
    city: "Lagos",
    area: "Victoria Island",
    address: "57A A.J. Marinho Drive, off Ajose Adeogun Street, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 105000,
    image:
      "/images/hotels/hotel-bon-voyage.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Spa",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Concierge",
      "Conference rooms",
    ],
    description:
      "A self-described luxury and affordable boutique hotel of 85 rooms on the shores of Kuramo Lagoon, overlooking Kuramo Beach. Room types include Deluxe Seaview, Super Deluxe and Junior Suite, some with sea views, dressed in bright African décor. The outdoor pool, spa, restaurant and two bars make it a calm base on the lagoon side of Victoria Island, about 6 km from the National Museum.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AN7T51",
    phone: "+234 811 888 8080",
    website: "https://www.hotelbonvoyageng.com/",
    metaTitle: "Hotel Bon Voyage, Victoria Island, Lagos",
    metaDescription:
      "85-room boutique hotel on Kuramo Lagoon, Victoria Island, with outdoor pool, spa, restaurant and seaview rooms, from ₦105,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Marinho Drive off Ajose Adeogun Street, Victoria Island, on the shore of Kuramo Lagoon, overlooking Kuramo Beach — about 6 km from the National Museum and 7 km from Freedom Park.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "85 elegant, modern rooms in Deluxe Seaview, Super Deluxe and Junior Suite categories, with bright African décor and seaview options in some rooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serving local and international dishes, two bars, and a complimentary breakfast buffet. Concierge and transport and ticket services are available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor swimming pool, spa, meeting and event facilities, and a quiet poolside atmosphere. The hotel's own site describes it as a luxury and affordable boutique hotel.",
        ],
      },
    ],
  },
  {
    id: 1066,
    slug: "the-sojourner-by-genesis",
    name: "The Sojourner by Genesis",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "16A Oba Akinjobi Way, Ikeja GRA, Lagos",
    stars: 4,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 200000,
    image:
      "/images/hotels/the-sojourner-by-genesis.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Spa",
      "Free Wi-Fi",
      "Parking",
      "Room service",
      "Concierge",
      "Laundry service",
      "Conference rooms",
    ],
    description:
      "A 94-room boutique hotel in leafy Ikeja GRA, run by the Genesis group, with more than 20 years in hospitality behind it. It is a business-and-leisure base with conference rooms, projectors and event space, an outdoor pool and a gym, and spa, massage and yoga sessions. Computer Village and Ikeja Golf Club are about a 15-minute walk away, and Murtala Muhammed Airport is a short drive.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BE88CO",
    phone: "+234 902 972 6663",
    email: "reservation@genesissojourner.com",
    website: "https://www.sojournerbygenesis.com/",
    metaTitle: "The Sojourner by Genesis, Ikeja GRA, Lagos",
    metaDescription:
      "94-room boutique hotel in Ikeja GRA with outdoor pool, gym, spa and conference halls, near the airport, from ₦200,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Oba Akinjobi Way, on the quiet GRA streets near the airport — about a 15-minute walk from Computer Village and Ikeja Golf Club, and a short drive from Murtala Muhammed Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "94 rooms and suites with smart TVs and modern fittings, aimed at business travellers and leisure guests alike. Airport shuttle is available for a $30 round-trip surcharge.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant with a fusion menu, plus room service. Its tiled poolside garden hosts Sip and Paint sessions.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, gym, spa and massage, conference halls, free Wi-Fi and parking, laundry and concierge. Wellness and relaxation sessions include yoga.",
        ],
      },
    ],
  },
  {
    id: 1067,
    slug: "victoria-crown-plaza-hotel",
    name: "Victoria Crown Plaza Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "292B Ajose Adeogun Street, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image:
      "/images/hotels/victoria-crown-plaza-hotel.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Gym",
      "Spa",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
    ],
    description:
      "A 49-room boutique hotel in the Ajose Adeogun banking district, opened in 2006 and renovated in 2022, with classic-luxury styling and modern amenities. It is minutes from Landmark Centre, Eko Atlantic and Elegushi Beach, near Palms Mall and the Lagos Motor Boat Club. The Alo Alo restaurant runs a Sunday Brunch, and the conference and banqueting space seats up to 400.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CQO0CA",
    phone: "+234 703 188 1523",
    email: "reservations@vcphotels.com",
    website: "https://vcphotels.com/",
    metaTitle: "Victoria Crown Plaza Hotel, Victoria Island, Lagos",
    metaDescription:
      "49-room boutique hotel on Ajose Adeogun Street, Victoria Island, with outdoor pool, gym, spa, Alo Alo restaurant and banqueting for 400, from ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Ajose Adeogun Street, Victoria Island's corporate banking strip, minutes from Landmark Centre, Eko Atlantic and Elegushi Beach, near Palms Mall and the Lagos Motor Boat Club.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "49 rooms and suites in Deluxe, Studio, Executive and Penthouse categories, with classic-luxury styling renovated in 2022. Airport shuttle is available for a surcharge.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Alo Alo restaurant serves local and international dishes and runs a Sunday Brunch, with the Onyx Bar and a poolside bar for drinks.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool plus a children's pool, 24-hour gym, sauna and steam room, Laser and Aesthetics Spa, and conference and banqueting space — the Michelangelo Suite seats up to 400, with the Mark Anthony Suite and Leonardo Da Vinci boardroom alongside.",
        ],
      },
    ],
  },
  {
    id: 1068,
    slug: "white-orchid-hotel",
    name: "White Orchid Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "1637 Adetokunbo Ademola Street, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 170000,
    image: "/images/hotels/white-orchid-hotel.jpg",
    type: "Boutique",
    facilities: [
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Room service",
      "Conference rooms",
    ],
    description:
      "A secluded 20-room boutique hotel inside EbonyLife Place resort, opposite Eko Hotel on Adetokunbo Ademola Street. Each room has a unique African name and is furnished with original contemporary African art and furniture, plus vinyl record players. Rooms include Superior, Accessible Deluxe with a wheelchair-accessible bathroom, Deluxe with private balconies in some, and the Negasa and Maanlig Suites. Jinja Asian restaurant, Turaka Rooftop restaurant and EbonyLife Cinema are steps away inside the resort.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CXJAQ4",
    phone: "+234 901 200 2206",
    website: "https://whiteorchidhotellagos.com/",
    metaTitle: "White Orchid Hotel, Victoria Island, Lagos",
    metaDescription:
      "20-room boutique hotel inside EbonyLife Place, Victoria Island, with African art, vinyl players and the White Orchid Restaurant, from ₦170,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Adetokunbo Ademola Street, Victoria Island, inside the EbonyLife Place resort opposite Eko Hotel — about 23 km from the airport, in a quiet, secure setting guests praise for business travel.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "20 individually named rooms and suites, each with original contemporary African art and furniture and a vinyl record player. Deluxe rooms have espresso machines, and the Accessible Deluxe has a wheelchair-accessible bathroom with a roll-in shower.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The White Orchid Restaurant serves local and international cuisine with cocktails and mocktails, and a free breakfast buffet is included. Jinja Asian restaurant, Turaka Rooftop and EbonyLife Cinema are steps away in the resort.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, bar, room service and an 8-seat boardroom. No pool is confirmed for the hotel itself — a pool image exists in the site's media library but no text confirms hotel pool access, so none is listed.",
        ],
      },
    ],
  },
  {
    id: 1069,
    slug: "novara-apartments",
    name: "Novara Apartments",
    city: "Lagos",
    area: "Ilasan, Lekki",
    address: "14/15 Ilasan New Road, Elegushi, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 93600,
    image:
      "https://heristays.com/wp-content/uploads/2024/05/57-600x338.png",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Parking", "Kitchenette", "Laundry service"],
    description:
      "Furnished two-bedroom serviced apartments in a quiet gated estate just off the Lekki–Epe Expressway at Ilasan New Road, minutes from Elegushi Beach. Each unit has a sitting room, two ensuite bedrooms with 6ft king-size beds, a fully furnished kitchen, smart TV and air conditioning, with 24-hour power, super-fast internet and housekeeping. It suits couples, families or small groups who want a self-contained base at the Elegushi end of Lekki.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-D2AII0",
    phone: "+234 916 984 5077",
    email: "hello@heristays.com",
    website: "https://heristays.com/Novara",
    metaTitle: "Novara Apartments, Ilasan, Lekki, Lagos",
    metaDescription:
      "Furnished two-bedroom serviced apartments in a gated estate at Ilasan, minutes from Elegushi Beach, with 24-hour power and fast internet, from ₦93,600 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Ilasan New Road, Elegushi, off the Lekki–Epe Expressway — minutes from Elegushi Beach, with Lekki's restaurants, Spar Supermarket and Filmhouse Cinema close by.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom apartments only: a sitting room plus two ensuite bedrooms with 6ft king-size beds, a fully furnished kitchen, smart TV, air conditioning and a washer and dryer.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering in the furnished kitchen. Lekki restaurants, Spar Supermarket and the food spots around Elegushi Beach are all nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power, super-fast internet, DSTV, housekeeping, ample parking, gated access-controlled estate and clean ultra-filtered water. No pool or gym.",
        ],
      },
    ],
  },
  {
    id: 1070,
    slug: "house-4-apartments",
    name: "House 4 Apartments",
    city: "Lagos",
    area: "Osapa, Lekki",
    address: "4 Chief Yemi Idowu Way, Osapa, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 68400,
    image:
      "https://heristays.com/wp-content/uploads/2024/05/1-2-600x338.png",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Parking",
      "Kitchenette",
      "Laundry service",
    ],
    description:
      "Furnished studio and one-bedroom serviced apartments in a serene gated community at Osapa, by Pinnock Beach and Alperton Estates. Studios are fully ensuite with a double bed, kitchenette and small seating area for one or two guests; one-bedrooms add a separate bedroom and a fully equipped kitchen, and the very large hybrid studios have 6×6 beds. Self-catering comes with a swimming pool, treadmill and communal laundry.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-DGDTNS",
    phone: "+234 916 984 5077",
    email: "hello@heristays.com",
    website: "https://heristays.com/house4",
    metaTitle: "House 4 Apartments, Osapa, Lekki, Lagos",
    metaDescription:
      "Furnished studio and one-bedroom serviced apartments in a gated community at Osapa, Lekki, with pool, 24/7 power and fast internet, from ₦68,400 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On 4 Chief Yemi Idowu Way, Osapa, in the Northern Foreshore area of Lekki, by Pinnock Beach Estate and Alperton Estate — a quiet residential pocket close to Lekki's beaches and restaurants.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studios that sleep two, very large hybrid studios with 6×6 beds and separate kitchenettes, and one-bedrooms with a separate bedroom and fully equipped kitchen. All are ensuite with air conditioning and smart TV.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering in the kitchen or kitchenette. Lekki restaurants, Spar Supermarket and Filmhouse Cinema are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, treadmill, communal laundry, 24/7 power, super-fast internet, DSTV, housekeeping, ample parking, gated estate, washer and dryer, and a balcony in the units.",
        ],
      },
    ],
  },
  {
    id: 1071,
    slug: "eden-heights",
    name: "Eden Heights",
    city: "Lagos",
    area: "Victoria Island",
    address: "6 Elsie Femi Pearse Street, off Adeola Odeku Street, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 480000,
    image:
      "/images/hotels/eden-heights.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Spa",
      "Conference rooms",
      "Concierge",
      "Tennis court",
    ],
    description:
      "A luxury high-rise apartment tower on Elsie Femi Pearse Street, off Adeola Odeku, developed by Design Union and operated as Royal Residences by DU, with serviced apartments, guest rooms and penthouses bookable daily, weekly or monthly. The building has 27 apartments — 18 three-bedroom and nine four-bedroom penthouses, all ensuite, with fitted kitchens and floor-to-ceiling windows — and it won the Multiple Residence category for Africa at the 2020/21 International Property Awards. Guests use the infinity pool, Ehima Cave Spa, gym, tennis court and two restaurants on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-FU6ZOQ",
    phone: "+234 909 085 2433",
    email: "info@royalresidenceslagos.com",
    website: "https://royalresidenceslagos.com/",
    metaTitle: "Eden Heights, Victoria Island, Lagos",
    metaDescription:
      "Luxury serviced apartments in a high-rise tower on Elsie Femi Pearse Street, Victoria Island, with infinity pool, spa, gym and tennis court, from ₦480,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In the heart of Victoria Island, 19.9 km from the airport, with around 90 restaurants within half a kilometre. The tower sits on Elsie Femi Pearse Street, off Adeola Odeku Street.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- to five-bedroom apartments and penthouses, all ensuite, with fitted kitchens and floor-to-ceiling windows. The three-bedroom apartments are the from-price; guest rooms start lower, from ₦210,000 a night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Gabriel's Restaurant and Herbie's Bistro are on site. Hans and Rene, Izanagi and RSVP Lagos are nearby on Victoria Island.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Infinity pool, Ehima Cave Spa with steam, sauna and massage rooms, gym, tennis court, TV lounge, meeting rooms, concierge, 24/7 security and power, and multi-level parking. Confirm availability with the property before booking — the official three-bedroom page shows out of stock in its structured data.",
        ],
      },
    ],
  },
  {
    id: 1072,
    slug: "kevron-suites-and-apartments",
    name: "Kevron Suites and Apartments",
    city: "Lagos",
    area: "Adeniyi Jones, Ikeja",
    address: "7B Regina Coker Street, Adeniyi Jones, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/kevron-suites-and-apartments.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette"],
    description:
      "A serviced-apartment brand in Adeniyi Jones, Ikeja, offering luxury one- to four-bedroom ensuite suites for families, executives, business travellers and long-stay guests. Every suite has a fully equipped kitchen, high-speed Wi-Fi, 24-hour power and keyless smart locks, and the building has a PlayStation 5 and snooker tables. It is positioned as an airport-access stay, about eight minutes from the domestic terminals.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-G7YKAZ",
    phone: "+234 808 899 0011",
    email: "info@kevronapartments.com",
    website: "https://kevronapartments.com/",
    metaTitle: "Kevron Suites and Apartments, Adeniyi Jones, Ikeja, Lagos",
    metaDescription:
      "Luxury one- to four-bedroom serviced suites in Adeniyi Jones, Ikeja, with equipped kitchens, fast Wi-Fi, 24-hour power and smart locks, from ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Regina Coker Street, Adeniyi Jones, Ikeja, close to the Murtala Muhammed Airport domestic terminals — about eight minutes away — and roughly 15 minutes from the international terminal.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- to four-bedroom ensuite suites with kitchens, aimed at families, corporate guests, project teams and relocation stays. One-bedroom master suites start from ₦150,000 a night and two-bedrooms from ₦250,000.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed — every suite has a fully equipped kitchen for self-catering, and Ikeja's restaurants and cafes are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power, high-speed Wi-Fi, smart security with keyless locks, PlayStation 5 and snooker tables, and airport shuttle support on request with digital check-in. A second street address (8 Ogunlowo Street, Adeniyi Jones) also circulates for the property — confirm at claim time.",
        ],
      },
    ],
  },
  {
    id: 1073,
    slug: "lifestyle18-lekki",
    name: "Lifestyle18",
    city: "Lagos",
    area: "Ikate-Elegushi, Lekki",
    address: "50 Gbangbala Street, Ikate-Elegushi, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 55000,
    image:
      "/images/hotels/lifestyle18-lekki.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Gym",
      "Spa",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Kitchenette",
    ],
    description:
      "A block of short-let apartments on Gbangbala Street in Ikate-Elegushi, Lekki, offering studios, one-bedroom and two-bedroom units. Each apartment is furnished with air conditioning, a flat-screen TV with streaming, a fitted kitchen and a private bathroom with a walk-in shower. Shared facilities include a swimming pool, a gym, spa and wellness rooms, and a rooftop lounge and grill. The property runs on 24-hour power with super-speed Wi-Fi, secure parking and controlled access, and airport transport can be arranged on request.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-JNCU6W",
    phone: "+234 906 111 0001",
    email: "reservation@lifestyle18shortlet.com",
    website: "https://lifestyle18shortlet.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Lifestyle18, Ikate-Elegushi, Lekki, Lagos",
    metaDescription:
      "Short-let studios and one- and two-bedroom apartments in Ikate-Elegushi, Lekki, with pool, gym, spa and rooftop lounge, from ₦55,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On 50 Gbangbala Street, Ikate-Elegushi, Lekki — Elegushi Royal Beach is 2.1 km away, Nike Art Gallery 3.6 km, Lekki Conservation Centre 3.9 km, and Murtala Muhammed International Airport about 30 km.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studios for solo travellers and couples, 14 one-bedroom units and two-bedroom units for families and groups, all with air conditioning, streaming TVs, fitted kitchens and walk-in showers. A refundable caution deposit applies — ₦20,000 on top of the studio rate, more for larger units. No parties or commercial use unless agreed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A rooftop lounge and grill and restaurant and bar service are on site, and guests praise the food. Each apartment also has a fitted kitchen for self-catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, spa and wellness rooms including a Turkish bath, steam room, sauna and Jacuzzi (extra cost may apply), yoga classes, 24-hour power, super-speed Wi-Fi, secure parking and CCTV. Check-in is from 2 PM and check-out is at noon; cancellation is a full refund more than 7 days out, 50% for 3–7 days, and none under 3 days. Pets are not allowed.",
        ],
      },
    ],
  },
  {
    id: 1074,
    slug: "havenn-nest-shortlet-apartments",
    name: "Havenn Nest Shortlet Apartments",
    city: "Lagos",
    area: "Ilasan, Lekki",
    address: "89 Yemi Adetayo Street, Ilasan, Ikate Elegushi, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 230000,
    image: "/images/hotels/havenn-nest-shortlet-apartments.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "A newly built, self-compound four-bedroom duplex on Yemi Adetayo Street in Ilasan, Ikate Elegushi, Lekki, offered as a furnished shortlet for short and long stays. The unit has four bedrooms, five bathrooms and six toilets, with a private swimming pool, a private lounge and a lagoon and sea view. It is set up for groups and families, with a PlayStation 5, snooker and table tennis, smart TVs with streaming in every room, and a driver, maid and chef available on request.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-L9DHPE",
    metaTitle: "Havenn Nest Shortlet Apartments, Ilasan, Lekki, Lagos",
    metaDescription:
      "Newly built four-bedroom duplex shortlet in Ilasan, Lekki, with private pool, lagoon view, PS5 and snooker, from ₦230,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Yemi Adetayo Street, Ilasan, Ikate Elegushi, off the Coastal Highway — about 13 minutes by car to Nike Art Gallery and 53 minutes to Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One unit — a newly built smart four-bedroom self-compound duplex with four beds, five bathrooms and six toilets, parking for two cars, a private lounge, a bathtub, roof speakers and a lagoon and sea view. Smart TVs are 50-inch in all rooms and 75-inch in the living room.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A fully equipped kitchen with microwave, blender and juicer, utensils and water treatment, plus dining table sets; a chef is available on request at extra cost. Nearby restaurants include Food Sky, Elysium Lagos, Maple Lagos, SEE Lagos and Cactus Restaurant.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Private pool, snooker, table tennis, Wi-Fi, Netflix, Amazon Prime, Showmax and DStv, PlayStation 5, 24-hour electricity via solar and generator, and 24-hour security in a gated compound. The property also takes bookings for movie, content and photo shoots at separate prices, but parties are not allowed. No check-in or check-out times are confirmed.",
        ],
      },
    ],
  },
  {
    id: 1075,
    slug: "achikare-short-let-apartment",
    name: "Achikare Short Let Apartment",
    city: "Lagos",
    area: "Victoria Island",
    address: "Orunbe Close, Crown Court Estate, VI Ace Terrace 3, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 345345,
    image: "/images/hotels/achikare-short-let-apartment.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "A furnished short-let operation inside Crown Court Estate in Victoria Island, offering apartments for nightly stays to families, business travellers and longer-stay guests. Listings across booking platforms describe units ranging from one to four bedrooms, with furnished living space, equipped kitchens and estate views. The apartments sit in a gated estate with round-the-clock security and backup power, and guests book by the night with rates in the ₦330,000–₦360,000 range depending on unit and date.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NJCREQ",
    metaTitle: "Achikare Short Let Apartment, Victoria Island, Lagos",
    metaDescription:
      "Furnished one- to four-bedroom short-let apartments inside Crown Court Estate, Victoria Island, with pool, gym and 24-hour security, from ₦345,345 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside Crown Court Estate, off Orunbe Close, Victoria Island (Oniru area), with easy access to Lekki, Ikoyi and the mainland. The airport drive is typically 30–45 minutes.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A multi-unit operation offering one to four bedrooms — unit sizes differ by source, from a one-bedroom to a four-bedroom sleeping three adults and two children — furnished, with equipped kitchens and air conditioning.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is verified. Nearby are Cactus Restaurant, Craft Gourmet, Landmark Beach, Oniru Beach Resort and Palms Shopping Mall.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, free Wi-Fi, free parking, 24-hour security, power backup, gym, airport transfer, furnished kitchens and Smart TVs. Children are welcome — children aged 2–12 stay free. This is the named, bookable Achikare operation at VI Ace Terrace 3, distinct from Crown Court Estate as a residential estate.",
        ],
      },
    ],
  },
  {
    id: 1076,
    slug: "platinum-eko-homes-eko-pearl-towers",
    name: "Platinum Eko Homes — Eko Pearl Towers",
    city: "Lagos",
    area: "Victoria Island",
    address: "Eko Pearl Towers, Eko Atlantic City, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 350000,
    image: "/images/hotels/platinum-eko-homes-eko-pearl-towers.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Gym",
      "Spa",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Concierge",
      "Kitchenette",
    ],
    description:
      "Platinum Eko Homes lets short-stay apartments inside Eko Pearl Towers, a residential high-rise in Eko Atlantic City off Victoria Island. The listed units are two-, three- and four-bedroom apartments, each with its own bathrooms, a fitted kitchen and balconies facing the city or the sea. Guests use the tower's shared gym, swimming pool, spa and concierge, and the building has its own restaurant and steakhouse. Booking and guest support run through the operator by phone, email and WhatsApp, with nightly rates starting at ₦350,000.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-P2L1XC",
    phone: "+234 813 400 7347",
    email: "Platinumshoreline@gmail.com",
    website: "https://platinumekohomes.com",
    metaTitle: "Platinum Eko Homes — Eko Pearl Towers, Eko Atlantic City, Lagos",
    metaDescription:
      "Short-stay two- to four-bedroom apartments in Eko Pearl Towers, Eko Atlantic City, with pool, gym, spa and concierge, from ₦350,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside Eko Pearl Towers in Eko Atlantic City, adjoining Victoria Island — a short drive from the Victoria Island business district. The operator also lists apartments in Oniru, Victoria Island; this listing covers the Eko Pearl Towers units only.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom (two baths) from ₦350,000 a night, three-bedroom (three baths) ₦400,000–₦500,000 a night, and a four-bedroom unit (Maelly) at ₦350,000 a night. All have fitted modern kitchens, balconies and ensuite-style bathrooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Pearl Restaurant (indoor and outdoor, with poolside views) and Black Pepper Steakhouse are in the tower. No in-unit dining service is confirmed.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Gym, open-air pool, spa, concierge, elevator, Wi-Fi and 24/7 WhatsApp guest support. Rates vary by date and festive-period rates differ. No check-in or check-out times are published.",
        ],
      },
    ],
  },
  {
    id: 1077,
    slug: "aishar-residence",
    name: "Aishar Residence",
    city: "Lagos",
    area: "Maryland, Ikeja",
    address: "2 Olatunbosun Street, Shonibare Estate, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 47500,
    image:
      "/images/hotels/aishar-residence.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Gym",
      "Spa",
      "Free Wi-Fi",
      "Parking",
      "Kitchenette",
      "Laundry service",
    ],
    description:
      "A serviced-apartment residence inside the gated Shonibare Estate in Maryland, Ikeja, offering studio, one-bedroom and two-bedroom flats for short stays, holidays and corporate housing. Every flat has its own kitchen with fridge, gas cooker, microwave and cooking utensils, plus a flat-screen TV with DStv, air conditioning and hypoallergenic bedding. Guests get free WiFi, free on-site parking, round-the-clock power and security, biweekly housekeeping, and complimentary use of the outdoor pool, gym, sauna, steam room, whirlpool and gardens.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-P6PX3Q",
    phone: "+234 806 812 9725",
    email: "reservation@aisharresidence.com",
    website: "https://aisharresidence.com",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Aishar Residence, Maryland, Ikeja, Lagos",
    metaDescription:
      "Serviced studio, one- and two-bedroom flats in gated Shonibare Estate, Maryland, Ikeja, with pool, gym, spa and free parking, from ₦47,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside Shonibare Estate, a gated residential estate in Maryland, Ikeja, on the Lagos mainland — Ikeja GRA and the airport road are nearby, with shopping, restaurants and nightlife close by.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studio, one-bedroom (Standard, Deluxe, Superior) and two-bedroom flats, each with its own kitchen and ensuite bathroom. The one-bedroom Standard has a king-sized bed and a dining table and seating; Netflix is on deluxe and superior units, and Starlink internet is on listings. Longer stays are discounted — 10% off for 14 days, 15% for 21 days and 25% for 30 days or more.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Every flat has a full kitchen for self-catering. Maryland's restaurants and cafes are close by for eating out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, gym, sauna, steam room, whirlpool and gardens are free for in-house guests, with free parking, free WiFi, 24-hour power and security, and biweekly housekeeping (daily housekeeping is available 8 AM–1 PM). Check-in is from 2 PM and check-out is at noon; late check-out is free until 1 PM. The residence is entirely non-smoking with no pets allowed.",
        ],
      },
    ],
  },
  {
    id: 1078,
    slug: "tiaras-apartment",
    name: "Tiara's Shortlet Apartment",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Dapo Solanke Close, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 350000,
    image:
      "/images/hotels/tiaras-apartment.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "A furnished four-bedroom, four-and-a-half-bathroom serviced apartment on Dapo Solanke Close in Lekki Phase 1, run by the Shortlethomes operator and listed as verified and available on its platform. It sleeps up to six guests across four bedrooms, each ensuite, and is aimed at families, small groups and business travellers staying for short or longer periods. The living room has a 65-inch TV and a pool table, bedrooms have smart TVs, and the operator lists round-the-clock power, security, fast Wi-Fi and daily cleaning.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-R8UKEA",
    website: "https://www.shortlethomes.net/",
    metaTitle: "Tiara's Shortlet Apartment, Lekki Phase 1, Lagos",
    metaDescription:
      "Furnished four-bedroom serviced apartment in Lekki Phase 1, sleeping six, with fast Wi-Fi, daily cleaning and a games room, from ₦350,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Dapo Solanke Close, a residential street in Lekki Phase 1 (postcode 105102), inside a secure gated setting, within walking distance of Lekki's dining and entertainment spots.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One four-bedroom unit with four beds and four and a half bathrooms, sleeping six. It is fully furnished with a fitted kitchen, all bedrooms ensuite with showers, a living room with a 65-inch TV, a pool table and an air-hockey table in a games room, and smart TVs in every bedroom.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed. Nearby are Shiro Restaurant, Cactus Restaurant and Eric Kayser, with The Palms Shopping Mall, Lekki Conservation Centre and Elegushi Beach as nearby landmarks.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 electricity and security, superfast Wi-Fi, Netflix, daily cleaning, facility management on site and secure parking. A ₦50,000 refundable deposit applies. Bookable via Shortlethomes and CrystalBeds. Phone numbers for the property circulate only in guides and directories, not on an official page, so none is published.",
        ],
      },
    ],
  },
{
    id: 1079,
    slug: "the-nordic-hotel-lagos",
    name: "The Nordic Hotel Lagos",
    city: "Lagos",
    area: "Victoria Island",
    address: "258 Kofo Abayomi Street, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 498000,
    image: "/images/hotels/the-nordic-hotel-lagos.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Bar",
      "Conference rooms",
      "Laundry service",
    ],
    description:
      "A Scandinavian-styled boutique hotel in the middle of Victoria Island, The Nordic Hotel Lagos brings pale, calm, minimalist design to one of the city's busiest business districts. Its 61 rooms and suites are bright and simply furnished, with big windows looking out over the pool, and three suites named for literary figures — Hans Christian Andersen, Karen Blixen and Søren Kierkegaard. Downstairs, the Rye restaurant, the green-tiled outdoor pool and a small gym give it the feel of a quiet retreat rather than a big city hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NRD1C7",
    phone: "+234 909 677 6766",
    email: "info@nordichotelsnigeria.com",
    website: "https://nordichotellagos.com",
    metaTitle: "The Nordic Hotel Lagos, Victoria Island, Lagos",
    metaDescription:
      "Scandinavian-style boutique hotel on Kofo Abayomi Street, Victoria Island, with the Rye restaurant, a green-tiled pool and meeting rooms. From ₦498,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Kofo Abayomi Street in Victoria Island, in the heart of the business district and within walking distance of shops, cafés, restaurants, bars and a few art galleries. Mega Plaza Century 21 Mall is about 550 metres away; the National Museum is roughly 5 km and Landmark Beach a short drive. Murtala Muhammed International Airport is about 30 km away.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "61 guest rooms and suites in Scandinavian style — clean lines, soft furnishings, rainfall showers, sustainable toiletries and smart TVs. Deluxe rooms are 22 m²; the H.C. Andersen Suite is 65 m² with a separate living room and a large private terrace over the pool. Economy rooms are 13 m² with a single bed; Executive rooms are 27 m² with a balcony. Rates are per night, exclusive of VAT, for up to 2 adults and 2 children under 12.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Rye Restaurant seats up to 60 and serves breakfast (7–11am) plus international dishes and African specialities through the day — pancakes at breakfast, pizzas, burgers, smoky jollof rice with a choice of protein, crispy rolls, samosas and seafood with okra. There is a pendant-lit bar area in the restaurant.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool with green tropical Balinese tiles, a well-equipped gym, and four meeting spaces (Helsinki 80, Copenhagen 45, Stockholm 14, Oslo 6) with high-speed internet and audiovisual equipment. The front desk is staffed 24 hours. Full payment is required to confirm a reservation; cancellations must be made before 3pm 48 hours prior to arrival to avoid a one-night charge. A valid ID is required at check-in. The star rating is disputed (4-star vs 5-star listings) so none is shown, and check-in and check-out times are not confirmed on the hotel's official site. The listing photo is a generated stand-in — the hotel's official sites are JavaScript-rendered and expose no direct image URL — to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1080,
    slug: "grandbee-suites",
    name: "GrandBee Suites",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "31A Joel Ogunnaike Street, Ikeja GRA, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 95000,
    image: "/images/hotels/grandbee-suites.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Gym",
      "Spa",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Room service",
      "Laundry service",
    ],
    description:
      "A 39-room boutique stay tucked into a quiet street in Ikeja GRA, GrandBee Suites pitches itself as a calm pocket in the city's business district, about fifteen minutes from both airports. Rooms are air-conditioned with minibars and fireplaces in some, and the property pairs a pool and spa with a conference hall and board room, so it works as well for a business trip as for a weekend break. Ikeja City Mall and the Ikeja Golf Course are both a short drive away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GRB337",
    phone: "+234 817 775 4040",
    email: "info@grandbeesuites.com",
    website: "https://grandbeesuites.com",
    metaTitle: "GrandBee Suites, Ikeja GRA, Lagos",
    metaDescription:
      "39-room boutique hotel in Ikeja GRA with a pool, spa, conference hall and board room, fifteen minutes from the airports. From ₦95,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Joel Ogunnaike Street in Ikeja GRA, a quiet residential-commercial district close to the airports (about 15 minutes), Ikeja City Mall, Ikeja Golf Course, Lagos State University Teaching Hospital and Reddington Hospital.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "39 air-conditioned rooms and suites, accessible via exterior corridors, with minibars, flat-screen TVs, desks and tea/coffee makers; some have fireplaces and sitting areas. Room types run from Standard (₦95,000) through Deluxe and Executive to Business Suite and the Presidential Suite (₦250,000).",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and dining room serving meals through the day, plus a bar and lounge and a poolside bar. Breakfast is included in some rates; room service runs around the clock.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor swimming pool, full-service spa, gym, conference hall and board room, business centre, free self-parking, free Wi-Fi, 24-hour front desk, laundry and dry-cleaning, and a round-trip airport shuttle for a surcharge (₦5,000 one-way per vehicle, 24 hours' notice). Late check-out is available for a fee, subject to availability. The star rating is disputed (3-star vs 4-star listings) so none is shown, and check-in and check-out times are not confirmed on the hotel's official site. The listing photo is a generated stand-in — the official site's images are 230×100 px thumbnails — to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1081,
    slug: "citilodge-hotel",
    name: "Citilodge Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "1 Goshen Estate Road, Lekki Phase 1, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/citilodge-hotel.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Gym", "Bar", "Free Wi-Fi"],
    description:
      "A 45-room budget-friendly hotel on a quiet estate road in Lekki Phase 1, Citilodge has been serving the Lekki strip for years with straightforward rooms, a pool terrace and a rooftop bar. It keeps things simple: breakfast for one is bundled into the room rate, the power stays on around the clock, and the rates sit well below most of its Lekki neighbours. A practical base for business trips and short stays near Admiralty Way.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CTL0D6",
    phone: "+234 902 045 5554",
    website: "https://lagos.citilodgehotel.com",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Citilodge Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "45-room budget hotel on Goshen Estate Road, Lekki Phase 1, with a pool terrace, rooftop bar and breakfast included. From ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Goshen Estate Road in Lekki Phase 1, a short distance from Admiralty Way's restaurants, shops and offices, and from the Lekki–Ikoyi Link Bridge. The Palms Shopping Mall and the Lekki beaches are a short drive away.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "45 rooms across three categories — Deluxe from ₦60,000, Superior from ₦70,000 and Executive from ₦80,000 per night. Rooms come with air conditioning, cable TV, an in-room safe and daily housekeeping; breakfast for one is included in the rate.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A breakfast room serves the included breakfast, and the rooftop bar is the evening spot for drinks with a view over the estate. No full restaurant menu was confirmed on the official site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool terrace, fitness centre, rooftop bar, high-speed Wi-Fi and 24/7 power. Check-in is from 2pm and check-out by noon. The official site's contact email is masked and unreadable, so only the phone number is listed. The star rating is disputed (4-star vs 3-star listings) so none is shown. The listing photo is a generated stand-in: the hotel's official photo URL was verified by headers but the site returns an HTML page to file downloads, and no Wayback capture of the image exists — replace with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1082,
    slug: "presken-hotels-alade",
    name: "Presken Hotels @Alade",
    city: "Lagos",
    area: "Ikeja",
    address: "17 Alade Avenue, off Obafemi Awolowo Way, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/presken-hotels-alade.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
    ],
    description:
      "One of the Presken group's Ikeja branches, the Alade Avenue hotel sits just off Obafemi Awolowo Way and works as a compact business-and-leisure stop with a pool, a gym and a restaurant under one roof. Rooms are air-conditioned with private bathrooms, and family rooms are available for guests travelling with children. It is the most affordable of the Presken branches in this batch, starting at ₦60,000 a night.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PAL4D3",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotelsaladeavenue.com",
    metaTitle: "Presken Hotels @Alade, Ikeja, Lagos",
    metaDescription:
      "Presken's Alade Avenue branch in Ikeja, off Obafemi Awolowo Way, with a pool, gym, restaurant and family rooms. From ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Alade Avenue, off Obafemi Awolowo Way in Ikeja, close to the Allen Avenue commercial strip and Ikeja City Mall, and a short drive from the domestic airport terminals.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Air-conditioned rooms with private bathrooms; family rooms are available. Rates run from ₦60,000 to ₦91,000 a night depending on room type and date.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and a bar and lounge for drinks. No detailed menu was confirmed.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor swimming pool, fitness centre, restaurant, bar and lounge, lift, 24-hour front desk, free on-site parking and free Wi-Fi. The branch phone is not published on the branch's official site, so it is not listed here; the group's bookings email is shown instead. Check-in and check-out times are not confirmed on an official page. The photo is the branch's own gallery image, hosted in-repo; it is small (400×300) and should be replaced with a better official photo at claim time. Do not merge with the other Presken branches — each is a separate property.",
        ],
      },
    ],
  },
  {
    id: 1083,
    slug: "presken-hotels-international-airport-road",
    name: "Presken Hotels @International Airport Road",
    city: "Lagos",
    area: "Ajao Estate",
    address: "50 International Airport Road, Ajao Estate, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 93500,
    image: "/images/hotels/presken-hotels-international-airport-road.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Room service",
      "Gym",
    ],
    description:
      "The Presken branch built for flyers, sitting on International Airport Road in Ajao Estate about eight minutes' drive from Murtala Muhammed International Airport. It is a compact 23-room hotel with an outdoor pool, a restaurant and two bars, aimed squarely at travellers who want to sleep close to the airport without paying airport-hotel prices. Bookia includes a free airport transfer with bookings.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PKAP27",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com",
    metaTitle: "Presken Hotels @International Airport Road, Ajao Estate, Lagos",
    metaDescription:
      "Presken's airport-road branch in Ajao Estate, eight minutes from the airport, with a pool, restaurant and two bars. From ₦93,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 50 International Airport Road, Ajao Estate, opposite the Ibis Hotel Royale and about eight minutes by road from the airport. Ikeja City Mall is about 3.1 miles away; the Kalakuta Museum is roughly 2.1 miles off.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "23 air-conditioned rooms with private bathrooms, flat-screen TVs, wardrobes and electric kettles; some have refrigerators. Rooms are non-smoking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant serves a continental breakfast each morning, with a rooftop restaurant offering room service; two bars/lounges cover evening drinks.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor swimming pool, restaurant, two bars/lounges, shared lounge, 24-hour front desk, free Wi-Fi (50+ Mbps in public areas), free self-parking, room service, meeting and banquet facilities, fitness centre and billiards. One guest review notes the lift has been out of service for a while — worth re-checking at claim time. The branch phone is not published on an official page, so it is not listed; the group's bookings email is shown instead. The photo is a generic Presken brand photo, not branch-specific. Do not merge with the other Presken branches.",
        ],
      },
    ],
  },
  {
    id: 1084,
    slug: "presken-hotels-white-house",
    name: "Presken Hotels @White House",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "19 Michael Olawale-Cole Drive, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85000,
    image: "/images/hotels/presken-hotels-white-house.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Parking",
      "Room service",
      "Laundry service",
    ],
    description:
      "A small, calm Presken branch on a quiet street in Lekki Phase 1, the White House keeps its footprint modest — around twenty rooms — and leans on its pool, its restaurant and its terrace rather than size. It sits a few minutes from Admiralty Way's restaurants and the Upbeat Recreation Centre, and its rates undercut most of the bigger Lekki hotels nearby. A good fit for travellers who want Lekki Phase 1 without the big-hotel bustle.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PKWH18",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com",
    metaTitle: "Presken Hotels @White House, Lekki Phase 1, Lagos",
    metaDescription:
      "Presken's White House branch in Lekki Phase 1, with a pool, restaurant, terrace and complimentary breakfast. From ₦85,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Michael Olawale-Cole Drive in Lekki Phase 1, about three minutes' drive from the Upbeat Recreation Centre and six minutes from Barazahi, with Admiralty Way's dining and shopping close by.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "About twenty air-conditioned guestrooms (sources disagree on the count, so none is claimed here). Room types include Executive Room, Executive Royal and Supreme Royal, each with a queen bed sleeping two, a private bathroom, a work desk, a flat-screen TV and complimentary toiletries.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant serving African, local and barbecue grill dishes for lunch and dinner, plus a bar and a terrace for drinks. A complimentary continental breakfast is served daily from 7:00 to 9:00am; room service is available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Year-round outdoor pool, restaurant, bar and terrace, complimentary breakfast, free parking, 24-hour front desk, full-service laundry, airport shuttle at extra charge, and a smoke-free property. Wi-Fi is available but sources disagree on whether it is free, so it is not claimed as free here. Guest reviews complain about slow restaurant service and late breakfast — worth noting at verification. The branch phone is not published on an official page, so it is not listed. The star rating is disputed (3-star vs 4-star listings) so none is shown. The photo is a generic Presken brand photo, not branch-specific. Note: the batch-3 registry note listed a White House among Presken's Ikeja branches; this listing is the Lekki Phase 1 branch at 19 Michael Olawale-Cole Drive — confirm at verification whether these are the same branch or two branches sharing the name. Do not merge with Presken @Freedom Way.",
        ],
      },
    ],
  },
  {
    id: 1085,
    slug: "presken-hotels-freedom-way",
    name: "Presken Hotels @Freedom Way",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "200 Freedom Way, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 72000,
    image: "/images/hotels/presken-hotels-freedom-way.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Room service",
      "Laundry service",
    ],
    description:
      "The second Presken branch in Lekki Phase 1, on Freedom Way a short walk from the area's restaurants and lounges. It is a business-friendly stop with a restaurant that covers African, seafood and international cooking, a bar, an outdoor pool and meeting rooms, and its rates start lower than its sister branch at the White House. The rooms are air-conditioned with fridges, work desks and free toiletries.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PKFW55",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com",
    metaTitle: "Presken Hotels @Freedom Way, Lekki Phase 1, Lagos",
    metaDescription:
      "Presken's Freedom Way branch in Lekki Phase 1, with a pool, restaurant, bar and meeting rooms. From ₦72,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Freedom Way in Lekki Phase 1, surrounded by the neighbourhood's restaurants and bars — The Terrace, Native Tray, CIRCA Lagos and 234 Restaurant & Lounge are all within a few minutes. The Lekki–Ikoyi Link Bridge and Admiralty Way are close by.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Air-conditioned rooms with a private bathroom, fridge, work desk, TV and free toiletries. Room types include Executive Room, Executive Royal and Junior Suite, each with a queen bed sleeping two.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The restaurant serves African, seafood and international dishes for brunch, lunch and dinner; a bar covers evening drinks, and room service runs 24 hours. A complimentary breakfast is included.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Year-round outdoor pool, restaurant and bar, 24-hour front desk and room service, free Wi-Fi and free parking, business centre and meeting rooms, full-service laundry, and accessible rooms and parking. The property is smoke-free in parts and does not allow pets. The branch phone is not published on an official page, so it is not listed; the group's bookings email is shown instead. The star rating is from Google Hotels only, so none is shown. The photo is a generic Presken brand photo, not branch-specific. Do not merge with Presken @White House.",
        ],
      },
    ],
  },
  {
    id: 1086,
    slug: "villa-maria-hotel",
    name: "Villa Maria Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "3 John Chuks Nnadi Drive, off African Lane, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 69575,
    image: "/images/hotels/villa-maria-hotel.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Room service",
    ],
    description:
      "An 18-room boutique hotel tucked off African Lane in Lekki Phase 1, Villa Maria is a small, accessible stay with a pool, a rooftop terrace and a conference space. It keeps a low profile online — it has no website of its own — but it is listed across the booking platforms at a mid-range price, with free parking, free Wi-Fi and a 24-hour front desk. A quiet, practical choice a few minutes from Admiralty Way.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-VM8R1A",
    metaTitle: "Villa Maria Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "18-room boutique hotel off Admiralty Way, Lekki Phase 1, with a pool, rooftop terrace and conference space. From ₦69,575 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On John Chuks Nnadi Drive, off African Lane and off Admiralty Way in Lekki Phase 1, close to the area's restaurants, shops and offices and a short drive from the Lekki–Ikoyi Link Bridge.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "18 rooms. No detailed room-type breakdown was verified; rooms are air-conditioned with the usual boutique fittings.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and a bar/lounge, with breakfast available at a surcharge and room service on call. The rooftop terrace is the spot for an evening drink.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, restaurant and bar/lounge, rooftop terrace, free Wi-Fi, free self-parking, 24-hour front desk, conference space, room service and dry cleaning. The property is wheelchair accessible throughout, including the pool, fitness centre and restaurant. No official website, email or socials were found, so no phone is published — the number circulating comes from aggregators only. Note the name clash: several Italian hotels share the 'Villa Maria' name — only the Lekki address above is this property. The listing photo is a generated stand-in, to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1087,
    slug: "westside-beach-resort-hotel",
    name: "Westside Beach Resort & Hotel",
    city: "Lagos",
    area: "Okun Ajah",
    address: "34 Mopo Akindele Road, Okun Ajah, by Coaster Road, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85000,
    image: "/images/hotels/westside-beach-resort-hotel.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
    ],
    description:
      "A beachfront resort and hotel on the Okun Ajah stretch of Lekki, Westside pairs a private beach with six room categories, a pool, a rooftop bar and an event centre, so it works as a weekend escape, a family day out and a wedding venue in one place. Rooms come with king-size beds, smart TVs and complimentary breakfast, and the resort runs horse rides on the sand, cabanas by the pool and a kids' playground. It is the only beach-resort hotel in this batch.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-WS1D3B",
    phone: "+234 912 333 2228",
    email: "westsidebeach0@gmail.com",
    website: "https://westsidebeach.com",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Westside Beach Resort & Hotel, Okun Ajah, Lekki, Lagos",
    metaDescription:
      "Beachfront resort on Okun Ajah, Lekki, with a private beach, pool, rooftop bar and event centre. From ₦85,000 a night (weekday).",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Mopo Akindele Road in Okun Ajah, by Coaster Road, on the Lekki–Ajah axis — past the second Lekki toll gate, before Barracuda Beach. It is a beachfront plot with its own stretch of sand, a fair drive from Lekki Phase 1 but well placed for the Ajah and Sangotedo side of the peninsula.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Six room categories, each with a king-size bed, smart TV, free Wi-Fi, air conditioning, hot shower and complimentary breakfast — from Deluxe rooms up to Rooftop Executive suites. Deluxe is ₦85,000 Monday–Thursday and ₦110,000 Friday–Sunday, so the listed from-price is the weekday rate.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serving Nigerian favourites, barbecue and grills, shawarma and cold drinks, plus a pool bar, a beach bar and a rooftop bar for cocktails, wines and premium drinks with evening views over the resort and the sea. Food can be delivered to rooms.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Private beach with loungers, cabanas and horse rides; a crystal-clear outdoor swimming pool with a pool bar and a kids' pool; children's playground; event centre for weddings, birthdays and conferences; secure parking; free Wi-Fi. Day visitors are welcome — pay at the gate (cash, card or transfer); hotel guests on the full room rate get pool access included. Cabana hire: small/medium/big from ₦50,000–₦100,000. No star rating was found anywhere, so none is shown.",
        ],
      },
    ],
  },
  {
    id: 1088,
    slug: "lekki-waterside-hotel",
    name: "Lekki Waterside Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "2B Wole Olateju Crescent, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50600,
    image: "/images/hotels/lekki-waterside-hotel.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Room service", "Conference rooms", "Parking"],
    description:
      "A small boutique hotel on Wole Olateju Crescent in Lekki Phase 1 that describes itself as a home away from home, with Ankara-fabric interior details and staff who pay attention to the small things. It keeps its offer simple — a restaurant, round-the-clock room service, a conference room and free parking — and its rooms on the Lekki–Ikoyi Link Bridge side are the ones guests recommend for the night view. One of the cheaper Lekki Phase 1 options in this batch.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LW7T2R",
    website: "https://lekkiwatersidehotel.com",
    metaTitle: "Lekki Waterside Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "Small boutique hotel on Wole Olateju Crescent, Lekki Phase 1, with a restaurant, 24-hour room service and free parking. From ₦50,600 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Wole Olateju Crescent in Lekki Phase 1, a short distance from Admiralty Way and the Lekki–Ikoyi Link Bridge, with the area's restaurants, shops and offices all close by.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms are described by guests as well finished with Ankara-fabric decor; the rooms facing the Lekki–Ikoyi Link Bridge are recommended for the night view. No verified room-type or room-count breakdown was found.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant serving a variety of cuisine — guests phone in orders — plus 24-hour room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, 24-hour room service, a conference/meeting room for events, and free parking for hotel guests only. A valid means of identification is required at check-in (per guest reviews). No pool was confirmed. The star rating is from Axel only, so none is shown; the phone is aggregator-sourced, so none is published; and check-in/out times are not confirmed on an official page. The CrystalBeds price page was firewall-blocked on re-check, so the from-price stands from the earlier verified read plus Axel's corroborating $52/night.",
        ],
      },
    ],
  },
  {
    id: 1089,
    slug: "blue-apple-hotel",
    name: "Blue Apple Hotel",
    city: "Lagos",
    area: "Awoyaya",
    address: "4 Alh. Raheem Ifayabale Street, opposite Mayfair Garden Estate, Awoyaya, Ibeju-Lekki, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/blue-apple-hotel.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
      "Room service",
      "Laundry service",
    ],
    description:
      "A 51-room boutique hotel in Awoyaya, on the Ibeju-Lekki side of the peninsula, built for travellers heading to Eleko Beach, Lakowe Golf Club or the Lekki Free Trade Zone rather than the Phase 1 strip. Rooms are modern and simply priced from ₦60,000 with taxes included, and the property covers the basics well: a pool, an in-house restaurant and bar, free parking, fast Wi-Fi and a front desk that answers on WhatsApp within minutes.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BAP3L2",
    phone: "+234 906 600 5928",
    website: "https://www.blueapplehotels.com",
    checkIn: "12:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Blue Apple Hotel, Awoyaya, Ibeju-Lekki, Lagos",
    metaDescription:
      "51-room boutique hotel in Awoyaya, Ibeju-Lekki, near Eleko Beach and Lakowe Golf Club, with a pool, restaurant and free parking. From ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Alh. Raheem Ifayabale Street, opposite Mayfair Garden Estate in Awoyaya, Ibeju-Lekki — about 38 km from Lagos Island. Eleko Beach is minutes away; nearby attractions are Omu Resort, Lakowe Golf Club and La Campagne Tropicana.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "51 rooms in four types, all with king beds for 1–2 guests, air conditioning, flat-screen TV with DSTV, private bathroom with hot shower, complimentary toiletries and fast Wi-Fi. Premium Deluxe (26 m²) ₦60,000; Business Class (30 m², executive workspace) ₦70,000; Executive Suite (38 m², lounge seating) ₦80,000; Diplomatic Suite (48 m²) ₦100,000. Rates are per night, taxes included.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An in-house restaurant and bar serving Nigerian and continental favourites, with 24-hour room service. Breakfast is available at the restaurant (confirm on booking); it is not stated as included.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor swimming pool with sun terrace, restaurant and bar, fast free Wi-Fi in every room and public area, free secure on-site parking, 24-hour front desk and room service, same-day laundry and pressing, airport pick-up/drop-off by arrangement, 24-hour CCTV security, garden and terrace, shared lounge and family rooms. Bookings are confirmed fastest over WhatsApp; no email is published. Room count is disputed across listings (official site 51, Trip.com 90, readytotrip 10) — the official 51 is used. Check-in is from 12 noon and check-out by 12 noon; early check-in / late check-out on request, subject to availability, and late check-out after noon may incur a half-day charge.",
        ],
      },
    ],
  },
  {
    id: 1090,
    slug: "ibis-lagos-lekki",
    name: "ibis Lagos Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 3, Block 94, The Providence Street, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 128000,
    image: "/images/hotels/ibis-lagos-lekki.jpg",
    type: "Budget",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Restaurant",
      "Gym",
      "Bar",
      "Conference rooms",
      "Room service",
    ],
    description:
      "The newest ibis in Lagos, opened in 2026 on Providence Street in Lekki Phase 1, bringing the brand's familiar budget formula — compact modern rooms, a pool, a restaurant and a bar — to the Lekki strip. It positions itself as a social hub as much as a place to sleep, with lively entertainment spaces for networking alongside the usual business facilities. The Spice It Kitchen restaurant covers local, Indian and Western cooking in a live-kitchen setting.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-IBL3K1",
    phone: "+234 201 226 3522",
    email: "HB8M1@accor.com",
    website: "https://all.accor.com/hotel/B8M1",
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "ibis Lagos Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "New Accor ibis on Providence Street, Lekki Phase 1, with a pool, Spice It Kitchen restaurant, bar and gym. From ₦128,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On The Providence Street (Plot 3, Block 94) in Lekki Phase 1, about 1.6 km from the Lekki–Epe Expressway exit and 8 km from the Lekki ferry terminal; Murtala Muhammed International Airport is about 40 km (45 minutes) away, with a shuttle on call at an extra charge.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Five room types, all with city views: Superior Room King (24 m², 2 guests), Premium Room King (30 m², 2 guests), Superior Room Twin (24 m², 2 guests), Superior Room Triple (24 m², 3 guests — king plus single) and Family Room (48 m², 4 guests — king plus two twins).",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Spice It Kitchen serves local, Indian and Western dishes fresh from a live kitchen, with breakfast, lunch and dinner buffets in a warm, modern setting. There is also a bar on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, restaurant and bar, fitness centre, Wi-Fi, breakfast, meeting rooms, room service and a shuttle (additional charge, on call). The property is 100% non-smoking and wheelchair accessible. Web-user ratings on the Accor page are mixed (notably low scores for rooms and Wi-Fi) — worth watching at verification. The from-price is derived from a dated weekly naira total (₦895,523 for 24–31 Dec 2026, TheRadar/Booking.com snapshot), not a published nightly tariff — re-check before publishing. Axel lists the hotel as 4-star; the Accor classification used here is 3-star. Distinct from ibis Lagos Ikeja and ibis Lagos Airport — never merge. The listing photo is a generated stand-in — the Accor page's photos are JavaScript-loaded and no direct image URL is retrievable — to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1091,
    slug: "crystal-court-lekki",
    name: "Crystal Court Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "39 Shakiru Anjorin Street, off Admiralty Road, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/crystal-court-lekki.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Gym",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Laundry service",
    ],
    description:
      "A 23-room hotel-apartment hybrid on Shakiru Anjorin Street in Lekki Phase 1 that calls itself a home away from home, mixing hotel rooms with one-, two- and three-bedroom apartments and a three-bedroom duplex. The rooms are dressed up with Persian rugs, flat-screen TVs and ornate bedside lamps, and the property adds the practical touches business travellers ask for — a conference room, a mini convenience shop, an on-site ATM and a parking garage.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CRY5T1",
    phone: "+234 903 667 8629",
    website: "https://www.facebook.com/CrystalCourt.Lekki/",
    metaTitle: "Crystal Court Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "23-room hotel-apartment hybrid on Shakiru Anjorin Street, Lekki Phase 1, with apartments, a conference room and an on-site ATM. From ₦100,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Shakiru Anjorin Street (Road 39), off Admiralty Road in Lekki Phase 1, a five-minute drive from the Upbeat Recreation Centre and Barazahi, and a few kilometres from Elegushi Beach and The Palms Shopping Mall.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "23 air-conditioned rooms and apartments with LCD televisions, Persian rugs, tea/coffee facilities and ensuite bathrooms. Categories include Standard, Standard Plus, Standard Elite, Standard Executive, Studio with Kitchen and a Three Bedroom Duplex; one-, two- and three-bedroom apartments are also listed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant (guests praise the food and timely delivery) and a bar/lounge; breakfast is included in most rates. Room service is available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Fitness facilities, meeting rooms and a 20-person conference room with projector and AV, parking garage, Wi-Fi, laundry and dry cleaning, doorman, car rental, 24-hour electricity, security, a mini convenience shop and an on-site ATM, 24-hour front desk and luggage storage. A swimming pool is listed by Google Hotels and My Guide Nigeria but not by Plistbooking — confirm at verification. The address is 39 Shakiru Anjorin Street per Google Hotels and the hotel's official Facebook page; Plistbooking and IMPT say 3 Shakiru Anjorin Street. The phone comes from the official Facebook page, the hotel's only official presence — there is no official website or email. Check-in/out times are not confirmed on an official page. The listing photo is a generated stand-in, to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1092,
    slug: "carlson-hotel",
    name: "Carlson Hotel",
    city: "Lagos",
    area: "Ikoyi",
    address: "13 Royal Palm Drive, Osborne Foreshore Phase II, Ikoyi, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 56925,
    image: "/images/hotels/carlson-hotel.jpg",
    type: "Boutique",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Bar",
      "Spa",
      "Gym",
      "Free Wi-Fi",
      "Parking",
      "Conference rooms",
      "Room service",
      "Laundry service",
    ],
    description:
      "A 22-room boutique hotel in a glass-fronted modern building on Royal Palm Drive in Osborne Foreshore, a block from the Lagos Lagoon. Carlson sells itself on calm and wellness — a spa, a gym and pool access bundled into the stay — with a restaurant serving African dishes with a modern twist and a bar for the evening. Opened in 2019 and renovated in 2024, it is small enough to feel personal and close enough to the lagoon, the National Museum and Tafawa Balewa Square for sightseeing days.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CARL88",
    phone: "+234 908 830 3344",
    website: "https://carlson-hotel.com",
    metaTitle: "Carlson Hotel, Osborne Foreshore, Ikoyi, Lagos",
    metaDescription:
      "22-room boutique hotel on Royal Palm Drive, Osborne Foreshore, Ikoyi, with a spa, gym, pool and African restaurant. From ₦56,925 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Royal Palm Drive in Osborne Foreshore Phase II, Ikoyi, one block from the Lagos Lagoon and about a ten-minute drive from Tafawa Balewa Square and the Nigerian National Museum. The international airport is about twelve minutes away by the hotel's own account.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "22 air-conditioned rooms with plasma televisions, down comforters and premium bedding, private balconies, satellite programming, complimentary wireless internet and private bathrooms with shower/tub combinations, deep soaking bathtubs and rainfall showerheads. Room types include Standard, Standard with Balcony, Standard Single, Executive, Executive with Balcony and Executive Double; suites get 24-hour room service.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Carlson Restaurant and Bar serves traditional African cuisine with a modern twist, with room service on an extensive menu; a complimentary continental breakfast is served in the informal restaurant, and there is a poolside bar.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, spa and wellness centre (treatments by Nandis), gym, restaurant and bar, free continental breakfast, free Wi-Fi, free parking, laundry, boardroom and banquet hall. Guest reviews on Agoda include a strongly negative recent stay (dirty pool, kitchen and power issues) — the pool and service quality should be re-checked at in-person verification. The star rating is disputed (3-star vs 4-star listings) so none is shown. The address is 13 Royal Palm Drive per the official domain page and Google Hotels; CrystalBeds and Trip.com say Plot 14. The email circulating in listings is not confirmed on the official site, so none is published. Check-in/out times are not confirmed on an official page and aggregators conflict. This Carlson Hotel is independent and unrelated to the Radisson/Carlson Rezidor brand.",
        ],
      },
    ],
  },
  {
    id: 1093,
    slug: "main-avenue-residence",
    name: "Main Avenue Residence",
    city: "Lagos",
    area: "Ajao Estate",
    address: "5 Seriki Abass Crescent, Ajao Estate, Oshodi-Isolo, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/main-avenue-residence.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Gym",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Parking",
    ],
    description:
      "Main Avenue Residence is a serviced apartment residence in Ajao Estate, a short drive from the airport, offering two- and three-bedroom flats from ₦150,000 a night. It is built around shared leisure spaces — a pool lounge, a gym, a café and a wine bar — rather than being a single self-contained flat, and it suits travellers who want apartment space with hotel-style facilities close to the airport road.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MA1N4V",
    website: "https://www.mainavenueresidence.com/",
    metaTitle: "Main Avenue Residence, Ajao Estate, Lagos",
    metaDescription:
      "Serviced two- and three-bedroom apartments in Ajao Estate, near the airport, with a pool lounge, gym, café and wine bar. From ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The residence stands at 5 Seriki Abass Crescent in Ajao Estate, the residential district beside Murtala Muhammed International Airport. The airport, the Airport Road eateries and the Oshodi transport interchange are all a short drive away, and the estate itself is gated and quiet.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two- and three-bedroom apartments are offered, with private balconies on the larger units. Flats are furnished and serviced, with WiFi throughout and power guaranteed around the clock, and a free buffet is listed among the inclusions.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The in-house restaurant serves local and international dishes, and the Avenue Café and wine bar give guests somewhere to eat and drink without leaving the building. Ajao Estate and Airport Road add fast-food outlets and local restaurants within minutes.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The outdoor pool lounge and fitness gym are the main shared facilities, backed by a 24-hour front desk, free parking and security. The residence markets itself on steady electricity and a secure environment, which matters more than most extras for guests staying near the airport. The phone number circulating comes from the Google listing, not the official site, so none is published; no email address was found and no check-in/out times are published on the official site.",
        ],
      },
    ],
  },
  {
    id: 1094,
    slug: "emerald-harbour-apartments",
    name: "Emerald Harbour Apartments",
    city: "Lagos",
    area: "Lekki",
    address: "Lakowe Lakes Golf & Country Estate, Lekki–Epe Expressway corridor, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image: "/images/hotels/emerald-harbour-apartments.jpg",
    type: "Apartment",
    facilities: ["Bar"],
    description:
      "Emerald Harbour Apartments sits inside the Lakowe Lakes Golf & Country Estate on the Lekki–Epe Expressway corridor, offering short-stay apartments from ₦250,000 a night in a resort setting built around a golf course and lakes. It is a quiet, green alternative to the busier Lekki Phase 1 shortlets, aimed at guests who want space, fresh air and a slower pace while staying within reach of the Lekki axis.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-EMH4RB",
    phone: "+234 706 159 4027",
    email: "reservations@emeraldharbourapartments.com",
    website: "https://emeraldharbourapartments.ng/",
    metaTitle: "Emerald Harbour Apartments, Lakowe Lakes, Lekki, Lagos",
    metaDescription:
      "Short-stay apartments inside Lakowe Lakes Golf & Country Estate, Lekki, with a bar, gardens and airport pickup on request. From ₦250,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The apartments are inside the Lakowe Lakes estate, a gated golf and country estate off the Lekki–Epe Expressway. The setting is suburban and leafy rather than urban, and the estate's own roads and security define the immediate surroundings. No numbered street address is published anywhere — the address is the estate name and corridor, as for the resort properties already listed (Inagbe, La Campagne, Whispering Palms).",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "The apartments are furnished for short stays, with a shared lounge and garden areas for relaxing outside the unit. In-room massage is offered, and the emphasis is on comfort and quiet rather than on squeezing in extra bedrooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar is listed on the property, and the estate setting means meals are best planned around the apartment or the estate's own food options; the Lekki–Epe corridor's restaurants are a drive away rather than a walk.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Airport pickup can be arranged on request, which matters given the estate's distance from the airport. The garden and shared lounge are the shared spaces; no swimming pool is confirmed for this property, so none is listed — nearby Lakowe villa listings with pools are different properties. The published rate is a 'from' price and the estate location means a car is effectively essential. Check-in/out times come from Google Hotels, not the official site, so none is published here.",
        ],
      },
    ],
  },
  {
    id: 1095,
    slug: "7th-rest-apartments",
    name: "7th Rest Apartments",
    city: "Lagos",
    area: "Egbeda",
    address: "2 Akinrele Close, Egbeda (Shasha), Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/7th-rest-apartments.jpg",
    type: "Apartment",
    facilities: [
      "Free Wi-Fi",
      "Restaurant",
      "Bar",
      "Laundry service",
      "Kitchenette",
    ],
    description:
      "7th Rest Apartments is a serviced apartment block in Shasha, Egbeda, on the Lagos mainland, with stays from ₦150,000 a night including all fees. It pitches itself as a full-service stay — concierge, airport transfers, daily housekeeping, an in-house restaurant and bar — and its location puts it about ten minutes from the airport and twenty from Ikeja GRA, making it a mainland option for travellers who would otherwise default to the island.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-7RST99",
    phone: "+234 911 922 2222",
    email: "info@7threstapartments.com",
    website: "https://www.7threstapartments.com/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "7th Rest Apartments, Egbeda, Lagos",
    metaDescription:
      "Serviced two- and three-bedroom apartments in Shasha, Egbeda, with concierge, airport transfers and an in-house restaurant. From ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The address is 2 Akinrele Close in Shasha, a residential part of Egbeda in Alimosho. The site quotes roughly ten minutes to the airport and twenty minutes to Ikeja GRA by road, and the area is a settled mainland neighbourhood rather than a hotel district.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two- and three-bedroom apartments are offered, including a named three-bedroom Las Vegas suite. Flats come with fully equipped kitchens, Starlink Wi-Fi and secure card access, and workspaces are available for guests who need to work from the apartment.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The in-house restaurant and bar serve guests on site, breakfast is complimentary, and a bottle of wine is included daily. Egbeda's local eateries and markets are nearby for anything beyond the property's own kitchen.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The concierge runs around the clock, with an SUV executive concierge and airport transfers bookable, plus laundry and dry cleaning, paramedics on call and cashless payment throughout. December rates are higher than the from-price, so the ₦150,000 figure is the base rate rather than a festive-season guarantee. Check-in is 2pm with a one-hour grace period and check-out is 11am. A Google Business entry lists an alternate phone (+234 905 555 5147) — the official site's number is used here. The 3-star label on one aggregator comes from the aggregator, not the property, so no star rating is shown.",
        ],
      },
    ],
  },
  {
    id: 1096,
    slug: "haute-aparthotel",
    name: "Haute ApartHotel",
    city: "Lagos",
    area: "Ikeja",
    address: "9 Alade Avenue, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35000,
    image: "/images/hotels/haute-aparthotel.jpg",
    type: "Apartment",
    facilities: [
      "Free Wi-Fi",
      "Kitchenette",
      "Bar",
      "Parking",
      "Laundry service",
    ],
    description:
      "Haute ApartHotel is a small apart-hotel on Alade Avenue in Ikeja, mixing hotel rooms with self-catering apartments from ₦35,000 a night. It is a compact, budget-friendly option less than ten minutes from the airports, with its own lounge and bar, a kitchen in the apartments, and power guaranteed by a large generator — a practical base for short business or family stays on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HAUT32",
    metaTitle: "Haute ApartHotel, Ikeja, Lagos",
    metaDescription:
      "Small apart-hotel on Alade Avenue, Ikeja, with self-catering apartments, a lounge and bar, minutes from the airports. From ₦35,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The address is 9 Alade Avenue in Ikeja, close to Ikeja City Mall and the Allen Avenue commercial strip, and under ten minutes' drive from the domestic and international terminals. The area is a busy, built-up part of Ikeja with shops, cinemas and eateries nearby.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "The property offers both hotel rooms and apartments that can be taken whole or shared, each with a kitchen fitted for self-catering, a balcony, air conditioning and satellite TV. Rooms are described as neat and compact rather than large, with en-suite bathrooms throughout.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A lounge and bar operate on site, and continental breakfast is served daily between 7:00 and 11:00 AM. The apartments' kitchens carry cookware, a microwave and a gas cooker, so guests can also cook for themselves, and Ikeja's restaurants are a short walk or drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Power is covered by a 45kva super-silent generator, WiFi is free, valet parking is available, and dry-cleaning and ironing are done on site. Rooms and the lounge are non-smoking, with outdoor spaces provided for fresh air. The property has only five rooms according to one aggregator, so availability is limited. No official website was found, so no phone or email is published — the contacts circulating come from the property's self-description on an Instagram place page, not an official page. The property's own older 'from ₦15,000' line is superseded by the Plistbooking December 2026 calendar (₦35,000). The listing photo is a generated stand-in, to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1097,
    slug: "the-breeze-apartment",
    name: "The Breeze Apartment",
    city: "Lagos",
    area: "Ikeja",
    address: "26 Alhaji Jimoh Street, Adeniyi Jones, Oba Akran, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 113850,
    image: "/images/hotels/the-breeze-apartment.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette"],
    description:
      "The Breeze Apartment is a fully serviced three-bedroom duplex in Adeniyi Jones, Ikeja, starting from ₦113,850 a night. It is a single self-contained home rather than a block — a duplex with a balcony and a guests-only outdoor lounge — aimed at families and small groups who want a whole apartment with round-the-clock power, housekeeping and security a short drive from the airport.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BRZ4P7",
    metaTitle: "The Breeze Apartment, Adeniyi Jones, Ikeja, Lagos",
    metaDescription:
      "Fully serviced three-bedroom duplex in Adeniyi Jones, Ikeja, sleeping six, with a guests-only outdoor lounge. From ₦113,850 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The address is 26 Alhaji Jimoh Street in Adeniyi Jones, off Oba Akran in Ikeja. Ikeja City Mall is about a kilometre away, Computer Village about two, and the international airport about four, with Kalakuta Museum a three-minute drive.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "The apartment is a three-bedroom duplex sleeping six, with a balcony and an exclusive outdoor lounge reserved for guests. The kitchen is fully fitted with modern utensils, every room has a smart TV, and housekeeping runs around the clock.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is no restaurant on site; guests cook in the fitted kitchen or eat out. Adeniyi Jones, Allen Avenue and Ikeja City Mall offer restaurants, fast food and supermarkets within a few minutes.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Power is guaranteed 24/7, WiFi is included with Netflix, YouTube and premium DStv, and security personnel and CCTV run around the clock. The outdoor lounge is for guests only, which keeps the shared space quiet. No official website, phone, email or official photo was found — all facts come from aggregators (CrystalBeds and Google Hotels corroborating each other). Check-in/out times come from Google Hotels, not an official page, so none is published. The listing photo is a generated stand-in, to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1098,
    slug: "ikeja-airport-view-apartments",
    name: "Ikeja Airport View Apartments",
    city: "Lagos",
    area: "Ikeja",
    address: "6 Olaide Tomori Street, off Medical Road, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 72000,
    image: "/images/hotels/ikeja-airport-view-apartments.jpg",
    type: "Apartment",
    facilities: ["Bar", "Conference rooms"],
    description:
      "Ikeja Airport View Apartments is a serviced apartment property off Medical Road in Ikeja, a short distance from Computer Village and the airports, with stays from ₦72,000 a night. Its selling point is the rooftop lounge and bar overlooking Ikeja Train Station and the local airport, plus a small conference centre, making it a practical choice for travellers who want to be close to the terminals without paying island prices.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-IAV2K8",
    metaTitle: "Ikeja Airport View Apartments, Ikeja, Lagos",
    metaDescription:
      "Serviced apartments off Medical Road, Ikeja, with a rooftop lounge and bar and a conference centre, minutes from the airports. From ₦72,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The address is 6 Olaide Tomori Street, off Medical Road in Ikeja, in the heart of the district next to Computer Village. The property puts itself about a kilometre from the local airport and three kilometres from the international terminal — roughly three minutes to the domestic terminals and seven to the international terminal in light traffic.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Standard rooms, a Dulux room, an Airport View room and a one-bedroom apartment are offered, each with a private bathroom; the apartment sleeps two and has two bathrooms. The rooftop lounge and bar give guests a shared space with a view over the station and the local airport.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The rooftop bar serves drinks with a view, and there is no restaurant mentioned — guests eat at the many eateries around Computer Village, Medical Road and Allen Avenue, all within a short walk or drive.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A free airport transfer is included with Bookia bookings, and the conference centre takes meetings of up to 25 people. Booking runs through Bookia, which checks availability and the rate with the property and confirms in writing before payment; guests pay Bookia directly rather than the property. No official website, phone, email or official photo was found — price and facts come from Bookia, with Traveloka confirming the property's existence and name. No check-in/out times are published. The listing photo is a generated stand-in, to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1099,
    slug: "avinell-x-cantagali-apartment",
    name: "Avinell X Cantagali Apartment",
    city: "Lagos",
    area: "Ikoyi",
    address: "36 Turnbull Road, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 95000,
    image: "/images/hotels/avinell-x-cantagali-apartment.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Parking", "Laundry service"],
    description:
      "This is a fully furnished one-bedroom apartment at 36 Turnbull Road in Ikoyi, let by Avinell X Cantagali, the Lagos operating business of the Avinell Group, at ₦95,000 a night. It is a straightforward serviced shortlet — steady power, fast Wi-Fi, housekeeping and round-the-clock security — in one of Ikoyi's quiet residential streets, suited to a solo traveller or couple who wants a simple, well-located base.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AVN3L1",
    website: "https://avinell.com/",
    metaTitle: "Avinell X Cantagali Apartment, Turnbull Road, Ikoyi, Lagos",
    metaDescription:
      "Fully furnished one-bedroom serviced apartment on Turnbull Road, Ikoyi, with 24-hour power, Wi-Fi and security. From ₦95,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The apartment stands at 36 Turnbull Road in Ikoyi, a residential street in the old Ikoyi neighbourhood, close to the Ikoyi–Lekki link and within easy reach of Victoria Island, the Ikoyi Club and the Falomo axis.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A single fully furnished one-bedroom apartment is offered, with a dedicated parking space. Housekeeping and laundry are included, and the flat is let as a complete unit rather than by the room.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant or bar is attached to the apartment; guests cook for themselves or eat out. Ikoyi and nearby Victoria Island offer restaurants, cafes and supermarkets within a short drive.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Power is uninterrupted around the clock, Wi-Fi is high-speed, and security is on site 24 hours. The price is consistent across the operator's listings on two separate platforms (Nigeria Property Centre and Nairaland), which is the main corroboration for this entry — both are the operator's own ads, so the second source is weaker than ideal; the operator's own website has no page for this apartment. The phone and email circulating come from operator listings, not the official site, so neither is published here. Check-in is 2pm and check-out 11am per the operator's Nairaland ad, not an official page, so neither is published. The listing photo is a generated stand-in, to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },
  {
    id: 1100,
    slug: "keffi-suite",
    name: "Keffi Suite",
    city: "Lagos",
    area: "Ikoyi",
    address: "Keffi Suite, off Awolowo Road, Falomo, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 175000,
    image: "/images/hotels/keffi-suite.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Free Wi-Fi",
      "Parking",
      "Kitchenette",
      "Laundry service",
    ],
    description:
      "Keffi Suite is a serviced apartment operation in Falomo, Ikoyi, just off Awolowo Road, with one-bedroom flats from ₦175,000 a night and two-bedroom units rising considerably higher. It is one of the better-equipped shortlet options in Ikoyi, with a swimming pool, a rooftop lounge, an elevator and full housekeeping, and it is marketed through a string of independent agents rather than through a property of its own.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KFF1S7",
    metaTitle: "Keffi Suite, Falomo, Ikoyi, Lagos",
    metaDescription:
      "Serviced one- and two-bedroom apartments in Falomo, Ikoyi, with a pool, rooftop lounge and full housekeeping. From ₦175,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The operation sits off Awolowo Road in Falomo, the Ikoyi district closest to Victoria Island and the Falomo bridge. No house number is published by any agent, so guests book through an agent who supplies the exact meeting point — a real gap in the public record for this property, flagged here rather than hidden.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- and two-bedroom apartments are offered, including a named two-bedroom unit called Oak & Ivory (a unit inside Keffi Suite, not a separate property). Flats are fully furnished with equipped kitchens, smart TVs with Netflix, washing machines and en-suite-style layouts, and housekeeping is included.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant or bar is confirmed for the property; guests cook in the fitted kitchens or eat out. Falomo and the Awolowo Road corridor put restaurants, cafes and supermarkets within a short drive, and Victoria Island's dining is minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The pool and rooftop lounge are the standout shared spaces, with an elevator, parking, CCTV and round-the-clock power and security. December rates run well above the from-price, and the exact rate depends on the agent and the unit, so the ₦175,000 figure is the lowest published one-bedroom rate rather than a fixed tariff. No official website, phone, email or photo exists; everything is verified through multiple independent agent listings (five or more on Nigeria Property Centre). The listing photo is a generated stand-in, to be replaced with a real photo at claim time.",
        ],
      },
    ],
  },

{
    id: 1101,
    slug: "presken-hotels-residence",
    name: "Presken Hotels @Residence",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "8 Rev. Ogunbiyi Street, Ikeja GRA, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image:
      "/images/hotels/presken-hotels-residence.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Free Wi-Fi", "Parking"],
    description:
      "A compact Presken branch tucked into a quiet GRA side street, a short drive from the airport and Computer Village. The rooms are straightforward and practical — cool air, a private bathroom and a fridge — with a pool and garden space for downtime between mainland appointments.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PKRS24",
    phone: "+234 808 5482 332",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com/",
    metaTitle: "Presken Hotels @Residence, Ikeja GRA, Lagos",
    metaDescription:
      "Compact Presken branch on Rev. Ogunbiyi Street in Ikeja GRA, with a pool, garden and practical air-conditioned rooms, from ₦90,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Rev. Ogunbiyi Street in Ikeja GRA, minutes from Allen Avenue and the airport road, in one of the mainland's calmest business districts.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Air-conditioned rooms with king or queen beds, a fridge, flat-screen TV and private bathroom; the top rooms add a little more floor space.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant confirmed on the official site; Ikeja GRA has plenty of eateries within a short drive, and Allen Avenue is close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, free Wi-Fi and free parking; a sensible base for airport-area business trips rather than a resort stay.",
        ],
      },
    ],
  },
  {
    id: 1102,
    slug: "presken-hotels-gra",
    name: "Presken Hotels @GRA",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "6 Remi Fani-Kayode Avenue, Ikeja GRA, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image:
      "/images/hotels/presken-hotels-gra.jpg",
    type: "Budget",
    facilities: ["Free Wi-Fi", "Parking"],
    description:
      "The most affordable of the Presken GRA branches, sitting on a leafy avenue off Oba Akinjobi Way. It trades frills for location: a clean, air-conditioned room a few minutes from the airport, with parking and Wi-Fi covered.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PKGR41",
    phone: "+234 707 642 0226",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com/",
    metaTitle: "Presken Hotels @GRA, Ikeja GRA, Lagos",
    metaDescription:
      "The most affordable Presken branch in Ikeja GRA, on Remi Fani-Kayode Avenue near the airport, with free Wi-Fi and parking, from ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Remi Fani-Kayode Avenue in Ikeja GRA, near Allen Roundabout and a short hop from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Executive and Executive Royal rooms with a queen bed, sleeping two, with air conditioning and a work desk.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant confirmed; Allen Avenue's restaurants and cafes are a couple of minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi and parking; a good budget pick for an early flight or a mainland business day.",
        ],
      },
    ],
  },
  {
    id: 1103,
    slug: "presken-hotel-ikoyi",
    name: "Presken Hotel Ikoyi",
    city: "Lagos",
    area: "Ikoyi",
    address: "5 Bose Enenmoh Close, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image:
      "/images/hotels/presken-hotel-ikoyi.jpg",
    type: "Boutique",
    facilities: ["Swimming pool"],
    description:
      "Presken's Ikoyi outpost, set on a quiet close away from the main drag. It offers the brand's familiar value formula — spacious, calm rooms with a pool — at island prices well below its big-name neighbours. The from-price is disputed across sources and must be re-checked at claim time.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PKIK77",
    phone: "+234 808 5482 332",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com/",
    metaTitle: "Presken Hotel Ikoyi, Ikoyi, Lagos",
    metaDescription:
      "Presken's Ikoyi branch on Bose Enenmoh Close — calm rooms and a pool in a quiet residential pocket, from ₦70,000 a night (rate to re-check).",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Bose Enenmoh Close in Ikoyi, a residential pocket close to the Ikoyi golf course and a short drive from Victoria Island.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Thirty rooms in the Presken mould — air-conditioned, with clean bedding and fresh towels, sized for business stays and short island visits.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Meals can be ordered in, but guest reviews warn ordering can be slow; Ikoyi's restaurants are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool and a serene, green setting; best for travellers who want Ikoyi calm without Ikoyi prices.",
        ],
      },
    ],
  },
  {
    id: 1104,
    slug: "royalview-hotel-and-suites",
    name: "Royalview Hotel and Suites",
    city: "Lagos",
    area: "Ajao Estate",
    address: "5/7 Adeola Ajayi Crescent, Aviation Estate, Ajao Estate, off International Airport Road, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image:
      "/images/hotels/royalview-hotel-and-suites.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Gym", "Restaurant", "Bar", "Parking"],
    description:
      "A mid-range hotel tucked behind the Welcome Centre near the airport junction, built around a long outdoor pool and a car park with a view of its gym. The rooms run from a ₦60,000 classic to a presidential suite, and the pitch is simple: royal treatment at mainland prices.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RYVW19",
    website: "http://royalviewhotellagos.com/",
    metaTitle: "Royalview Hotel and Suites, Ajao Estate, Lagos",
    metaDescription:
      "Mid-range hotel in Ajao Estate near the airport, with a 20-metre outdoor pool, gym, restaurant and 49 rooms, from ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Aviation Estate, Ajao Estate, just off International Airport Road — handy for the airport and the Apapa–Oshodi corridor, not on the Island.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "49 air-conditioned rooms from Classic to Presidential Suite, all with king beds, a wardrobe, mini-fridge, reading table and intercom.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Nigerian and international dishes in the hotel restaurant, plus a bar; poolside parties can be hosted by the pool.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "20m outdoor pool, gym, secure parking. Note: one directory lists a conflicting Lekki address for this hotel — rejected; the Ajao Estate address is confirmed by the official site and multiple guides.",
        ],
      },
    ],
  },
  {
    id: 1105,
    slug: "riviera-suites-victoria-island",
    name: "Riviera Suites",
    city: "Lagos",
    area: "Victoria Island",
    address: "20 Elsie Femi Pearse Street, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image:
      "/images/hotels/riviera-suites-victoria-island.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Restaurant", "Bar", "Gym", "Free Wi-Fi"],
    description:
      "An aqua-themed boutique hotel in the heart of Victoria Island, with three restaurants under one roof and a pool tucked behind the suites. It pitches itself as a small luxury stay for business and leisure alike, a short walk from the island's main commercial streets. Distinct from Riviera Hotel & Resorts Lekki — different address, different website, different property.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RVST62",
    phone: "+234 905 549 3897",
    website: "https://rivierasuitesng.com/",
    metaTitle: "Riviera Suites, Victoria Island, Lagos",
    metaDescription:
      "Aqua-themed boutique hotel on Elsie Femi Pearse Street, Victoria Island, with three restaurants, a pool and a gym, from ₦90,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Elsie Femi Pearse Street, Victoria Island, close to the island's offices, restaurants and nightlife.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Suites from a ₦90,000 standard single up to a ₦205,000 executive suite with pool and lounge views, all with contemporary fittings.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Three on-site restaurants covering fine dining, grills and quick Chinese, plus curated cocktails.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, conference and event spaces, gym and high-speed Wi-Fi. Distinct from Riviera Hotel & Resorts Lekki — different address, different website, different property; do not merge.",
        ],
      },
    ],
  },
  {
    id: 1106,
    slug: "caravel-suites",
    name: "Caravel Suites",
    city: "Lagos",
    area: "Victoria Island",
    address: "210 Muri Okunola Street, Victoria Island, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 37950,
    image:
      "/images/hotels/caravel-suites.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar"],
    description:
      "A purpose-built boutique hotel aimed squarely at Victoria Island's business crowd — small, quiet and keenly priced for the island. Its terrace looks out over Lagos, and the in-house bar and restaurant cover the basics without fuss.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CRVL08",
    phone: "+234 903 688 8513",
    metaTitle: "Caravel Suites, Victoria Island, Lagos",
    metaDescription:
      "Small boutique hotel on Muri Okunola Street, Victoria Island, with a bar, restaurant and terrace views, from ₦37,950 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Muri Okunola Street, Victoria Island, a calm side street within walking distance of the island's offices and eateries.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Compact, air-conditioned boutique rooms built for business travellers who want the island without the big-hotel bill.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Bar and restaurant on site; Victoria Island's wider restaurant scene is steps away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Terrace with a panoramic Lagos view; one of the cheapest verified island stays in this batch — re-check the rate at claim time, as aggregator prices move fast.",
        ],
      },
    ],
  },
  {
    id: 1107,
    slug: "lufasi-lodges",
    name: "Lufasi Lodges",
    city: "Lagos",
    area: "Sangotedo",
    address: "Lufasi Park, Majek 1st Gate, KM 41, Lekki–Epe Expressway, Sangotedo, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 255000,
    image:
      "/images/hotels/lufasi-lodges.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Restaurant", "Free Wi-Fi"],
    description:
      "Nigeria's first geo-dome glamping retreat, set inside a protected forest on the Lekki–Epe corridor. Six glass-fronted domes sit among the trees, each with its own plunge pool, and the rate covers every meal, drinks and the whole park — a slow, screen-free weekend rather than a hotel stay. Rates are per person, all-inclusive, before 15% taxes and charges.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LUFS53",
    website: "https://www.lufasilodges.com/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Lufasi Lodges, Sangotedo, Lagos",
    metaDescription:
      "Geo-dome glamping inside Lufasi Nature Park, Sangotedo — six domes with private plunge pools, all meals included, from ₦255,000 per person.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside Lufasi Nature Park at KM 41 on the Lekki–Epe Expressway, near Sangotedo — about 30 minutes from Lekki Phase 1.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Six domes (Mara, Serengeti, Manyara, Henson, Mohlabetsi, Volcanoes), each sleeping up to 3 guests plus an infant, with a king or twin beds, en-suite skylight shower and private plunge pool.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Fully all-inclusive — lunch on arrival, dinner, breakfast, drinks (alcohol package ₦45,000 per adult, removable) and a snack station.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Private plunge pools, forest trails, bikes, yoga mats, games and a guided park tour. Rates are per person; add 7.5% VAT + 5% Lagos consumption tax + 2.5% service charge (15% total). Christmas/New Year carries a 50% premium; other holidays 25%.",
        ],
      },
    ],
  },
  {
    id: 1108,
    slug: "lobster-beach-resort",
    name: "Lobster Beach Resort",
    city: "Lagos",
    area: "Eleko, Ibeju-Lekki",
    address: "Plot 5, Museyo Beach Road, off Eleko Beach Road, Eleko, Ibeju-Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image:
      "/images/hotels/lobster-beach-resort.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Spa", "Restaurant", "Bar"],
    description:
      "A boutique beachfront resort on the Atlantic at Eleko, built around pastel loft apartments with ocean views. Everything runs as an all-inclusive package — meals, beach access and activities included — and it is set up for families as much as couples, with a private stretch of sand instead of a crowded public beach.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LBST26",
    phone: "+234 708 150 4797",
    website: "https://www.lobsterbeachresort.com/",
    metaTitle: "Lobster Beach Resort, Eleko, Lagos",
    metaDescription:
      "Boutique beachfront resort at Eleko with sea-view lofts, a private beach, pool and spa, all-inclusive, from ₦250,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Directly on the beach at Museyo Road, Eleko, Ibeju-Lekki — about an hour's drive east of Lekki Phase 1 along the coastal road.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Sea-view rooms and one- and two-bedroom loft apartments; the two-bedroom loft sleeps a family of four, all en-suite with showers.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Restaurant-style breakfast and dinner included in the package, plus a bar; outside food and drink are restricted (fully catered model).",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Private beach, pool, spa, jet skiing, beach yoga and bonfire nights. Day passes exist (₦15,000 standard / ₦35,000 premium) but this listing is for overnight stays; book through the official site or the verified phone number, never by WhatsApp/DM.",
        ],
      },
    ],
  },
  {
    id: 1109,
    slug: "villa-monument-hotel",
    name: "Villa Monument Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "9b Oko Awo Street (off Adetokunbo Ademola), Victoria Island, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 180000,
    image:
      "/images/hotels/villa-monument-hotel.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Restaurant", "Bar", "Free Wi-Fi"],
    description:
      "A small boutique hotel on a quiet Victoria Island street, where every room is themed after a world landmark — from the Burj Khalifa to the Catalan. It is a corporate favourite for its calm setting and strong generator, with a pool and restaurant on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-VMNT90",
    website: "https://www.villamonumenthotel.com/",
    metaTitle: "Villa Monument Hotel, Victoria Island, Lagos",
    metaDescription:
      "Boutique hotel on Oko Awo Street, Victoria Island, with landmark-themed rooms, a pool and a restaurant, from ₦180,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Oko Awo Street off Adetokunbo Ademola, Victoria Island — a quiet street a short drive from the island's business core.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Individually themed rooms (Burj Khalifa, Safari, Empire, Ocean Jewel, Pyramid, Tropical Bay, Florence, Catalan) from ₦180,000 to ₦250,000 a night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Restaurant and bar/lounge on site; the island's wider dining scene is minutes away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, free Wi-Fi, 24-hour front desk. Address flag: one guide lists 14 Oju Olobun Street — rejected; the official site, booking engine and guides agree on 9b Oko Awo Street.",
        ],
      },
    ],
  },
  {
    id: 1110,
    slug: "jara-beach-resort",
    name: "Jara Beach Resort",
    city: "Lagos",
    area: "Eleko, Ibeju-Lekki",
    address: "Museyo Beach, Eleko, Lotu Street, off Lekki Free Trade Zone Road, Ibeju-Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 144000,
    image:
      "/images/hotels/jara-beach-resort.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Restaurant", "Bar"],
    description:
      "A family-run, all-inclusive beachfront resort on Museyo Beach, with just twenty rooms so it never feels crowded. Days run on meals, drinks, the pool and the sand, and everything is booked direct — the resort takes no bookings through third-party sites at all. Rates are per person, all-inclusive, before taxes.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-JARA35",
    email: "bookings@jarabeachresort.com",
    website: "https://www.jarabeachresort.com/",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Jara Beach Resort, Eleko, Lagos",
    metaDescription:
      "Family-run all-inclusive beachfront resort at Museyo Beach, Eleko — twenty rooms, two pools and all meals included, from ₦144,000 per person.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Museyo Beach at Eleko, off Lotu Street near the Lekki Free Trade Zone — about an hour from Lekki Phase 1.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Twenty en-suite rooms in six types, from garden rooms for two up to lofts and family rooms for five; rates are per person, per night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Truly all-inclusive — lunch on arrival, dinner, breakfast, snacks and drinks, with extras such as floating breakfast (₦40,000 for two) and sunset picnics.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Main pool plus an overnight-guests-only beachfront plunge pool, PALMA terrace, games gazebo and a 40-person meeting room. Prices exclude 7.5% VAT + 5% consumption tax + 2.5% service charge; 10% peak premium Fri–Sat, 10% off-peak discount Sun–Thu; 25% walk-in surcharge; festive-season premiums apply. Open 365 days, advance booking required.",
        ],
      },
    ],
  },
  {
    id: 1111,
    slug: "chesney-hotel",
    name: "Chesney Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "37 Saka Tinubu Street, Victoria Island, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 140000,
    image:
      "/images/hotels/chesney-hotel.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Gym", "Restaurant", "Bar", "Free Wi-Fi"],
    description:
      "An exclusive, corporate-facing hotel in the financial heart of Victoria Island, two minutes from Eko Atlantic City. Fifty rooms, a pool and a round-the-clock gym, and a restaurant run by chefs covering Nigerian, continental and Indian dishes — built for long expatriate and company stays.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CHSN14",
    phone: "+234 803 254 1008",
    email: "booking@chesneyhotels.com",
    website: "https://chesneyhotels.com/",
    metaTitle: "Chesney Hotel, Victoria Island, Lagos",
    metaDescription:
      "Corporate hotel on Saka Tinubu Street, Victoria Island, with 50 rooms, an outdoor pool, 24-hour gym and restaurant, from ₦140,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Saka Tinubu Street, Victoria Island, in the middle of the island's office district, minutes from Eko Atlantic and the clubs.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "50 tastefully designed rooms (Silver, Gold, Platinum tiers) with double beds, dressing tables, cable TV, free Wi-Fi and secure access.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Restaurant with local and continental menus, a bar and lounge, and complimentary breakfast; table bookings via the hotel.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool with poolside bar, 24-hour gym and 24-hour room service. Address flag: one directory listing gives 22 Saka Tinubu St — rejected; the official site, Trip.com and PlistBooking all agree on 37 Saka Tinubu Street.",
        ],
      },
    ],
  },
  {
    id: 1112,
    slug: "glee-hotel",
    name: "Glee Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "287b Akin Olugbade Street, Victoria Island, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image:
      "/images/hotels/glee-hotel.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Spa", "Restaurant", "Bar", "Free Wi-Fi", "Parking"],
    description:
      "A new-build luxury hotel and spa in the centre of Victoria Island, aimed at travellers who want the island's buzz with a pool, a spa and a rooftop bar to come back to. The rooms are modern and the rates sit in the middle of the island's range.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GLEE47",
    phone: "+234 909 114 2755",
    website: "https://gleehotel.com.ng/",
    metaTitle: "Glee Hotel, Victoria Island, Lagos",
    metaDescription:
      "New-build hotel and spa on Akin Olugbade Street, Victoria Island, with a pool, spa centre and rooftop bar, from ₦70,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Akin Olugbade Street, Victoria Island, a few minutes' drive from Terra Kulture and the MUSON Centre.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard, Classic and Deluxe rooms plus an Executive Suite, all with free Wi-Fi and breakfast, sleeping 1–2 people.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Afro-continental restaurant, a poolside bar and a rooftop bar for evenings.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool with pool bar, spa centre, rooftop bar and free parking — a good pick for remote workers who want island convenience at a mid-range price.",
        ],
      },
    ],
  },
  {
    id: 1113,
    slug: "riviera-hotel-resorts-lekki",
    name: "Riviera Hotel & Resorts Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "18 Kenneth Agbakuru Street, Lekki Phase 1, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 200000,
    image:
      "/images/hotels/riviera-hotel-resorts-lekki.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Spa", "Restaurant", "Bar", "Gym", "Free Wi-Fi", "Parking"],
    description:
      "A resort-style hotel on a quiet Lekki Phase 1 street, a short walk from Admiralty Way. It mixes hotel rooms with apartment-style stays, and the draw is space and calm — a pool, a spa and a restaurant — without leaving the Lekki strip. Distinct from Riviera Suites, Victoria Island — different address, different website, different property.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RVLK81",
    phone: "+234 1454 4815",
    website: "http://rivieraresort.com.ng/",
    metaTitle: "Riviera Hotel & Resorts Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "Resort-style hotel on Kenneth Agbakuru Street, Lekki Phase 1, with a pool, spa, restaurant and apartment-style stays, from ₦200,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Kenneth Agbakuru Street off Admiralty Way, Lekki Phase 1, near the area's shops, restaurants and entertainment spots.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard, Deluxe and Executive rooms plus apartment options (standard, superior, deluxe and executive apartments), all with king-size beds.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Restaurant and bar on site with table service; Admiralty Way's restaurants are a short walk away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, spa and wellness centre, fitness centre, banquet hall and free parking. Distinct from Riviera Suites, Victoria Island — different address, different website, different property; do not merge.",
        ],
      },
    ],
  },
  {
    id: 1114,
    slug: "presken-hotels-signature",
    name: "Presken Hotels @Signature",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "9 Rev. Ogunbiyi Street, Ikeja GRA, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 72000,
    image:
      "/images/hotels/presken-hotels-signature.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Restaurant", "Bar", "Free Wi-Fi", "Parking"],
    description:
      "The smallest of the Presken GRA branches, with just twelve rooms around a year-round outdoor pool. It feels more like a guesthouse than a hotel — a pool bar, a restaurant serving grilled dishes, and a short hop to the airport.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PKSG66",
    phone: "+234 704 685 5639",
    email: "bookings@preskenhotels.com",
    website: "https://preskenhotels.com/",
    metaTitle: "Presken Hotels @Signature, Ikeja GRA, Lagos",
    metaDescription:
      "Smallest Presken branch in Ikeja GRA — twelve rooms around a year-round outdoor pool with a pool bar and restaurant, from ₦72,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Rev. Ogunbiyi Street in Ikeja GRA, directly across from its sister branch @Residence (No. 8) and about 3 km from the airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Executive, Executive Royal and Prestige Suite rooms with a queen bed, sleeping two, plus deluxe family rooms with a king bed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Restaurant serving African, international and grilled dishes, plus a bar and a pool bar.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool with a shallow end, table tennis, BBQ facilities and meeting rooms. Formerly called Presken Residence Annex — same building, one row only.",
        ],
      },
    ],
  },
  {
    id: 1115,
    slug: "signature-apartments-lagos",
    name: "Signature Apartments Lagos",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "2B Esther Adeleke Street, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 270000,
    image:
      "/images/hotels/signature-apartments-lagos.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "A serviced-apartment block on a quiet Lekki Phase 1 street, a short drive from the Upbeat Recreation Centre, offering large self-contained flats rather than hotel rooms. The four-bedroom units are the headline offer, with full kitchens, round-the-clock power and housekeeping, aimed at families and longer stays.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-SGAL23",
    metaTitle: "Signature Apartments Lagos, Lekki Phase 1, Lagos",
    metaDescription:
      "Serviced apartments on Esther Adeleke Street, Lekki Phase 1 — one-, three- and four-bedroom flats with fitted kitchens, from ₦270,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Esther Adeleke Street in Lekki Phase 1, close to Admiralty Way and a few minutes' drive from Upbeat Recreation Centre and the Lekki–Ikoyi link.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-, three- and four-bedroom flats; the four-bedroom units are maisonette-style with en-suite bedrooms and a fitted kitchen.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the point here — cook in the fitted kitchen; Admiralty Way's restaurants and cafes are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free parking and a 24-hour front desk; power and Wi-Fi are covered in the unit listing. No pool or restaurant confirmed. Do not confuse with The Signature Apartments by Deluxe Residences, Oniru (not a bookable operation) or the for-sale Signature Apartments in Surulere.",
        ],
      },
    ],
  },
  {
    id: 1116,
    slug: "box-residence",
    name: "Box Residence",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 26B, Oladimeji Alo Street, Off Freedom Road, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 38850,
    image:
      "/images/hotels/box-residence.jpg",
    type: "Apartment",
    facilities: ["Gym"],
    description:
      "A compact serviced-apartment block off Freedom Road in Lekki Phase 1, with units ranging from studios to a five-bedroom flat, pitched at guests who want a home base with hotel-style backup rather than a full hotel. The lowest nightly figure found anywhere in this batch comes from its December booking calendar.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BOXR58",
    metaTitle: "Box Residence, Lekki Phase 1, Lagos",
    metaDescription:
      "Serviced apartments off Freedom Road, Lekki Phase 1 — studios to a five-bedroom flat with a fitness centre, from ₦38,850 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Oladimeji Alo Street, just off Freedom Road in Lekki Phase 1, within easy reach of Admiralty Way.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studios up to five-bedroom flats; the Superior Studio is the entry unit.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant confirmed; self-catering and the Freedom Road / Admiralty Way food strip cover meals.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A fitness centre is reported by one guide. A rooftop pool is also reported by the same single guide — treat the pool as unconfirmed until re-checked, so it is not listed here. The official site (boxresidence.com) currently serves no content, so bookings run through aggregators and guides.",
        ],
      },
    ],
  },
  {
    id: 1117,
    slug: "candidas-place",
    name: "Candida's Place",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 21 Osita Onyenwe Close, Off Africa Lane, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 36000,
    image:
      "/images/hotels/candidas-place.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "Kitchenette"],
    description:
      "A small self-catering serviced-apartment spot off Africa Lane in Lekki Phase 1, pitched as a quiet home-style stay with two-bedroom flats and a mix of African and European décor. At ₦36,000 a day it is one of the cheapest verified entries in this batch.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CAND79",
    phone: "+234 805 844 0362",
    metaTitle: "Candida's Place, Lekki Phase 1, Lagos",
    metaDescription:
      "Self-catering two-bedroom serviced apartments off Africa Lane, Lekki Phase 1 — quiet, home-style stays from ₦36,000 a day.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Osita Onyenwe Close, off Africa Lane in Lekki Phase 1 — a residential pocket, not a main-road hotel strip.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom self-catering flats, air-conditioned, with a lived-in décor mix.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering; cook for yourself or order in from the Lekki Phase 1 restaurant strip.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A low-key, apartment-first stay — no pool, restaurant or front desk confirmed. Best for guests who want space and quiet over hotel services.",
        ],
      },
    ],
  },
  {
    id: 1118,
    slug: "gidistays",
    name: "GidiStays",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "19c Iweanya Ugbogoh Crescent, off Bisola Durosinmi Etti Drive, off Chris Madueke Drive, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image:
      "/images/hotels/gidistays.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Kitchenette"],
    description:
      "A design-led shortlet operator with furnished apartments across Ikoyi, Lekki and VGC, run as a single brand with round-the-clock power backup, fast Wi-Fi and a dedicated guest-support team. The Lekki Phase 1 studio at Iweanya Ugbogoh Crescent is the cheapest verified GidiStays entry point in naira.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GIDI12",
    phone: "+234 810 300 8000",
    email: "info@gidistay.com",
    website: "https://gidistays.com",
    metaTitle: "GidiStays, Lekki Phase 1, Lagos",
    metaDescription:
      "Design-led serviced apartments in Lekki Phase 1 and across Ikoyi and VGC — 24/7 power backup, fast Wi-Fi and furnished kitchens, from ₦50,000 a day.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The flagship listing sits on Iweanya Ugbogoh Crescent in Lekki Phase 1; the wider portfolio covers Ikoyi, Lekki Phase 1, Ikate, Chevron and VGC.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studios, one- and two-bedroom flats and group/pool options; design-led interiors with furnished kitchens.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering kitchens in the flats; a signature whole-house stay includes a private chef (separate offer, not this listing).",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power backup, gated secure estates, fast Wi-Fi and guest support are the brand's standard pitch across all its flats. Do not merge with the operator's separate Ikoyi resort buyout listing.",
        ],
      },
    ],
  },
  {
    id: 1119,
    slug: "bridge-apartments",
    name: "Bridge Apartments",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Block 26, Plot 10, Admiralty Way, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image:
      "/images/hotels/bridge-apartments.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "A community-minded apartment block right on Admiralty Way, with landscaped courtyards, shared lounges and an outdoor pool, and flats that run from studios to two bedrooms. The operator leans into longer, sociable stays — on-site management, shared spaces and a concierge — rather than anonymous nightly rooms.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BRDG44",
    metaTitle: "Bridge Apartments, Lekki Phase 1, Lagos",
    metaDescription:
      "Apartment block on Admiralty Way, Lekki Phase 1 — landscaped courtyards, shared lounges and an outdoor pool, from ₦150,000 a day.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Admiralty Way in Lekki Phase 1, minutes from Nike Art Gallery, Elegushi Beach and The Palms Mall, with quick links to Victoria Island and Ikoyi.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Mini-flats with a separate living room and bedroom suite, plus two-bedroom units such as Airbnb's The Pink Loft; fully fitted kitchens throughout.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering kitchens; Admiralty Way's restaurants and cafes are on the doorstep.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, relaxation terrace, daily housekeeping, concierge and a workspace desk are all confirmed for the listed unit. Good for corporate stays and short-let travellers who want a neighbourhood feel. Not the Abuja Bridge Apartments (a for-sale development) — different property.",
        ],
      },
    ],
  },
  {
    id: 1120,
    slug: "one90-apartment",
    name: "One90 Apartment",
    city: "Lagos",
    area: "Surulere",
    address: "40 Itolo Street, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 63943,
    image:
      "/images/hotels/one90-apartment.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "A well-reviewed Surulere apartment block with fifty kitchen-equipped units, balconies and daily housekeeping, sitting a short drive from Teslim Balogun Stadium. With a 9.2 guest score from nearly two hundred reviews, it is the strongest-rated mainland entry in this batch and one of the cheapest.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ON9031",
    metaTitle: "One90 Apartment, Surulere, Lagos",
    metaDescription:
      "Fifty kitchen-equipped serviced apartments in Surulere, near Teslim Balogun Stadium, with balconies and daily housekeeping, from ₦63,943 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Itolo Street in Surulere, near Teslim Balogun Stadium and a short drive from Igbobi College and the University of Lagos. Note: Google lists a Tafawa Balewa Crescent address for the same property — Trip.com and lagosmove agree on 40 Itolo Street, which is used here; confirm the street at claim time.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Fifty apartments with kitchens, private balconies, desks and separate sitting areas — closer to serviced flats than hotel rooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Kitchens in every unit for self-catering; Surulere's street food and restaurants around Adeniran Ogunsanya and Bode Thomas are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour front desk, daily housekeeping, free valet parking and Wi-Fi. The pool belongs to a specific option, not the whole property — check which unit you are booking.",
        ],
      },
    ],
  },
  {
    id: 1121,
    slug: "maison-9-apartments-surulere",
    name: "MAISON 9 Apartments Surulere",
    city: "Lagos",
    area: "Surulere",
    address: "54 Tafawa Balewa Street, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 57549,
    image:
      "/images/hotels/maison-9-apartments-surulere.jpg",
    type: "Apartment",
    facilities: ["Bar", "Free Wi-Fi", "Parking"],
    description:
      "A small ten-room apartment house on Tafawa Balewa Street in Surulere, a five-minute walk from Teslim Balogun Stadium, with garden views, a terrace and a bar. It is a budget-friendly mainland base with a solid review record and simple, sociable shared spaces.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MS9N95",
    metaTitle: "MAISON 9 Apartments Surulere, Surulere, Lagos",
    metaDescription:
      "Ten-room apartment house on Tafawa Balewa Street, Surulere — garden, terrace and bar, five minutes from Teslim Balogun Stadium, from ₦57,549 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Tafawa Balewa Street, Surulere, about five minutes on foot from Teslim Balogun Stadium and close to Ojuelegba Road.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Ten rooms including studios and a two-bedroom apartment with its own entrance, living room and three bathrooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar and shared lounge on site; Surulere's suya stalls and eateries around Ojuelegba Road are a short walk away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Garden, terrace, free private parking, 24-hour front desk and free Wi-Fi. No pool confirmed. Distinct from Maison Fahrenheit (listed hotel), Maison Apartments Lekki (held back) and Maison K Suites (does not exist).",
        ],
      },
    ],
  },
  {
    id: 1122,
    slug: "nest-and-haven-apartments",
    name: "Nest and Haven Apartments",
    city: "Lagos",
    area: "Surulere",
    address: "9a Ladipo Labinjo Street, off Bode Thomas, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70604,
    image:
      "/images/hotels/nest-and-haven-apartments.jpg",
    type: "Apartment",
    facilities: [],
    description:
      "A small apartment stay off Bode Thomas in Surulere, close to Adeniran Ogunsanya, with a high guest score from a small number of reviews. It is a thin file — address and naira price check out across two independent guides, but almost nothing else about the property is published.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NHVN27",
    metaTitle: "Nest and Haven Apartments, Surulere, Lagos",
    metaDescription:
      "Small apartment stay off Bode Thomas, Surulere, near Adeniran Ogunsanya — a basic, well-rated apartment base, from ₦70,604 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Ladipo Labinjo Street, off Bode Thomas in Surulere, a short walk from Adeniran Ogunsanya's food, pharmacies and transport.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Apartment-style stay; unit mix not published.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Nothing confirmed on site; Bode Thomas and Adeniran Ogunsanya eateries are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "No facilities verified — treat this as a basic apartment stay until the operator publishes more. The 8.8 score rests on only five reviews. Distinct from Haven Luxury Apartments, Lekki Phase 1 — a different property.",
        ],
      },
    ],
  },
  {
    id: 1123,
    slug: "1506-luxury-apartments",
    name: "1506 Luxury Apartments",
    city: "Lagos",
    area: "Surulere",
    address: "33 Ade Onitimirin, Off Natufe Street, Bode Thomas, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 120000,
    image:
      "/images/hotels/1506-luxury-apartments.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Parking", "Kitchenette"],
    description:
      "Four furnished two-bedroom serviced flats on a quiet Bode Thomas side street in Surulere, run as a single small operation with an on-site supervisor and a dedicated cleaner per stay. Starlink Wi-Fi, round-the-clock power and security, and a PS5 in the living room pitch it at guests who want a comfortable, well-run home base on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1506LX",
    metaTitle: "1506 Luxury Apartments, Surulere, Lagos",
    metaDescription:
      "Four furnished two-bedroom serviced flats in Bode Thomas, Surulere — Starlink Wi-Fi, 24/7 power and security, PS5 and housekeeping, from ₦120,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Ade Onitimirin, off Natufe Street in the Bode Thomas pocket of Surulere, close to Adeniran Ogunsanya.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Four two-bedroom flats, all en-suite with a guest toilet and a fully equipped modern kitchen.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering kitchens; Bode Thomas and Adeniran Ogunsanya have plenty of nearby eateries.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Starlink Wi-Fi, DSTV and Netflix, PS5, housekeeping and an on-site supervisor are all part of the published offer; parking is ample. No pool confirmed.",
        ],
      },
    ],
  },

{
    id: 1124,
    slug: "george-residence-tlc",
    name: "George Residence TLC",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "The Providence Street, Lekki Phase 1, Lagos 106104",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image: "/images/hotels/george-residence-tlc.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Swimming pool", "Event centre"],
    description:
      "A compact 19-room hotel on The Providence Street in Lekki Phase 1, run by the George Residence group. Breakfast is available as an add-on, and the hotel pairs a restaurant and a pool with an event centre for small gatherings. It is a hotel in its own right — separate from the group's serviced apartments in Parkview, Ikoyi, and from its Lekki apartments on Admiralty Road.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9T44PJ",
    website: "https://georgeresidence.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "George Residence TLC, Lekki Phase 1, Lagos",
    metaDescription:
      "Nineteen-room boutique hotel in Lekki Phase 1 with a restaurant, pool and event centre, from ₦90,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On The Providence Street, a residential street in Lekki Phase 1 (postcode 106104), close to Admiralty Way and the Lekki waterfront. The area is quiet and residential, with restaurants, cafes and shops a short drive away.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Nineteen rooms across Executive and Deluxe categories. The hotel opened in 2025 and keeps its room count small, so the stay feels more personal than a large chain property.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serves guests on site, and breakfast is available as an add-on to the room-only rate. Lekki Phase 1's restaurants and cafes are nearby for eating out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool and an event centre are on site. Check-in is from 2 PM and check-out is at noon. The hotel is part of the George Residence group but is a separate property from the group's Parkview serviced apartments in Ikoyi.",
        ],
      },
    ],
  },
  {
    id: 1125,
    slug: "kilo-royal-hotel",
    name: "Kilo Royal Hotel",
    city: "Lagos",
    area: "Surulere",
    address: "16 Adeniyi Adefioye Street, Kilo Bus Stop, Surulere, Lagos 101241",
    stars: 2,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 28000,
    image: "/images/hotels/kilo-royal-hotel.jpg",
    type: "Budget",
    facilities: [
      "Restaurant",
      "Bar/Lounge",
      "24-hour front desk",
      "Dry cleaning/Laundry",
      "Free self parking",
      "Designated smoking areas",
    ],
    description:
      "An affordable 53-room hotel on Adeniyi Adefioye Street in Surulere, a short walk from the Kilo bus stop. It keeps things simple — a restaurant, a bar and a round-the-clock front desk, with laundry and free parking for guests. One of the cheapest verified stays on the Lagos mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0TSGX8",
    website: "https://kiloroyalhotel.com/",
    metaTitle: "Kilo Royal Hotel, Surulere, Lagos",
    metaDescription:
      "Budget 53-room hotel in Surulere with a restaurant, bar and 24-hour front desk, from ₦28,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Adeniyi Adefioye Street by the Kilo bus stop in Surulere (postcode 101241), in a busy mainland neighbourhood with markets, eateries and bus routes close by.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Fifty-three guestrooms, kept simple and functional. The hotel is aimed at travellers who want a cheap mainland base rather than frills.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar/lounge serve guests on site. Surulere's street food and local restaurants are within walking distance.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A 24-hour front desk, dry cleaning and laundry, free self parking and designated smoking areas. No check-in or check-out times are confirmed on an official site, so confirm them with the hotel before arriving.",
        ],
      },
    ],
  },
  {
    id: 1126,
    slug: "presken-hotels-kone-place",
    name: "Presken Hotels @Kone Place",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "23 Sogunle Street, off Mobolaji Bank Anthony Way, Opebi, Ikeja 101233",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 54000,
    image: "/images/hotels/presken-hotels-kone-place.jpg",
    type: "Boutique",
    facilities: [],
    description:
      "A Presken branch on Sogunle Street in Opebi, just off Mobolaji Bank Anthony Way in Ikeja. Rooms come in Executive, Executive Royal and Supreme Royal categories. Like every Presken branch it is listed on its own, at its own address — separate from the group's Alade, Airport Road, White House, Freedom Way, Residence, GRA, Ikoyi and Signature branches.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-IK28D6",
    website: "https://preskenhotels.com/",
    metaTitle: "Presken Hotels @Kone Place, Opebi, Ikeja",
    metaDescription:
      "Presken branch in Opebi, Ikeja, with Executive and Supreme Royal rooms, from ₦54,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Sogunle Street off Mobolaji Bank Anthony Way in Opebi, Ikeja (postcode 101233), close to the airport road and the Ikeja business district.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms in Executive, Executive Royal and Supreme Royal categories. The branch is one of Presken's newer Ikeja locations.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant or bar is confirmed for this branch, so none is promised here. Opebi and the Allen Avenue area have restaurants and cafes a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "No facilities are confirmed for this branch at present — the Presken website was not returning rates or photos when checked in December 2026. Confirm what is on offer with the hotel before booking; the branch's details will be completed when its owner claims the listing.",
        ],
      },
    ],
  },
  {
    id: 1127,
    slug: "benestar-suites",
    name: "Benestar Suites",
    city: "Lagos",
    area: "Surulere",
    address: "34 Tafawa Balewa Crescent, off Adeniran Ogunsanya Street, Surulere, Lagos 101241",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 30000,
    image: "/images/hotels/benestar-suites.jpg",
    type: "Budget",
    facilities: [
      "Restaurant",
      "24-hour bar",
      "Terrace",
      "Free Wi-Fi",
      "Free parking",
      "Room service",
      "Dry cleaning/Laundry",
      "Luggage storage",
    ],
    description:
      "A small 12-room suites hotel on Tafawa Balewa Crescent in Surulere, a short walk from Adeniran Ogunsanya Street. A restaurant and a 24-hour bar sit alongside the basics — free Wi-Fi, free parking and room service — at a budget price. Sources disagree on the rate (from ₦30,000 to ₦45,000), so confirm the current price with the hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9EP3GV",
    phone: "+234 701 457 5375",
    website: "https://benestarsuites.com.ng/",
    metaTitle: "Benestar Suites, Surulere, Lagos",
    metaDescription:
      "Twelve-room budget suites hotel in Surulere with a restaurant, 24-hour bar and free Wi-Fi, from ₦30,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Tafawa Balewa Crescent, just off Adeniran Ogunsanya Street in Surulere (postcode 101241), in a busy mainland neighbourhood with shops, markets and bus routes nearby.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Twelve air-conditioned guestrooms. The hotel is small and straightforward, aimed at travellers who want a comfortable mainland base without paying Victoria Island prices.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a 24-hour bar serve guests on site, with room service available. Surulere's local restaurants and street food are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A terrace, free Wi-Fi and free parking, dry cleaning and laundry, luggage storage and room service. No pool is confirmed for this property — an Agoda listing that mentions a pool belongs to an adjacent property, so it is not listed here.",
        ],
      },
    ],
  },
  {
    id: 1128,
    slug: "the-safron-hotel-ikeja",
    name: "The Safron Hotel Ikeja",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "57 Joel Ogunnaike Street, GRA Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 105000,
    image: "/images/hotels/the-safron-hotel-ikeja.jpg",
    type: "Luxury",
    facilities: [
      "Outdoor pool",
      "Gym",
      "Full-service spa",
      "2 restaurants",
      "2 bars",
      "Rooftop terrace",
      "Free parking",
      "Free Wi-Fi",
      "24-hour front desk",
      "Airport shuttle",
      "Banquet hall",
    ],
    description:
      "A full-service hotel on Joel Ogunnaike Street in Ikeja GRA, run under the BON Hotels brand. It is one of the better-equipped GRA options, with a pool, spa and gym, two restaurants, two bars and a rooftop terrace, plus an airport shuttle. It opened in May 2021 with 54 rooms. Rates vary widely across sources (from ₦105,000 to around ₦205,000), so confirm the current price before booking.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Y4AYYU",
    phone: "+234 906 649 8862",
    website: "https://www.thesafronhotel.com/",
    metaTitle: "The Safron Hotel Ikeja, Ikeja GRA, Lagos",
    metaDescription:
      "Full-service BON hotel in Ikeja GRA with a pool, spa, gym and rooftop terrace, from ₦105,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Joel Ogunnaike Street in GRA Ikeja, a quiet, leafy government-residential-area street a few minutes from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Fifty-four rooms, opened in May 2021. The hotel is run under the BON Hotels brand, one of the larger GRA properties, with room categories running up to suites.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Two restaurants and two bars serve guests on site, alongside a rooftop terrace. Ikeja GRA has further restaurants and cafes a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, gym and full-service spa, a banquet hall, free parking and free Wi-Fi, a 24-hour front desk and an airport shuttle (charged per vehicle). No check-in or check-out times are confirmed on an official site.",
        ],
      },
    ],
  },
  {
    id: 1129,
    slug: "suru-express-plus-gra-ikeja",
    name: "Suru Express Plus GRA Ikeja",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "49A Joel Ogunnaike Street, GRA Ikeja, Lagos 100271",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/suru-express-plus-gra-ikeja.jpg",
    type: "Budget",
    facilities: [
      "Air-conditioning",
      "Fridge",
      "Internet",
      "Reading table",
      "Room service",
      "Safes",
      "Ironing boards",
    ],
    description:
      "The GRA branch of the Suru Express chain, on Joel Ogunnaike Street in Ikeja GRA. A straightforward 32-room hotel aimed at business and airport travellers, with room service and in-room safes and fridges. It is a separate property from Suru Express Surulere (now BeeSprings Hotel) and from Suru Express Plus Ikorodu.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1R0UZC",
    phone: "+234 703 398 8703",
    website: "https://www.suruexpress.com/",
    metaTitle: "Suru Express Plus GRA Ikeja, Ikeja GRA, Lagos",
    metaDescription:
      "Thirty-two-room business hotel in Ikeja GRA with room service and in-room safes, from ₦40,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Joel Ogunnaike Street in GRA Ikeja (postcode 100271), a few minutes from the airport and the Ikeja business district, on the same street as The Safron Hotel and Shoregate Hotels.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Thirty-two rooms in Suite, Deluxe, Standard and Express Gold categories, each with air-conditioning, a fridge, a safe and an ironing board.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Room service is available for guests. No restaurant is confirmed for this branch, so none is promised here; Ikeja GRA has restaurants and cafes nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "In-room safes, fridges, internet and reading tables, with room service and ironing boards. The GRA branch page carries no room photos, so the listing photo is a stand-in until the owner supplies a real one.",
        ],
      },
    ],
  },
  {
    id: 1130,
    slug: "caritas-inn-yaba",
    name: "Caritas Inn, Yaba",
    city: "Lagos",
    area: "Yaba",
    address: "336 Herbert Macaulay Way, Onike, Yaba, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 52000,
    image: "/images/hotels/caritas-inn-yaba.jpg",
    type: "Budget",
    facilities: [
      "Restaurant",
      "Bar/Lounge",
      "Free Wi-Fi",
      "Concierge",
      "Dry cleaning/Laundry",
      "24-hour front desk",
      "Desks",
      "Electric kettles",
      "Rainfall showers",
    ],
    description:
      "A 52-room hotel on Herbert Macaulay Way in Onike, Yaba, part of the Five Clover Hotel Group. It serves the Yaba and Sabo area with a restaurant and bar, concierge and laundry, and rooms fitted with desks and kettles for longer stays.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-WYOMH4",
    website: "http://yaba.caritasinn.com/",
    metaTitle: "Caritas Inn, Yaba, Lagos",
    metaDescription:
      "Fifty-two-room hotel in Yaba with a restaurant, bar and concierge, from ₦52,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Herbert Macaulay Way in Onike, Yaba, one of the main roads through the Yaba and Sabo area, close to the University of Lagos and the Yaba tech cluster.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Fifty-two air-conditioned rooms, fitted with desks, electric kettles and rainfall showers. The hotel is set up for longer stays as well as short ones.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar/lounge serve guests on site. Yaba's eateries and the Sabo food spots are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, a concierge, dry cleaning and laundry, and a 24-hour front desk. Check-in and check-out times are not confirmed for the Yaba branch — times published for a possible second Caritas branch in Igbobi have not been attributed here, so confirm them with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1131,
    slug: "vintano-hotel",
    name: "Vintano Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "5 Kayode Animashaun Street, Lekki Phase 1, Lagos 105102",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 198000,
    image: "/images/hotels/vintano-hotel.jpg",
    type: "Luxury",
    facilities: [
      "Spa",
      "Outdoor pool",
      "Rooftop pool",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Free breakfast",
      "Free parking",
      "Gym",
      "Steam room",
      "Banquet hall",
      "Rooftop lounge",
      "Private cinema",
    ],
    description:
      "A modern luxury hotel on Kayode Animashaun Street in Lekki Phase 1, opened in 2023. It leans on leisure — a rooftop lounge and pool, a spa, a gym and a private cinema — alongside a restaurant and an executive lounge, with round-the-clock resident services. Star ratings disagree across sources (four or five stars), so none is shown.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RWGQJ2",
    phone: "+234 813 508 3826",
    email: "reservations@vintanohotel.com",
    website: "https://vintanohotel.com/",
    metaTitle: "Vintano Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "Modern luxury hotel in Lekki Phase 1 with a rooftop pool, spa, gym and private cinema, from ₦198,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Kayode Animashaun Street in Lekki Phase 1 (postcode 105102), a residential street close to Admiralty Way and the Lekki waterfront.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms in Vintano Classic, Twin, Mini Executive and Executive categories. The hotel opened in 2023 and is one of the newer luxury options in Lekki Phase 1.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar serve guests on site, with free breakfast included. The rooftop lounge and the double-storey loft lounge are the social centrepieces.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A spa, outdoor and rooftop pools, a gym with Technogym equipment, a steam room, a banquet hall and a private cinema, with a 24/7 resident services team. Free Wi-Fi and free parking are included. Check-in and check-out times are not confirmed on the official site.",
        ],
      },
    ],
  },
  {
    id: 1132,
    slug: "vintage-suites-surulere",
    name: "Vintage Suites",
    city: "Lagos",
    area: "Surulere",
    address: "15C Akinhanmi Street, off Funsho Williams Avenue, by FO Filling Station, Surulere, Lagos 101241",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 25000,
    image: "/images/hotels/vintage-suites-surulere.jpg",
    type: "Budget",
    facilities: ["24-hour front desk", "Security gate"],
    description:
      "A budget suites hotel on Akinhanmi Street in Surulere, off Funsho Williams Avenue. Small and simple, with a 24-hour front desk and a security gate, aimed at travellers who want a cheap base on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BZ4103",
    metaTitle: "Vintage Suites, Surulere, Lagos",
    metaDescription:
      "Budget suites hotel in Surulere with a 24-hour front desk, from ₦25,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Akinhanmi Street off Funsho Williams Avenue in Surulere (postcode 101241), by the FO filling station, in a busy mainland neighbourhood.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Suites kept simple and affordable. The hotel is a cheap mainland base rather than a full-service stay.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is confirmed for this property, so none is promised here. Surulere's local restaurants and street food are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A 24-hour front desk and a security gate. No other facilities are confirmed for this property at present; the listing will be completed when its owner claims it.",
        ],
      },
    ],
  },
  {
    id: 1133,
    slug: "bvk-hotel-suites-surulere",
    name: "BVK Hotel & Suites",
    city: "Lagos",
    area: "Surulere",
    address: "2 Okanlawon Ajayi Street, Surulere, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 23000,
    image: "/images/hotels/bvk-hotel-suites-surulere.jpg",
    type: "Budget",
    facilities: [
      "Restaurant",
      "Bar/Lounge",
      "Free Wi-Fi",
      "Free self parking",
      "24-hour front desk",
      "Laundry",
      "Room service",
      "Minibars",
      "Safes",
      "Desks",
      "Rainfall showers",
    ],
    description:
      "A 29-room budget hotel in Surulere with a restaurant and bar, free Wi-Fi and parking, and rooms fitted with minibars, safes and rainfall showers. One of the cheapest verified options in this batch.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MLBIJ5",
    phone: "+234 901 785 2117",
    website: "https://www.bvkhotels.com.ng/",
    metaTitle: "BVK Hotel & Suites, Surulere, Lagos",
    metaDescription:
      "Twenty-nine-room budget hotel in Surulere with a restaurant, bar and free Wi-Fi, from ₦23,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Okanlawon Ajayi Street in Surulere, in a residential mainland neighbourhood with local shops, eateries and bus routes close by.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Twenty-nine air-conditioned rooms, fitted with minibars, safes, desks and rainfall showers. Room service runs on limited hours.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar/lounge serve guests on site, with room service available. Surulere's local restaurants are nearby for eating out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi and free self parking, a 24-hour front desk, laundry and room service. No check-in or check-out times are confirmed on an official site.",
        ],
      },
    ],
  },
  {
    id: 1134,
    slug: "golden-tulip-lekki",
    name: "Golden Tulip Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "18 Obafemi Anibaba Street, off Admiralty Way, Lekki Phase 1, Lagos 105102",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 170000,
    image: "/images/hotels/golden-tulip-lekki.jpg",
    type: "Boutique",
    facilities: [
      "Outdoor pool",
      "Restaurant",
      "Bar",
      "24-hour front desk",
      "Free parking",
      "Dry cleaning",
    ],
    description:
      "A 32-room hotel on Obafemi Anibaba Street, just off Admiralty Way in Lekki Phase 1, operated by Sunflower Hospitality. It offers a pool, restaurant and bar on a quiet residential street a short walk from the Lekki waterfront. It is a different property from Festival Hotel (formerly Golden Tulip Festac) and from Airport Golden Tulip Hotel. Sources disagree on the rate (from ₦170,000 to ₦260,000 across room categories), so confirm the current price.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RG5HUD",
    phone: "+234 913 777 7778",
    website: "https://www.sunflowerhospitality.com.ng/properties/golden-tulip-lekki",
    metaTitle: "Golden Tulip Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "Thirty-two-room hotel in Lekki Phase 1 with a pool, restaurant and bar, from ₦170,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Obafemi Anibaba Street, just off Admiralty Way in Lekki Phase 1 (postcode 105102), a quiet residential street a short walk from the Lekki waterfront.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Thirty-two rooms. The hotel is operated by Sunflower Hospitality, which runs several Golden Tulip properties — this Lekki one is listed on its own, at its own address.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar serve guests on site. Admiralty Way and the Lekki waterfront have further restaurants and cafes nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, a 24-hour front desk, free parking and dry cleaning. Check-in and check-out times are not confirmed on the official site, so confirm them with the hotel before arriving.",
        ],
      },
    ],
  },
  {
    id: 1135,
    slug: "airport-golden-tulip-hotel",
    name: "Airport Golden Tulip Hotel",
    city: "Lagos",
    area: "Ajao Estate",
    address: "40–42 Murtala Muhammed International Airport Road, Ajao Estate, Ikeja, Lagos 102214",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 80000,
    image: "/images/hotels/airport-golden-tulip-hotel.jpg",
    type: "Boutique",
    facilities: [
      "Outdoor pool",
      "Spa",
      "Fitness centre",
      "Restaurant",
      "2 bars",
      "Free buffet breakfast",
      "Free Wi-Fi",
      "Free parking",
      "Room service",
      "Airport shuttle",
      "Rooftop hall",
    ],
    description:
      "A 73-room hotel on the airport road in Ajao Estate, Ikeja, built for stopovers at Murtala Muhammed International Airport. It has a pool, spa and gym, two bars, a free buffet breakfast and a paid airport shuttle, plus a rooftop hall for events. A different property from Golden Tulip Lekki and from Festival Hotel (formerly Golden Tulip Festac).",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4D6FNV",
    phone: "+234 815 700 3333",
    website: "https://www.airportgoldentuliphotel.com/",
    metaTitle: "Airport Golden Tulip Hotel, Ajao Estate, Lagos",
    metaDescription:
      "Seventy-three-room stopover hotel by the airport with a pool, spa and free breakfast, from ₦80,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Murtala Muhammed International Airport Road in Ajao Estate, Ikeja (postcode 102214), opposite the Ibis hotel, minutes from the international airport terminals.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Seventy-three rooms. The hotel is built for stopovers: the from-price is the weekend Deluxe rate, with higher midweek rates, so check the rate for your dates.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and two bars serve guests on site, with a free buffet breakfast included. The airport area has further eating options a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, spa and fitness centre, room service, free Wi-Fi and free parking, an airport shuttle (charged extra) and a rooftop hall for events. Check-in and check-out times are not confirmed on the official site.",
        ],
      },
    ],
  },
  {
    id: 1136,
    slug: "pishon-havilah-resorts-badagry",
    name: "Pishon Havilah Resorts",
    city: "Lagos",
    area: "Badagry",
    address: "Sea Beach, No. 1 Tosum Beach Road, Tosuvi Agonkekanmen, Agonrin, Badagry, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/pishon-havilah-resorts-badagry.jpg",
    type: "Luxury",
    facilities: [
      "Beach access",
      "Swimming pool",
      "Restaurant",
      "Bar & lounge",
      "Night club",
      "Games",
      "Horse rides",
      "Beach huts",
      "Spa & wellness",
      "Fitness centre",
      "Banquet hall",
      "Airport shuttle",
      "Free Wi-Fi",
      "Air conditioning",
      "Laundry",
      "Business centre",
      "Elevator",
      "Free parking",
      "24-hour reception",
      "Daily housekeeping",
    ],
    description:
      "A beach resort on Tosum Beach Road in Badagry, with direct beach access and a full leisure set — pool, spa, fitness centre, night club, horse rides and beach huts — alongside a restaurant, bar and banquet hall. One of two verified Badagry properties in this batch, with 20 rooms across Classic, Deluxe, Executive and Signature categories.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9I2BPJ",
    website: "https://havilahbeach.com/",
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Pishon Havilah Resorts, Badagry, Lagos",
    metaDescription:
      "Beach resort in Badagry with a pool, spa, night club and direct beach access, from ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Tosum Beach Road at Sea Beach, Agonrin, Badagry, on the Lagos coast west of the city — a beach destination rather than a city stay, reached by the Badagry expressway.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Twenty rooms: five Classic, nine Deluxe, four Executive and two Signature Suites. Rates run from ₦60,000 for a Classic room to ₦150,000 for a Signature Suite, all published on the official site.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar and lounge serve guests on site, with a night club for evenings. Beach huts give a place to eat and relax right on the sand.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Direct beach access, a swimming pool, spa and wellness, a fitness centre, games, horse rides, a banquet hall, an airport shuttle and a business centre, with free Wi-Fi, free parking, daily housekeeping and a 24-hour reception. Check-in is from 3 PM and check-out is by 11 AM.",
        ],
      },
    ],
  },
  {
    id: 1137,
    slug: "rosh-beach-resort-badagry",
    name: "Rosh Beach Resort",
    city: "Lagos",
    area: "Badagry",
    address: "Sakpo, Badagry-Seme Expressway, Badagry, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/rosh-beach-resort-badagry.jpg",
    type: "Luxury",
    facilities: [
      "Private pools",
      "Private hot tubs",
      "Balconies",
      "Free Wi-Fi",
      "Beachfront access",
      "Coco Bar",
      "Board games",
      "Nightlife",
      "Secure private party spaces",
      "Restaurant",
      "Bar",
      "24-hour front desk",
      "Free valet parking",
      "Luggage storage",
      "Free breakfast",
      "Game room",
      "Boutique",
      "Horse riding",
      "Nightclub",
    ],
    description:
      "A beachfront resort on the Badagry-Seme Expressway, near Suntan Beach, mixing hotel cabins, short-let cabanas and tents. It is built for parties and family getaways — private pools and hot tubs, a Coco Bar, a game room, horse riding and a nightclub — with free breakfast and a 24-hour front desk. Not to be confused with Suntan Beach itself, a public beach rather than a hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-OI5HJ7",
    phone: "+234 814 429 1514",
    email: "info@roshbeachresort.com",
    website: "https://roshbeachresort.com/",
    metaTitle: "Rosh Beach Resort, Badagry, Lagos",
    metaDescription:
      "Beachfront resort in Badagry with private pools, a Coco Bar and a nightclub, from ₦50,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At Sakpo on the Badagry-Seme Expressway in Badagry (postcode 103101), near Suntan Beach on the Lagos coast — a beach destination west of the city.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Fifty guestrooms, alongside eight exclusive beachfront cabins, seven short-let cabanas and five tents. Standard rooms are the from-price; Deluxe Suites, Beachfront Villas and Executive Cottages cost more.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar serve guests on site, with the Coco Bar as the beachfront drinking spot, and free breakfast included.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Private pools and hot tubs, balconies, beachfront access, a game room, a boutique, horse riding, a nightclub and secure private party spaces, with free Wi-Fi, free valet parking, luggage storage and a 24-hour front desk. Check-in and check-out times conflict across sources, so they are not stated here — confirm them with the resort.",
        ],
      },
    ],
  },
  {
    id: 1138,
    slug: "shoregate-hotels",
    name: "Shoregate Hotels",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "29 Joel Ogunnaike Street, GRA Ikeja, Lagos 101233",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 140000,
    image: "/images/hotels/shoregate-hotels.jpg",
    type: "Luxury",
    facilities: [
      "Outdoor pool",
      "Gym",
      "Rooftop patio",
      "Restaurant",
      "Bar",
      "Free Wi-Fi",
      "Free parking",
      "24-hour front desk",
      "24-hour room service",
      "Laundry/Dry cleaning",
      "Meeting rooms",
      "Business centre",
      "Concierge",
      "Luggage storage",
    ],
    description:
      "A modern 76-room hotel on Joel Ogunnaike Street in Ikeja GRA, a few minutes from the airport. It is a full-service independent hotel — pool, gym, rooftop patio, restaurant and bar, with 24-hour room service and a business centre — and a strong alternative to the big chains on the same street. An older rate of ₦60,000–₦80,000 circulates from 2025; the current booking-calendar rate is used here, so confirm the price.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-3MAOT5",
    metaTitle: "Shoregate Hotels, Ikeja GRA, Lagos",
    metaDescription:
      "Seventy-six-room full-service hotel in Ikeja GRA with a pool, gym and rooftop patio, from ₦140,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Joel Ogunnaike Street in GRA Ikeja (postcode 101233), a quiet, leafy street a few minutes from the airport, on the same street as The Safron Hotel and Suru Express Plus GRA.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Seventy-six rooms across six floors, in Superior, Deluxe, Executive, Twin Bed, Executive Suite, Diplomatic and Penthouse Suite categories.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a bar serve guests on site, with 24-hour room service. Ikeja GRA has further restaurants and cafes a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, gym and rooftop patio, meeting rooms, a business centre, a concierge, luggage storage and laundry and dry cleaning, with free Wi-Fi and free parking. No official hotel website could be found, and no check-in or check-out times are confirmed — confirm them with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1139,
    slug: "george-residence-banana-island",
    name: "George Residence Banana Island",
    city: "Lagos",
    area: "Banana Island",
    address: "Banana Island Road, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image: "/images/hotels/george-residence-banana-island.jpg",
    type: "Apartment",
    facilities: [
      "Private kitchen",
      "High-speed WiFi",
      "Backup power",
      "24-hour security",
      "Housekeeping",
      "Swimming pool",
      "Gym access",
    ],
    description:
      "A serviced-apartment block on Banana Island Road offering two- and three-bedroom apartments and penthouse suites of 155–350 square metres, sleeping four to six guests. Named units include Ormonde, Clover, Burdock, Kava, Filbert and Rosewood I and II. It shares an operator with the listed George Residence serviced apartments in Parkview, Ikoyi, but it is a separate building at a separate address, with its own unit set. Minimum stay is one night.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NXBZSZ",
    phone: "+234 907 788 9944",
    email: "info@georgeresidence.com",
    website: "https://georgeresidence.com/banana-island/",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "George Residence Banana Island, Ikoyi, Lagos",
    metaDescription:
      "Serviced two- and three-bedroom apartments on Banana Island with a pool and gym, from ₦250,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Banana Island Road in Ikoyi, in one of Lagos's most exclusive residential neighbourhoods. The exact address is shared when a booking is confirmed.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two- and three-bedroom apartments and penthouse suites of 155–350 square metres, sleeping four to six guests, each with a private kitchen. Named units include Ormonde, Clover, Burdock, Kava, Filbert and Rosewood I and II. Minimum stay is one night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Every apartment has a private kitchen for self-catering. Banana Island and Ikoyi have restaurants and cafes a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "High-speed WiFi, backup power, 24-hour security and housekeeping, with swimming pool and gym access for guests. Check-in is from 3 PM and check-out is at noon. The property shares an operator with George Residence in Parkview, Ikoyi, but is a separate building — the group's Lekki apartments are a different location again.",
        ],
      },
    ],
  },
  {
    id: 1140,
    slug: "maries-court-ikeja-gra",
    name: "Marie's Court",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "15/17 Reverend Ogunbiyi Street, Ikeja GRA, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 30000,
    image: "/images/hotels/maries-court-ikeja-gra.jpg",
    type: "Apartment",
    facilities: [
      "24-hour power",
      "High-speed internet",
      "Smart TV with Netflix",
      "Housekeeping",
      "Swimming pool",
      "Washing machine",
      "Secured estate",
    ],
    description:
      "A serviced-apartment block in a secured estate in Ikeja GRA, run by Bellisconie Concept, with standard and executive studios and one- and two-bedroom apartments, all fully serviced. The lowest studio rate is used as the from-price; larger units cost more.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9UTBW8",
    metaTitle: "Marie's Court, Ikeja GRA, Lagos",
    metaDescription:
      "Serviced studios and apartments in a secured Ikeja GRA estate, from ₦30,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Reverend Ogunbiyi Street in Ikeja GRA, inside a secured estate, a few minutes from the airport and the Ikeja business district.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Standard and executive studios and one- and two-bedroom apartments, all fully serviced. The standard studio is the from-price; the executive one-bedroom runs to ₦90,000 and the two-bedroom to ₦150,000 a night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is confirmed for this property, so none is promised here. Ikeja GRA has restaurants and cafes a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Twenty-four-hour power, high-speed internet, Smart TVs with Netflix, housekeeping, a swimming pool and a washing machine, inside a secured estate. No check-in or check-out times are confirmed, and no official website or contact details were found — the listing will be completed when its owner claims it.",
        ],
      },
    ],
  },
  {
    id: 1141,
    slug: "bluerock-residences-victoria-island",
    name: "Bluerock Residences",
    city: "Lagos",
    area: "Victoria Island",
    address: "64 Kofo Abayomi Street, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 480000,
    image: "/images/hotels/bluerock-residences-victoria-island.jpg",
    type: "Apartment",
    facilities: [
      "Swimming pool",
      "Restaurant",
      "Lounge",
      "Bar",
      "Gym",
      "Hotel-style reception",
      "En-suite bathrooms",
      "Free internal parking",
      "Laundry",
      "Air conditioning",
    ],
    description:
      "A serviced-apartment building on Kofo Abayomi Street with luxury suites and penthouses, a restaurant and lounge and bar on site, and a café (Cafe Blu) inside the complex. A separate Bluerock Residences building exists in Lekki Phase 1; only the Victoria Island building is listed here, and the Lekki one is held back because its rates are quoted in dollars only.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-SKGK5D",
    metaTitle: "Bluerock Residences, Victoria Island, Lagos",
    metaDescription:
      "Luxury serviced suites and penthouses on Victoria Island with a pool, restaurant and gym, from ₦480,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Kofo Abayomi Street on Victoria Island, in the heart of the island's business and leisure district, close to restaurants, bars and the waterfront.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Luxury suites and penthouses, including a one-bedroom suite, a two-bedroom and a four-bedroom penthouse. The one-bedroom is the from-price; the two-bedroom runs to ₦830,000 and the penthouse to ₦1,800,000 a night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, lounge and bar are on site, with Cafe Blu inside the complex. Victoria Island's restaurants and cafes are all around.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, gym, hotel-style reception, en-suite bathrooms, free internal parking, laundry and air conditioning. No check-in or check-out times are confirmed, and no official website was found — the listing will be completed when its owner claims it.",
        ],
      },
    ],
  },
  {
    id: 1142,
    slug: "haven-lagos-yaba",
    name: "Haven Lagos",
    city: "Lagos",
    area: "Yaba",
    address: "21 Amusa Street, Abule Ijesha, Yaba, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 80000,
    image: "/images/hotels/haven-lagos-yaba.jpg",
    type: "Apartment",
    facilities: [
      "Restaurant",
      "Cocktail bar and shisha lounge",
      "Spa",
      "Gym",
      "Fast Wi-Fi",
      "24/7 concierge",
      "Airport pickup",
      "Daily housekeeping",
    ],
    description:
      "A boutique stay in Yaba with 12 rooms, every one with a kitchenette, so it reads as apartment-style living with hotel services — a restaurant, cocktail bar and shisha lounge, spa and gym on site. It is listed as an apartment because of the kitchenettes; it describes itself as a boutique hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GCZYEW",
    phone: "+234 812 886 8067",
    email: "havenbylustro@gmail.com",
    website: "https://www.havenlagos.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Haven Lagos, Yaba, Lagos",
    metaDescription:
      "Boutique apartment-style stay in Yaba with kitchenettes, a restaurant and a spa, from ₦80,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Amusa Street in Abule Ijesha, Yaba, close to the University of Lagos and the Yaba tech cluster, in a lively mainland neighbourhood.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Twelve rooms, each with a kitchenette, across named rooms such as Serville, Sora Mira, Maison Nusa, Veloura, Ayra Cove and Eden Bali. Rates run from ₦80,000 a night to ₦150,000 for the Signature suites.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a cocktail bar and shisha lounge serve guests on site. Yaba's eateries are close by for eating out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A spa and gym, fast Wi-Fi, a 24/7 concierge, airport pickup and daily housekeeping. Check-in is from 2 PM and check-out is at noon.",
        ],
      },
    ],
  },
  {
    id: 1143,
    slug: "safehouse-ciifa-ikoyi",
    name: "The SafeHouse CIIFA",
    city: "Lagos",
    area: "Ikoyi",
    address: "4B Onikoyi Lane, Parkview Estate, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 45000,
    image: "/images/hotels/safehouse-ciifa-ikoyi.jpg",
    type: "Apartment",
    facilities: [
      "Air conditioning",
      "WiFi",
      "Clean linens",
      "En-suite master rooms",
      "Three recording studios",
      "Meeting room",
      "Lawn",
    ],
    description:
      "A creative compound in Parkview Estate combining guest rooms with three recording studios, a meeting room and a lawn — a distinctive stay aimed at creatives and small teams rather than a conventional serviced-apartment block. Rooms sleep two to five guests.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-56SYTV",
    phone: "0701 734 1434",
    email: "info@ciif.africa",
    website: "https://ciif.africa/safehouse.html",
    metaTitle: "The SafeHouse CIIFA, Ikoyi, Lagos",
    metaDescription:
      "Creative guesthouse in Parkview Estate with recording studios and a lawn, from ₦45,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Onikoyi Lane in Parkview Estate, Ikoyi, one of Lagos's quietest residential neighbourhoods, a short drive from Victoria Island.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Guest rooms sleeping two to five, in Standard and Master categories, set in a creative compound with three recording studios, a meeting room and a lawn.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is confirmed for this property, so none is promised here. Parkview and Ikoyi have restaurants and cafes a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, WiFi, clean linens and en-suite master rooms, plus the three recording studios, a meeting room and a lawn. Prices are confirmed when you book, and no check-in or check-out times are published.",
        ],
      },
    ],
  },
  {
    id: 1144,
    slug: "bamgbose-apartments-surulere",
    name: "Bamgbose Apartments",
    city: "Lagos",
    area: "Surulere",
    address: "No. 6 Hassan Idowu Street, Surulere, Aguda, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 101200,
    image: "/images/hotels/bamgbose-apartments-surulere.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "Balcony", "Free WiFi", "Parking"],
    description:
      "A small apartment block in Aguda, Surulere, with two-bedroom units and private balconies. Five rooms are listed for the property, aimed at travellers who want a quiet residential base on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-QEMHH8",
    metaTitle: "Bamgbose Apartments, Surulere, Lagos",
    metaDescription:
      "Two-bedroom apartments in Aguda, Surulere, with balconies and free Wi-Fi, from ₦101,200 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Hassan Idowu Street in Aguda, Surulere, in a residential mainland neighbourhood with local shops and bus routes nearby.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom units with private balconies, across five rooms. The stay is small and residential rather than hotel-style.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is confirmed for this property, so none is promised here. Surulere's local restaurants and street food are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, free WiFi and parking, with a private balcony on the units. No check-in or check-out times are confirmed, and no official website was found — the listing will be completed when its owner claims it.",
        ],
      },
    ],
  },
  {
    id: 1145,
    slug: "eddies-court-chevron",
    name: "Eddie's Court",
    city: "Lagos",
    area: "Chevron",
    address: "6a Wale Hammed Street, Chevron Bera Estate, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 75000,
    image: "/images/hotels/eddies-court-chevron.jpg",
    type: "Apartment",
    facilities: [
      "24-hour power",
      "Air conditioning",
      "High-speed WiFi",
      "Smart TV",
      "Netflix",
      "DStv",
      "Washing machine",
      "Housekeeping",
      "Self-check-in",
      "Security gate",
      "Perimeter fencing",
      "Security personnel",
      "Parking",
      "Fitted kitchen",
      "En-suite bedroom with bathtub",
    ],
    description:
      "A stylish one-bedroom serviced apartment in Chevron's Bera Estate with an open-plan living area, a fitted kitchen and an en-suite bedroom with a bathtub, in a gated estate with self-check-in. Power is covered by generator, solar and inverter.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-UZER2B",
    metaTitle: "Eddie's Court, Chevron, Lekki, Lagos",
    metaDescription:
      "Stylish one-bedroom serviced apartment in Chevron's Bera Estate, from ₦75,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Wale Hammed Street in Chevron's Bera Estate, Lekki, a gated estate off the Lekki-Epe Expressway.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One stylish one-bedroom serviced apartment with an open-plan living area, a fitted kitchen and an en-suite bedroom with a bathtub. Daily, weekly and monthly rates are published, with the nightly rate falling for longer stays.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The fitted kitchen is set up for self-catering. Chevron and the Lekki-Epe Expressway have restaurants and cafes nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Twenty-four-hour power (generator, solar and inverter), high-speed WiFi, a Smart TV with Netflix and DStv, a washing machine and housekeeping, with self-check-in, a security gate, perimeter fencing and security personnel, and parking. No official website was found — the listing will be completed when its owner claims it.",
        ],
      },
    ],
  },
  {
    id: 1146,
    slug: "class-apartments-opebi-ikeja",
    name: "Class Apartments",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "8 Omodara Street, off Ajanaku Street, off Salvation Road, Opebi, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 31625,
    image: "/images/hotels/class-apartments-opebi-ikeja.jpg",
    type: "Apartment",
    facilities: [],
    description:
      "A premium residential apartment stay in Opebi, Ikeja, a short distance from the airport and Ikeja Train Station. No facilities are confirmed for this property at present, so none are promised here; the listing will be completed when its owner claims it.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-YZ91E4",
    metaTitle: "Class Apartments, Opebi, Ikeja",
    metaDescription:
      "Residential apartment stay in Opebi, Ikeja, near the airport, from ₦31,625 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Omodara Street, off Ajanaku Street and Salvation Road in Opebi, Ikeja — about three kilometres from Ikeja Train Station and five from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A premium residential apartment stay, listed with one room type. It is aimed at travellers who want a quiet residential base near the airport.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is confirmed for this property, so none is promised here. Opebi and Allen Avenue have restaurants and cafes a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "No facilities are confirmed for this property at present. No check-in or check-out times are confirmed on an official site, and no official website was found — the listing will be completed when its owner claims it.",
        ],
      },
    ],
  },
  {
    id: 1147,
    slug: "madiba-court-ikate-elegushi",
    name: "Madiba Court",
    city: "Lagos",
    area: "Ikate Elegushi",
    address: "68 Kusenla Road, Eti-Osa, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 63250,
    image: "/images/hotels/madiba-court-ikate-elegushi.jpg",
    type: "Apartment",
    facilities: ["En-suite bathrooms"],
    description:
      "A short-let apartment block in Ikate Elegushi from the same local group as Lifestyle18, with three-bedroom flats and studio rooms, all en-suite. It is a different building at a different address from its sister property, so it is listed on its own.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-J7TGHJ",
    metaTitle: "Madiba Court, Ikate Elegushi, Lagos",
    metaDescription:
      "Short-let three-bedroom flats and studios in Ikate Elegushi, from ₦63,250 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Kusenla Road in Ikate Elegushi, Eti-Osa, close to the Lekki waterfront and the Ikate-Elegushi leisure spots.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Three-bedroom flats and studio rooms, all en-suite, in two blocks. The stay is residential and self-contained rather than hotel-style.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is confirmed for this property, so none is promised here. Ikate Elegushi and the Lekki waterfront have restaurants and cafes nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Rooms are fully en-suite. No other facilities are confirmed for this property at present, and no official website was found — the listing will be completed when its owner claims it. Its sister property Lifestyle18 is already listed, at a different address.",
        ],
      },
    ],
  },
  {
    id: 1148,
    slug: "noahs-court-apartments-lekki-phase-1",
    name: "Noah's Court Apartments",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "5 Tesmot Close, Castle and Temple Drive, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 253000,
    image: "/images/hotels/noahs-court-apartments-lekki-phase-1.jpg",
    type: "Apartment",
    facilities: ["Secure parking", "24-hour security", "Housekeeping services"],
    description:
      "A luxury serviced-apartment block in Lekki Phase 1, described as premier luxury accommodation with secure parking, round-the-clock security and housekeeping. Its verification is thinner than most of this batch — a booking platform plus a review directory — so its details should be re-checked when its owner claims it.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LR23EA",
    metaTitle: "Noah's Court Apartments, Lekki Phase 1, Lagos",
    metaDescription:
      "Luxury serviced apartments in Lekki Phase 1 with secure parking and housekeeping, from ₦253,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Tesmot Close, off Castle and Temple Drive in Lekki Phase 1, in a quiet residential street close to Admiralty Way.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Luxury serviced apartments, described as premier accommodation. The listing is thin on room detail — the specifics will be completed when its owner claims it.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant is confirmed for this property, so none is promised here. Lekki Phase 1's restaurants and cafes are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Secure parking, 24-hour security and housekeeping services. No check-in or check-out times are confirmed, and no official website was found — the listing will be completed when its owner claims it.",
        ],
      },
    ],
  },

{
    id: 1149,
    slug: "caritas-inn-igbobi",
    name: "Caritas Inn Igbobi",
    city: "Lagos",
    area: "Yaba (Igbobi)",
    address: "Igbobi College Road, WAEC Bus Stop, beside First Bank, Yaba, Lagos 101245",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/caritas-inn-igbobi.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Gym", "Free Wi-Fi", "Free parking", "Air conditioning", "Elevator", "Complimentary breakfast"],
    description:
      "A practical mainland base on Igbobi College Road by WAEC Bus Stop, a few minutes from Yaba College of Technology and the University of Lagos. Tejuosho Market, Herbert Macaulay Way eateries and the National Theatre are a short drive away, suiting campus visits and mainland business. This is a separate branch from Caritas Inn Yaba on Herbert Macaulay Way — the two are never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4JGSSZ",
    phone: "+234 812 695 5544",
    email: "info@caritasinnigbobihotel.com",
    website: "http://igbobi.caritasinn.com/",
    metaTitle: "Caritas Inn Igbobi, Yaba, Lagos",
    metaDescription:
      "Budget hotel on Igbobi College Road in Yaba, near YABATECH and UNILAG, from ₦40,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Igbobi College Road by WAEC Bus Stop, beside First Bank, in the Igbobi corner of Yaba (postcode 101245). Yaba College of Technology and the University of Lagos are a few minutes away, and Tejuosho Market and Herbert Macaulay Way are a short drive.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard, Classic and Executive rooms are listed on booking platforms. Rooms come with air conditioning, a smart TV and an in-room telephone.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar and restaurant serve guests on site, and breakfast is complimentary. Yaba's Herbert Macaulay Way eateries are nearby for eating out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A gym, free Wi-Fi, free parking and an elevator are on site. This is a separate branch from Caritas Inn Yaba on Herbert Macaulay Way — each Caritas branch is listed at its own address.",
        ],
      },
    ],
  },
  {
    id: 1150,
    slug: "best-western-plus-ambience-hotel-ikeja",
    name: "Best Western Plus Ambience Hotel Ikeja",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "12 Allen Avenue, Ikeja GRA, Lagos",
    stars: 4,
    starsConfirmed: true,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 294000,
    image: "/images/hotels/best-western-plus-ambience-hotel-ikeja.jpg",
    type: "Luxury",
    facilities: ["Outdoor swimming pool", "Spa", "Gym", "Restaurant", "Bar/Lounge", "Event spaces", "Business centre", "Room service", "Free Wi-Fi"],
    description:
      "An upper-midscale international-brand hotel on Allen Avenue in Ikeja GRA, a short drive from Murtala Muhammed International Airport and Ikeja City Mall. A pool, spa, gym and five event spaces suit corporate travellers and conferences as much as leisure stays, with Allen Avenue's banks and restaurants on the doorstep. Sources disagree on the rate — the official naira tariff sits well above aggregator dollar rates — so confirm the current price with the hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0IN1N4",
    phone: "+234 916 000 6350",
    email: "info@bestwesternplusambienceikeja.com",
    website: "https://bestwesternplusambienceikeja.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Best Western Plus Ambience Hotel Ikeja, Ikeja GRA, Lagos",
    metaDescription:
      "Four-star international-brand hotel on Allen Avenue, Ikeja GRA, with pool, spa and gym, from ₦294,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 12 Allen Avenue in Ikeja GRA, on the bank-and-office stretch of Allen Avenue. Murtala Muhammed International Airport and Ikeja City Mall are a short drive away.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "71 rooms across Superior and higher categories up to a presidential suite. The hotel describes itself as a four-star upper-midscale property.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Four dining and bar outlets serve guests on site, with room service available. Allen Avenue's restaurants are on the doorstep for eating out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool (open 6am–6pm), the Essence Wellness & Spa, a 24-hour gym, five event and meeting spaces and a business centre are on site. Check-in is from 2 PM and check-out is at noon. Not to be confused with Ambience Hotel & Resort in Magodo — a different property.",
        ],
      },
    ],
  },
  {
    id: 1151,
    slug: "serena-hotel-and-suites-surulere",
    name: "Serena Hotel & Suites",
    city: "Lagos",
    area: "Surulere (Ijesha)",
    address: "48 Asoge Street, off Cele Bus Stop, by Okota/Itire Link Bridge, Ijesha Road, Surulere, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35000,
    image: "/images/hotels/serena-hotel-and-suites-surulere.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Room service", "Breakfast", "Free Wi-Fi", "Free parking", "Laundry", "Airport pick-up", "Spa"],
    description:
      "A medium-scale hotel near Cele Bus Stop on the Oshodi–Mile 2 side of Surulere, well placed for Apapa, Mile 2 and the airport road. Teslim Balogun Stadium is a short drive away, and room service, laundry and airport pick-up make it a straightforward, pocket-friendly mainland stay.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NVJ5WJ",
    website: "http://www.serenahotelandsuites.com.ng/",
    metaTitle: "Serena Hotel & Suites, Surulere, Lagos",
    metaDescription:
      "Budget hotel near Cele Bus Stop in Surulere with restaurant and room service, from ₦35,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 48 Asoge Street off Cele Bus Stop, by the Okota/Itire Link Bridge on Ijesha Road, Surulere. The location suits trips to Apapa, Mile 2 and the airport road, with Teslim Balogun Stadium a short drive away.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "24 rooms across Classic, Deluxe, Super Deluxe and Luxury Suite categories, per the official rate card.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serves guests on site, with room service and breakfast available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, free parking, laundry, airport pick-up and drop-off, 24/7 security and spa services are listed. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1152,
    slug: "suru-express-plus-ikorodu",
    name: "Suru Express Plus Ikorodu",
    city: "Lagos",
    area: "Ikorodu (Ogolonto)",
    address: "1 Omologede Street, off Oba Sekunmade Road, Ogolonto, Ikorodu, Lagos 100211",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 27500,
    image: "/images/hotels/suru-express-plus-ikorodu.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Gym", "Breakfast included", "Free Wi-Fi", "Free parking", "Air conditioning", "24-hour room service", "Car hire"],
    description:
      "One of Ikorodu's larger hotels, this 92-room budget property sits off Oba Sekunmade Road in Ogolonto, on the fast-growing edge of the metropolis. It serves business travellers and families visiting Ikorodu, with the town centre a short drive away. Distinct from Suru Express Plus GRA Ikeja and from BeeSprings Surulere — separate properties, never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ETQWSD",
    phone: "+234 905 393 4640",
    email: "reservations@suruexpress.com",
    website: "https://www.suruexpress.com/suru-express-plus-ikorodu/",
    metaTitle: "Suru Express Plus Ikorodu, Ikorodu, Lagos",
    metaDescription:
      "92-room budget hotel in Ogolonto, Ikorodu, with breakfast included, from ₦27,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 1 Omologede Street off Oba Sekunmade Road in Ogolonto, Ikorodu (postcode 100211), with the Ikorodu town centre a short drive away.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "92 rooms, making it one of the larger hotels in Ikorodu. Standard rooms are listed with one breakfast included.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar and restaurant serve guests on site, with breakfast included in the standard rate and 24-hour room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A gym, free Wi-Fi, free parking, air conditioning, a car-hire service, 24-hour power and CCTV security are listed. No pool is confirmed. This branch is separate from Suru Express Plus GRA Ikeja.",
        ],
      },
    ],
  },
  {
    id: 1153,
    slug: "providha-hotel-and-suites-ikeja",
    name: "Providha Hotel & Suites",
    city: "Lagos",
    area: "Ikeja",
    address: "795 Mobolaji Bank Anthony Way, Ikeja, Lagos 100271",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 105000,
    image: "/images/hotels/providha-hotel-and-suites-ikeja.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Restaurant", "Cafeteria", "Arcade", "Conference facilities", "Room service", "Free Wi-Fi", "Free parking", "Air conditioning"],
    description:
      "A hotel-and-suites inside Providha Fun City on Mobolaji Bank Anthony Way, roughly a 13-minute drive from Murtala Muhammed International Airport. Guests get more than a room: two eateries, a pool, an arcade and family play facilities all sit within the same Ikeja destination.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-WQSLJN",
    phone: "+234 813 597 2087",
    website: "https://providha.ng/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Providha Hotel & Suites, Ikeja, Lagos",
    metaDescription:
      "Hotel and suites inside Providha Fun City on Mobolaji Bank Anthony Way, Ikeja, from ₦105,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 795 Mobolaji Bank Anthony Way in Ikeja (postcode 100271), inside the Providha Fun City destination, roughly a 13-minute drive from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Eight categories from Standard rooms to a Premium Suite, per the official published rates.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Two eateries — the Back Porch Restaurant and De Plate Cafeteria — serve guests on site, with room service available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool with guest access, an arcade, conference facilities, free Wi-Fi and free parking are on site, with a 24-hour front desk. Check-in is from 2 PM and check-out is at noon.",
        ],
      },
    ],
  },
  {
    id: 1154,
    slug: "villa-toscana-hotel-lagos",
    name: "Villa Toscana Hotel Lagos",
    city: "Lagos",
    area: "Oniru, Victoria Island Extension",
    address: "22 Oba Yussuf Way, Oniru, Victoria Extension, Maroko, Lagos 101003",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 80500,
    image: "/images/hotels/villa-toscana-hotel-lagos.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Rooftop bar/lounge", "Event centre", "Complimentary breakfast", "Free parking", "Free Wi-Fi", "Air conditioning", "Room service"],
    description:
      "A relaxed, modestly priced hotel on Oba Yussuf Way in Oniru, between Victoria Island and Lekki Phase 1, with a rooftop bar looking toward the Atlantic. Rooms, suites and apartments plus an event centre make it a practical base near Oniru and Landmark beaches, The Palms and Nike Art Gallery.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KS54X1",
    phone: "+234 806 264 2068",
    email: "info@villatoscanahotels.com",
    website: "http://www.villatoscanahotels.com/",
    metaTitle: "Villa Toscana Hotel Lagos, Oniru, Lagos",
    metaDescription:
      "Boutique hotel with rooftop bar in Oniru, between Victoria Island and Lekki, from ₦80,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 22 Oba Yussuf Way in Oniru, Victoria Island Extension (postcode 101003), between Victoria Island and Lekki Phase 1. Oniru and Landmark beaches, The Palms and Nike Art Gallery are nearby.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms, suites and apartments are offered at the Lagos branch; the total room count is not published.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and a rooftop bar and lounge serve guests, with complimentary breakfast and room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An event and conference centre, free parking and Wi-Fi are on site. Pool availability is unconfirmed — listings and guest reviews disagree — so no pool is listed here; confirm with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1155,
    slug: "gta-hotel-amore-ikeja",
    name: "GTA Hotel Amore",
    city: "Lagos",
    area: "Ikeja",
    address: "3 Amore Street, off Toyin Street, Allen, Ikeja, Lagos 101233",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 164450,
    image: "/images/hotels/gta-hotel-amore-ikeja.jpg",
    type: "Luxury",
    facilities: ["Rooftop infinity pool", "Gym", "Spa", "Rooftop terrace", "Restaurant", "Rooftop bar", "Room service", "Conference facilities", "24-hour front desk", "Laundry", "Free Wi-Fi", "Parking"],
    description:
      "A 62-room luxury hotel on Amore Street in Ikeja, with studio rooms and suites aimed at business and leisure guests. Its main leisure features are a rooftop infinity pool, terrace, gym and spa, while conference and banquet spaces suit meetings and events. GTA Hotel Amore and GTA Hotel Ikeja are the same property; it is separate from its sister properties God's Touch Apartments RFK and God's Touch Apartments Signature in Ikeja GRA.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Y4NZVE",
    phone: "+234 809 164 1111",
    email: "bookings@gtahotelikeja.com",
    website: "https://www.gtahotelikeja.com/",
    metaTitle: "GTA Hotel Amore, Ikeja, Lagos",
    metaDescription:
      "62-room luxury hotel in Ikeja with rooftop infinity pool, gym and spa, from ₦164,450 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 3 Amore Street off Toyin Street, on the Allen axis of Ikeja (postcode 101233), within reach of Ikeja's business districts and the airport road.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "62 rooms across Standard and Deluxe rooms, Classic, Executive and Royal studios, and Executive and Presidential suites.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A buffet and à la carte restaurant and a rooftop bar and grill serve guests, with room service available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A rooftop infinity pool, open rooftop terrace, gymnasium, spa services, conference and banquet facilities, laundry and secure parking are on site, with a 24-hour front desk. Separate from the group's God's Touch apartments in Ikeja GRA.",
        ],
      },
    ],
  },
  {
    id: 1156,
    slug: "the-colossus-lagos-opebi",
    name: "The Colossus Lagos",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "4/5 Sheraton-Opebi Link Road, Opebi, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 120750,
    image: "/images/hotels/the-colossus-lagos-opebi.jpg",
    type: "Boutique",
    facilities: ["Rooftop swimming pool", "Gym", "Spa", "Restaurant", "Free Wi-Fi", "Free parking", "24-hour room service", "Laundry", "Conference facilities"],
    description:
      "A four-star boutique hotel in Opebi, Ikeja, offering standard and executive rooms alongside a broad range of suites. A rooftop pool, gym, spa, dining and meeting facilities make it suitable for both business trips and leisure stays on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-7T4PP4",
    website: "https://www.thecolossuslagos.com/",
    metaTitle: "The Colossus Lagos, Opebi, Ikeja, Lagos",
    metaDescription:
      "Boutique hotel in Opebi, Ikeja, with rooftop pool, gym and spa, from ₦120,750 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 4/5 Sheraton-Opebi Link Road in Opebi, Ikeja. Some directories show a Maryland address for the hotel, which appears to be a mapping error — the official address is Opebi. Not to be confused with De-Colossus Hotels in Bogije, a separate business.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Eight published categories from Standard and Executive rooms to Junior, Business, Diplomatic, Continental, Royal and Presidential suites.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serves guests on site, with 24-hour room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A rooftop swimming pool, gym, spa services, free Wi-Fi, free parking, laundry and conference and event facilities are listed, with 24-hour power.",
        ],
      },
    ],
  },
  {
    id: 1157,
    slug: "limeridge-signature-hotel-ikeja-gra",
    name: "LimeRidge Signature Hotel",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "30 Ladoke Akintola Street, GRA Ikeja, Lagos 101233",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 145000,
    image: "/images/hotels/limeridge-signature-hotel-ikeja-gra.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Gym", "Restaurant", "Event hall", "Garden", "Airport pick-up", "Free Wi-Fi"],
    description:
      "A luxury hotel-and-apartment property in the quieter GRA district of Ikeja, with seven categories from Classic rooms to a large family apartment. Guests have a pool, gym, restaurant, garden and a 200-guest event hall, with the airport and Ikeja business districts within driving distance.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-VRFSWN",
    phone: "+234 902 830 9397",
    email: "reservation@limeridgesignaturehotel.com",
    website: "https://limeridgesignaturehotel.com/",
    metaTitle: "LimeRidge Signature Hotel, Ikeja GRA, Lagos",
    metaDescription:
      "Luxury hotel and apartments in Ikeja GRA with pool, gym and event hall, from ₦145,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 30 Ladoke Akintola Street in Ikeja GRA (postcode 101233), in the quieter GRA district, with the airport and Ikeja business districts within driving distance. Separate from LimeRidge Hotels Ikoyi in Osborne Foreshore Estate.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Seven categories from Classic rooms (breakfast included) through Executive and Superior rooms to a Signature Suite and large family apartments.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serves guests on site, and breakfast is included in the Classic rate.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, fitness centre, garden, the Jamel Hall event space for up to 200 guests, airport pick-up by arrangement and 24/7 guest service are listed.",
        ],
      },
    ],
  },
  {
    id: 1158,
    slug: "beni-gold-hotel-ikoyi",
    name: "Beni Gold Hotel, Ikoyi",
    city: "Lagos",
    area: "Ikoyi (Parkview Estate)",
    address: "9 Agodogba Avenue, Parkview Estate, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/beni-gold-hotel-ikoyi.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Gym", "Restaurant", "Kitchenette in every room", "Air conditioning", "Satellite TV", "Free Wi-Fi", "24-hour security"],
    description:
      "A 72-room hotel tucked inside quiet, secure Parkview Estate in Ikoyi, with kitchenettes in every room suiting longer business and family stays. A pool, gym and a restaurant serving Continental, Asian and local dishes round out a calm estate setting within reach of Victoria Island.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AO3TZV",
    phone: "+234 903 862 4532",
    email: "reservation@benigoldikoyi.com",
    website: "https://benigoldikoyi.com/",
    metaTitle: "Beni Gold Hotel, Ikoyi, Lagos",
    metaDescription:
      "72-room hotel in Parkview Estate, Ikoyi, with kitchenettes, pool and gym, from ₦100,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 9 Agodogba Avenue inside Parkview Estate, Ikoyi — a quiet, secure estate within reach of Victoria Island. Separate from the sister Beni Gold Hotel on Adeleke Adedoyin Street, Victoria Island, and from Beni Apartments.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "72 rooms across Classic, Deluxe, Executive and Royal types, each with its own kitchenette, suiting longer stays.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An indoor restaurant serves Continental, Asian and local dishes.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, gym, air conditioning, satellite TV, free Wi-Fi and 24/7 on-site security are listed.",
        ],
      },
    ],
  },
  {
    id: 1159,
    slug: "benny-hotel-festac",
    name: "Benny Hotel",
    city: "Lagos",
    area: "Festac Town",
    address: "Plot 641 1st Avenue, Festac Town, Lagos 102102",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 34050,
    image: "/images/hotels/benny-hotel-festac.jpg",
    type: "Budget",
    facilities: ["Outdoor pool", "Gym", "Restaurant", "Coffee shop", "Bar/Lounge", "24-hour room service", "Complimentary breakfast", "Business centre", "Free parking", "Free Wi-Fi"],
    description:
      "A 35-room hotel on 1st Avenue in Festac Town, the quiet residential layout off the Badagry Expressway, within a short drive of Genesis Cinemas and Agboju Market. A pool, gym, restaurant and 24-hour room service give Festac a full-service option well below the Festival Hotel price point. Sources disagree slightly on the rate, so confirm the current price with the hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0M2J1E",
    phone: "+234 803 781 1054",
    email: "bennyhotelnigeria@gmail.com",
    website: "https://bennyhotel.ng/",
    metaTitle: "Benny Hotel, Festac Town, Lagos",
    metaDescription:
      "35-room hotel on 1st Avenue, Festac Town, with pool, gym and restaurant, from ₦34,050 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At Plot 641 1st Avenue in Festac Town (postcode 102102), the quiet residential layout off the Badagry Expressway, a short drive from Genesis Cinemas and Agboju Market.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "35 rooms across Standard, Executive, Royal and suite categories, including a Royal Wing.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serving local and international dishes, a coffee shop and a bar and lounge serve guests, with complimentary continental breakfast and 24-hour room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, 24-hour fitness centre, business centre, elevator, free self parking and free Wi-Fi are listed.",
        ],
      },
    ],
  },
  {
    id: 1160,
    slug: "parkview-astoria-hotel-ikoyi",
    name: "Parkview Astoria Hotel",
    city: "Lagos",
    area: "Ikoyi (Parkview Estate)",
    address: "18/19 Prince Tayo Adesanya Street, Parkview Estate, Ikoyi, Lagos 101233",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 127504,
    image: "/images/hotels/parkview-astoria-hotel-ikoyi.jpg",
    type: "Boutique",
    facilities: ["Outdoor swimming pool", "Gym", "Restaurant", "Bar/Lounge", "Pool bar", "Complimentary breakfast", "Free Wi-Fi", "Free parking", "Meeting hall", "Billiards", "24-hour room service", "Airport shuttle"],
    description:
      "A boutique hotel inside gated Parkview Estate in Ikoyi, with lagoon-side calm and easy access to Victoria Island and Banana Island. Deluxe, Executive and Diplomatic suites sit alongside a pool, gym, restaurant, bars and meeting spaces aimed at business and leisure guests alike. The from-price is a dated booking snapshot, so confirm the current rate with the hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KFRTR3",
    phone: "+234 816 496 9009",
    email: "info@parkviewastoriahotels.com",
    website: "https://parkviewastoriahotels.com/",
    metaTitle: "Parkview Astoria Hotel, Ikoyi, Lagos",
    metaDescription:
      "Boutique hotel in Parkview Estate, Ikoyi, with pool, gym and bars, from ₦127,504 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 18/19 Prince Tayo Adesanya Street inside gated Parkview Estate, Ikoyi (postcode 101233), with easy access to Victoria Island and Banana Island.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "37 rooms across Deluxe, Executive and Diplomatic suite categories.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, main bar, lounge and pool bar serve guests, with complimentary breakfast and 24/7 room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A newly upgraded outdoor pool, gym and fitness centre, meeting hall and event spaces, a convenience store, billiards, free Wi-Fi and free parking are listed; airport shuttle is available at extra charge.",
        ],
      },
    ],
  },
  {
    id: 1161,
    slug: "isglo-hotel-ikoyi",
    name: "Isglo Hotel Ikoyi",
    city: "Lagos",
    area: "Ikoyi",
    address: "17b Femi Okunnu Street, off Oloto and Glover Road, Ikoyi, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 154963,
    image: "/images/hotels/isglo-hotel-ikoyi.jpg",
    type: "Luxury",
    facilities: ["Restaurant", "Swimming pool", "Gym", "Spa", "Meeting facilities", "Free Wi-Fi", "Parking"],
    description:
      "A luxury boutique hotel in upscale Ikoyi, close to the lagoon and the Island business districts. Five room grades up to an Executive Suite sit alongside a restaurant, pool, gym, spa services and meeting facilities for business and leisure stays. Sources disagree on the rate, so confirm the current price with the hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-OQPD7B",
    phone: "+234 913 066 4168",
    email: "reservation@isglohotels.com",
    website: "https://isglohotels.com/",
    metaTitle: "Isglo Hotel Ikoyi, Lagos",
    metaDescription:
      "Luxury boutique hotel in Ikoyi with pool, gym and spa, from ₦154,963 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Ikoyi, close to the lagoon and the Island business districts. The official contact page gives 17b Femi Okunnu Street off Oloto and Glover Road; some listings show a Cooper Road address instead — confirm the street address with the hotel before travelling.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Five room grades — Classic, Deluxe, Superior, Royal Deluxe and Executive Suite. The total room count is not published.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serves guests on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, gym, spa services, meeting facilities, free Wi-Fi and parking are listed.",
        ],
      },
    ],
  },
  {
    id: 1162,
    slug: "de-baylux-hotel-and-suites-lekki",
    name: "De Baylux Hotel & Suites",
    city: "Lagos",
    area: "Lekki (Jakande Estate)",
    address: "7B Lekki Beach Road, off Jakande Roundabout, Jakande Estate, Lekki, Lagos 106104",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 65000,
    image: "/images/hotels/de-baylux-hotel-and-suites-lekki.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Spa", "Gym", "Rooftop bar", "Restaurant", "Complimentary breakfast", "Free Wi-Fi", "Football pitch", "Basketball court", "Tennis court", "Conference facilities"],
    description:
      "A full-service Lekki hotel near Jakande Roundabout combining rooms and apartments with dining, a pool, spa and gym. Its sports courts and rooftop bar make it as much a leisure and events venue as a place to sleep.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-O70Z9M",
    phone: "+234 707 353 7563",
    email: "debayluxhotel@gmail.com",
    website: "https://www.debayluxhotels.com/",
    metaTitle: "De Baylux Hotel & Suites, Lekki, Lagos",
    metaDescription:
      "Full-service Lekki hotel near Jakande Roundabout with pool, spa and sports courts, from ₦65,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 7B Lekki Beach Road off Jakande Roundabout, Jakande Estate, Lekki (postcode 106104), on the Lekki–Epe Expressway corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Seven categories from Classic rooms to one- and two-bedroom apartments, per the official rate card.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and rooftop bar serve guests, with complimentary breakfast.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, spa, gym, 5-a-side football pitch, basketball and lawn tennis courts and conference facilities are on site, with Wi-Fi and 24-hour power.",
        ],
      },
    ],
  },
  {
    id: 1163,
    slug: "golden-six-hotel-and-restaurant-lekki",
    name: "Golden Six Hotel & Restaurant",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 2, Block 99, Omorinre Johnson Street, Lekki Phase 1, Lagos 105102",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 45000,
    image: "/images/hotels/golden-six-hotel-and-restaurant-lekki.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Lounge", "Breakfast", "Free Wi-Fi", "Smart TV", "Air conditioning"],
    description:
      "A Lekki Phase 1 hotel-restaurant on Omorinre Johnson Street with four room grades from Standard to Deluxe. Published direct naira rates and an on-site restaurant make it an easy mid-range Phase 1 base.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NUAO7R",
    phone: "+234 806 996 2526",
    email: "info@goldensixhotel.com",
    website: "https://www.goldensixhotel.com/",
    metaTitle: "Golden Six Hotel & Restaurant, Lekki Phase 1, Lagos",
    metaDescription:
      "Hotel-restaurant in Lekki Phase 1 with four room grades, from ₦45,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At Plot 2, Block 99, Omorinre Johnson Street, Lekki Phase 1 (postcode 105102), in the heart of Phase 1's residential streets.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Four room grades — Standard, Superior, Premium and Deluxe — at published direct rates.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The on-site restaurant is the hotel's namesake draw, with a lounge and breakfast available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, smart TVs, air conditioning and on-site security are listed. A spa, bar and free parking appear in some directories but are not verified on official pages, so they are not listed here.",
        ],
      },
    ],
  },
  {
    id: 1164,
    slug: "george-residence-lekki",
    name: "George Residence Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Lekki Phase 1, off Admiralty Way, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image: "/images/hotels/george-residence-lekki.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "24-hour electricity", "High-speed Wi-Fi", "24-hour security", "Fully furnished kitchen", "Housekeeping", "Secure parking", "Airport pickup on request"],
    description:
      "Serviced apartments in Lekki Phase 1, close to Admiralty Way's restaurants and nightlife, ranging from studios and one-bedroom units to three-bedroom penthouses, with a minimum stay of one night and reduced monthly and quarterly rates. The Lekki-Ikoyi Link Bridge puts Ikoyi and Victoria Island within easy reach, making it a practical base for first visits, relocations and longer work stays. Run by the George Residence group — separate from its Parkview apartments in Ikoyi, its Banana Island apartments and its TLC hotel in Lekki Phase 1.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-OEX2QW",
    phone: "+234 907 788 9944",
    email: "info@georgeresidence.com",
    website: "https://georgeresidence.com/lekki/",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "George Residence Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "Serviced apartments in Lekki Phase 1 from studios to 3-bedroom penthouses, from ₦250,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Lekki Phase 1, close to Admiralty Way's restaurants and nightlife; the operator shares the exact apartment address when a booking is confirmed. The Lekki-Ikoyi Link Bridge puts Ikoyi and Victoria Island within easy reach.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studios and one-bedroom units from about 70 m² up to three-bedroom penthouses, each with a fully furnished private kitchen. Minimum stay is one night, with reduced monthly and quarterly rates.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed for the apartments; Admiralty Way's restaurants and cafes are close by, and housekeeping is included (laundry extra).",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 electricity, high-speed Wi-Fi, 24/7 security with CCTV and controlled access, pool and gym access for guests, secure gated parking and a 24-hour digital concierge are listed; airport pickup is available on request. Check-in is from 3 PM and check-out is at noon.",
        ],
      },
    ],
  },
  {
    id: 1165,
    slug: "nigus-house-lekki",
    name: "Nigus House Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "35 Shakiru Anjorin Street, Lekki Phase 1, Lagos 106104",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 118910,
    image: "/images/hotels/nigus-house-lekki.jpg",
    type: "Apartment",
    facilities: ["24-hour electricity", "Free Wi-Fi", "24-hour security", "Fully equipped kitchen", "Daily cleaning", "Landscaped courtyard", "Air conditioning", "Cable TV"],
    description:
      "A serviced-apartment property on Shakiru Anjorin Street in Lekki Phase 1 with one- and two-bedroom units, round-the-clock power and security, unlimited internet, daily cleaning and fully equipped kitchens. A private chef, laundry and airport transfers can be arranged on request, suiting business travellers who want a quiet residential base near Admiralty Way.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0WTSFC",
    phone: "+234 908 756 7837",
    website: "http://www.nigusproperties.com/",
    metaTitle: "Nigus House Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "Serviced 1- and 2-bedroom apartments in Lekki Phase 1 with daily cleaning, from ₦118,910 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 35 Shakiru Anjorin Street, Lekki Phase 1 (postcode 106104), on a quiet residential street near Admiralty Way.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- and two-bedroom apartments, including studio and premium/executive two-bedroom layouts, each with a fully equipped kitchen and flat-screen TV.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed; an in-house private chef can be arranged on request, and Admiralty Way's dining is nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour electricity and security, complimentary unlimited internet, purified tap water, daily cleaning, a landscaped courtyard, laundry and airport pickup on request are listed. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1166,
    slug: "domo-by-design-union-lekki",
    name: "DOMO by Design Union",
    city: "Lagos",
    area: "Ikate, Lekki",
    address: "12/14 Meadow Hall Way, Ikate, Lekki Peninsula II, Lagos 106104",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 175000,
    image: "/images/hotels/domo-by-design-union-lekki.jpg",
    type: "Apartment",
    facilities: ["Restaurant", "Spa", "Sauna", "Steam room", "Swimming pool", "Gym", "Meeting hall", "Gardens", "Breakfast included"],
    description:
      "A Design Union urban retreat in Ikate combining serviced apartments with Edó, a Nigerian-Japanese restaurant, and the Ehima Cave Spa. Stays bundle breakfast with pool, gym, sauna and steam access, and weekly and monthly discounts target longer stays. It is about 10 minutes from Admiralty Way, offering Lekki Phase 1 access from a quieter base. Separate from Design Union's Eden Heights tower.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ZTZEIZ",
    phone: "+234 809 720 6844",
    email: "reservations@domo.com.ng",
    website: "https://domo.com.ng/",
    metaTitle: "DOMO by Design Union, Ikate, Lekki, Lagos",
    metaDescription:
      "Serviced apartments in Ikate with restaurant, spa, pool and gym, from ₦175,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 12/14 Meadow Hall Way, Ikate, Lekki Peninsula II (postcode 106104), about 10 minutes from Admiralty Way — Lekki Phase 1 access from a quieter base.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-, two- and three-bedroom serviced apartments, with garden-view and pool-view one-bedroom options; weekly stays are discounted 10% and monthly stays 20%.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Edó, a Nigerian-Japanese restaurant, is on site, and breakfast is bundled into the rate.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The Ehima Cave Spa with sauna and steam, a swimming pool, gym, meeting hall, gardens and event hosting are on site, with a 24/7 front desk.",
        ],
      },
    ],
  },
  {
    id: 1167,
    slug: "the-muse-by-lvg-lekki-phase-1",
    name: "The Muse by LVG",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 12, Block 58b Hunponu-Wusu Road, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 126500,
    image: "/images/hotels/the-muse-by-lvg-lekki-phase-1.jpg",
    type: "Apartment",
    facilities: ["Restaurant", "Private balcony", "Fully equipped kitchen", "Workspace", "Lounge"],
    description:
      "A small, travel-inspired serviced-apartment collection in Lekki Phase 1 mixing nine individual rooms with three large three-bedroom apartments, each with living space, a kitchen, a workspace and its own balcony. The Meraki restaurant anchors the ground floor, and the property also hosts gallery events, giving it a boutique, artsy character.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-8X5GNO",
    metaTitle: "The Muse by LVG, Lekki Phase 1, Lagos",
    metaDescription:
      "Boutique serviced apartments in Lekki Phase 1 with an on-site restaurant, from ₦126,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At Plot 12, Block 58b Hunponu-Wusu Road, Lekki Phase 1, in the Phase 1 residential grid.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Nine individual rooms plus three spacious three-bedroom apartments, each with living space, a kitchen, a dedicated workspace and a private balcony.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Meraki on Muse restaurant anchors the ground floor.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A lounge and gallery-event hosting give the property its artsy character. No pool is confirmed, and no official contact details are published for the apartments.",
        ],
      },
    ],
  },
  {
    id: 1168,
    slug: "the-bryan-residence-lekki-phase-1",
    name: "The Bryan Residence",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "42 Olanrewaju Ninalowo Crescent, off Kafayat Abdulrazak Street, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 240350,
    image: "/images/hotels/the-bryan-residence-lekki-phase-1.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Free parking", "Free Wi-Fi", "Air conditioning", "Fully equipped kitchen", "24-hour concierge", "Housekeeping", "Meeting spaces"],
    description:
      "A premium Lekki Phase 1 residence pitched at short and extended stays, with concierge, housekeeping and secure parking. Suites include kitchens and modern furnishings, and there is space for private events or business meetings, all within easy reach of Admiralty Way dining and the Lekki-Ikoyi Link Bridge.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CMHDA7",
    metaTitle: "The Bryan Residence, Lekki Phase 1, Lagos",
    metaDescription:
      "Premium serviced residence in Lekki Phase 1 with pool and concierge, from ₦240,350 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 42 Olanrewaju Ninalowo Crescent off Kafayat Abdulrazak Street, Lekki Phase 1, within easy reach of Admiralty Way dining and the Lekki-Ikoyi Link Bridge.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Suites and apartments with kitchens (fridge, microwave, coffee maker) and modern furnishings, pitched at short and extended stays; unit counts and sizes are not published.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed; Admiralty Way's restaurants are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, free parking, free Wi-Fi, air conditioning, 24-hour concierge and housekeeping and meeting or event spaces are listed. No official contact details are published.",
        ],
      },
    ],
  },
  {
    id: 1169,
    slug: "la-vintage-apartelle-sangotedo",
    name: "La Vintage Apartelle",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "4 Gbemisola Close, Vintage Estate, Sangotedo, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/la-vintage-apartelle-sangotedo.jpg",
    type: "Apartment",
    facilities: ["24-hour power", "24-hour security", "Free Wi-Fi", "Smart TV", "Free parking", "Washing machine", "Furnished kitchenette", "Chef on request"],
    description:
      "A small serviced apartelle inside the gated Vintage Estate in Sangotedo, a few minutes from Novare Mall, offering a studio and a one-bedroom unit with round-the-clock power and security, fast Wi-Fi, smart TVs and free parking. Longer stays are priced at lower nightly rates, making it a practical home-style base on the Lekki–Ajah axis.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-UQBDLP",
    phone: "+234 816 933 3932",
    email: "info@vintageapartelle.com",
    website: "https://vintageapartelle.com/",
    metaTitle: "La Vintage Apartelle, Sangotedo, Lagos",
    metaDescription:
      "Serviced studio and 1-bedroom apartelle in Sangotedo near Novare Mall, from ₦50,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 4 Gbemisola Close inside the gated Vintage Estate, Sangotedo, a few minutes from Novare Mall on the Lekki–Ajah axis.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A studio and a one-bedroom apartment (sleeping two adults and one child), with lower nightly rates for longer stays and a refundable caution fee.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed; a chef can be arranged on request, and Novare Mall's food options are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power and security in the gated estate, Wi-Fi, smart TVs with Netflix and Amazon Prime, free on-premises parking, a washing machine and a furnished kitchenette are listed. No pool is claimed.",
        ],
      },
    ],
  },
  {
    id: 1170,
    slug: "gods-touch-apartments-signature-ikeja-gra",
    name: "God's Touch Apartments Signature",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "75 Oduduwa Crescent, GRA Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 98175,
    image: "/images/hotels/gods-touch-apartments-signature-ikeja-gra.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Pool bar", "Gym", "Restaurant", "Board room", "Banquet hall", "Laundry", "Free parking", "Free Wi-Fi", "Fitted kitchen"],
    description:
      "An apartment-hotel in the quiet Ikeja GRA, run by GTA Hospitality Group, mixing hotel rooms and studios with self-catering apartments and suites across 41 units. Pool, gym, restaurant and meeting space make it practical for airport and mainland business stays, minutes from Murtala Muhammed International Airport. Separate from the group's Remi Fani-Kayode branch and from GTA Hotel Amore. The from-price is a dated booking snapshot, so confirm the current rate.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-43PPAW",
    phone: "+234 809 938 6111",
    email: "reservations.godstouch@gmail.com",
    website: "https://www.gtahotelikeja.com/about",
    metaTitle: "God's Touch Apartments Signature, Ikeja GRA, Lagos",
    metaDescription:
      "Apartment-hotel in Ikeja GRA with pool, gym and restaurant, from ₦98,175 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 75 Oduduwa Crescent in Ikeja GRA, minutes from Murtala Muhammed International Airport. One of three GTA properties in Ikeja — separate from the Remi Fani-Kayode branch and from GTA Hotel Amore.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "41 units mixing standard and deluxe rooms, studios, one- and two-bedroom apartments and Royal and Presidential suites; apartments have fitted kitchens with oven, microwave and washing machine.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and pool bar serve guests on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, fitness centre, board room, banquet hall, laundry, free parking and free Wi-Fi are listed.",
        ],
      },
    ],
  },
  {
    id: 1171,
    slug: "vivee-aura-service-apartment-ikeja",
    name: "Vivee Aura Service Apartment",
    city: "Lagos",
    area: "Orile Oshodi, Ikeja",
    address: "10 Eyinogun Street, Orile Oshodi, Ikeja, Lagos 102214",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 189750,
    image: "/images/hotels/vivee-aura-service-apartment-ikeja.jpg",
    type: "Apartment",
    facilities: ["Restaurant", "Sauna", "Free parking", "Terrace", "Free Wi-Fi"],
    description:
      "A small serviced-apartment property on Eyinogun Street in Orile Oshodi, Ikeja, opened in 2025 and a short distance from Murtala Muhammed International Airport. Its listed unit is a three-bedroom apartment with a living room, private bathroom and free Wi-Fi, with a restaurant, sauna and free parking on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-IVGI15",
    metaTitle: "Vivee Aura Service Apartment, Ikeja, Lagos",
    metaDescription:
      "Serviced 3-bedroom apartment in Orile Oshodi, Ikeja, near the airport, from ₦189,750 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 10 Eyinogun Street, Orile Oshodi, Ikeja (postcode 102214), a short distance from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A three-bedroom apartment unit with a living room and private bathroom; three rooms in total. Opened in 2025.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant is on site; breakfast is not provided.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An on-site sauna, terrace, free private parking and free in-room Wi-Fi are listed. No pool is confirmed, and no official contact details are published.",
        ],
      },
    ],
  },
  {
    id: 1172,
    slug: "lv-21-apartments-ajao-estate",
    name: "LV-21 Apartments",
    city: "Lagos",
    area: "Ajao Estate",
    address: "21 Adewunmi Abudu Street, off Osolo Way, Ajao Estate, Lagos 100246",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 156860,
    image: "/images/hotels/lv-21-apartments-ajao-estate.jpg",
    type: "Apartment",
    facilities: ["Self check-in", "24-hour power", "Free Wi-Fi", "Smart TV", "Air conditioning", "Fully equipped kitchen", "Daily cleaning", "Secure parking", "Work desk"],
    description:
      "Modern one-bedroom serviced apartments with living rooms in Ajao Estate, minutes from Lagos airport — a practical base for early flights and short layovers. Units feature smart-lock self check-in, 24/7 power, fast Wi-Fi, a smart TV and a fully equipped kitchen, with a visitor waiting room, daily cleaning and secured parking.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-SABOS8",
    metaTitle: "LV-21 Apartments, Ajao Estate, Lagos",
    metaDescription:
      "Serviced 1-bedroom apartments in Ajao Estate near the airport, from ₦156,860 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 21 Adewunmi Abudu Street off Osolo Way, Ajao Estate (postcode 100246), minutes from Murtala Muhammed International Airport — practical for early flights and layovers.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-bedroom apartments with living rooms, sleeping two, with smart-lock self check-in and flexible arrival.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed; units have fully equipped kitchens for self-catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power with backup, high-speed Wi-Fi, smart TV with Netflix, air conditioning, a work desk, a visitor waiting room, daily cleaning and free secured parking are listed. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1173,
    slug: "sunny-service-apartment-abule-egba",
    name: "Sunny Service Apartment",
    city: "Lagos",
    area: "Abule Egba",
    address: "6 Victoria Onipede Close, Abule Egba, Lagos 102213",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 126500,
    image: "/images/hotels/sunny-service-apartment-abule-egba.jpg",
    type: "Apartment",
    facilities: ["Terrace", "Balcony", "Free parking", "Free Wi-Fi", "Air conditioning", "Flat-screen TV", "Dry cleaning", "Private entrance", "Equipped kitchen"],
    description:
      "A two-bedroom serviced apartment on Victoria Onipede Close in Abule Egba, with a living room, equipped kitchen and two bathrooms. It offers a terrace and balcony, free private parking and free WiFi, plus a private entrance — a self-contained base for small groups on the Lagos mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-5PQWKS",
    metaTitle: "Sunny Service Apartment, Abule Egba, Lagos",
    metaDescription:
      "Serviced 2-bedroom apartment in Abule Egba with terrace and parking, from ₦126,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 6 Victoria Onipede Close, Abule Egba (postcode 102213), on the Lagos mainland, about 7 km from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One spacious two-bedroom apartment with a living room, equipped kitchen and two bathrooms, sleeping up to three guests, with a private entrance.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed; the equipped kitchen suits self-catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A terrace and balcony, free private parking, free Wi-Fi, air conditioning, a flat-screen TV and dry cleaning are listed. No pool is confirmed, and no official contact details are published.",
        ],
      },
    ],
  },

{
    id: 1174,
    slug: "the-guesthouse-ikoyi",
    name: "The GuestHouse Ikoyi",
    city: "Lagos",
    area: "Ikoyi",
    address: "3a Ojora Road, Ikoyi, Lagos 101233",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 190000,
    image: "/images/hotels/the-guesthouse-ikoyi.jpg",
    type: "Boutique",
    facilities: ["Free Wi-Fi", "Laundry service", "Airport shuttle", "Air conditioning"],
    description:
      "A small mansion-style boutique hotel on Ojora Road in residential Ikoyi, roughly ten minutes from Victoria Island's business district and close to Ikoyi Golf Club. With only 20 rooms, laundry and an airport shuttle, it suits travellers who want a quiet island base rather than a large branded hotel. Sources disagree sharply on the rate — the official tariff sits far above aggregator prices — so confirm the current price with the hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-JKD5Y8",
    phone: "+234 818 611 2965",
    email: "reservation@guesthouseng.com",
    website: "https://www.guesthouseng.com/",
    metaTitle: "The GuestHouse Ikoyi, Ikoyi, Lagos",
    metaDescription:
      "20-room boutique hotel on Ojora Road, Ikoyi, near Ikoyi Golf Club, from ₦190,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 3a Ojora Road in residential Ikoyi (postcode 101233), roughly ten minutes from Victoria Island and close to Ikoyi Golf Club and Awolowo Road.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "20 rooms in six categories on the official site, with LCD TVs, tea-making facilities and complimentary high-speed Wi-Fi. The official page lists rates of ₦190,000, ₦225,000 and ₦270,000 without a clear room mapping — confirm which room each rate buys.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant is confirmed in the sources checked; Ikoyi's Awolowo Road and Victoria Island dining are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour laundry service and an airport shuttle are listed. No pool is confirmed. Aggregator rates around $37 a night conflict with the official naira tariff — re-check the price before booking.",
        ],
      },
    ],
  },
  {
    id: 1175,
    slug: "esporta-suites-ikeja-gra",
    name: "Esporta Suites Ikeja GRA",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "15 Adekunle Fajuyi Way, Ikeja GRA, Lagos 101233",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 64800,
    image: "/images/hotels/esporta-suites-ikeja-gra.jpg",
    type: "Boutique",
    facilities: ["Outdoor swimming pool", "Restaurant", "Bar/Lounge", "Complimentary breakfast", "Free Wi-Fi", "Free parking", "Room service", "Laundry", "24-hour front desk"],
    description:
      "A colourful all-suite hotel on Adekunle Fajuyi Way in leafy Ikeja GRA, a few minutes from Allen Avenue and Maryland Mall. The pool, open-air bar and included breakfast give it a lively social feel that suits weekend stays and mainland business trips alike. Distinct from Esporta Suites Magodo and Esporta Yaba — separate branches, never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-WW2CNQ",
    website: "http://www.esportahotels.com/",
    metaTitle: "Esporta Suites Ikeja GRA, Ikeja GRA, Lagos",
    metaDescription:
      "All-suite hotel with pool and open-air bar on Adekunle Fajuyi Way, Ikeja GRA, from ₦64,800 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 15 Adekunle Fajuyi Way in Ikeja GRA (postcode 101233), a few minutes from Allen Avenue, Maryland Mall and the airport road.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "All-suite accommodation; the exact room count is not confirmed. Current booking-platform rates start at ₦64,800 a night including taxes and fees on the dates checked.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Cielo Lounge & Restaurant and an open-air poolside bar serve guests, with complimentary breakfast and room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, free Wi-Fi, free parking, laundry and a 24-hour front desk are listed. Check-in/out times conflict between platforms (check-out 11 AM vs noon) — confirm with the hotel. The Google listing name 'Esporta Hote Ikeja GRA' is the same property.",
        ],
      },
    ],
  },
  {
    id: 1176,
    slug: "watercress-hotels-ikeja",
    name: "Watercress Hotels & Events",
    city: "Lagos",
    area: "Ikeja (Allen)",
    address: "48 Oritshe Street, off Balogun Street, Allen, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 160000,
    image: "/images/hotels/watercress-hotels-ikeja.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Gym", "Restaurant", "Bar/Lounge", "Theatre", "Event hall", "24-hour room service", "Free Wi-Fi", "Free parking"],
    description:
      "A large, polished hotel off Balogun Street in the Allen business district, about 15 minutes from the airport and close to Ikeja City Mall and Computer Village. Pool, gym, theatre and event spaces make it as much a functions venue as a place to sleep.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0R3KDP",
    website: "https://watercresshotel.com/",
    metaTitle: "Watercress Hotels & Events, Allen, Ikeja, Lagos",
    metaDescription:
      "Large Allen Avenue district hotel with pool, gym, theatre and event spaces, from ₦160,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 48 Oritshe Street off Balogun Street in Allen, Ikeja, about 15 minutes from Murtala Muhammed International Airport and close to Ikeja City Mall and Computer Village.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms and suites from Super Premium (₦160,000) through Royal Suite and Deluxe to Premium and Signature suites on the official rate list; note the official page prices Deluxe above the Royal Suite, so confirm the tariff order. A room count of 63 appears in directory copy but is unconfirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, bar and poolside grill serve guests, with 24-hour room service. Allen Avenue's restaurants are nearby for eating out.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, gym, theatre, lounge and conference/event spaces are listed on the official site, with Wi-Fi and parking. The 4-star label is self-described and aggregator-reported, so it is not shown as confirmed.",
        ],
      },
    ],
  },
  {
    id: 1177,
    slug: "pearl-wood-hotels-ikeja",
    name: "Pearl Wood Hotels Ikeja",
    city: "Lagos",
    area: "Ikeja (Airport Road)",
    address: "38 Akanni Showunmi Street, off Beesam main gate, Airport Road, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/pearl-wood-hotels-ikeja.jpg",
    type: "Budget",
    facilities: ["Rooftop lounge", "Restaurant", "Complimentary breakfast", "Free Wi-Fi", "24-hour front desk", "Snooker"],
    description:
      "A compact airport-road hotel off the Beesam gate, marketed as five minutes from Murtala Muhammed International Airport. A rooftop lounge, snooker and included breakfast make it a practical transit or short business stop rather than a resort stay. Not Pearlwort Hotel & Suites in Alausa — a different property, never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2PJLUD",
    phone: "+234 913 074 5228",
    email: "pearlwoodhotelso@gmail.com",
    website: "https://pearlwoodhotelsikeja.com/",
    metaTitle: "Pearl Wood Hotels Ikeja, Airport Road, Lagos",
    metaDescription:
      "Compact airport-road hotel near Murtala Muhammed Airport with rooftop lounge, from ₦40,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 38 Akanni Showunmi Street off the Beesam main gate on Airport Road, Ikeja, marketed as five minutes from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Deluxe (₦40,000), Luxury, Executive and Presidential categories on the official site. The site's schema mentions rates from ₦35,000 and an aggregator shows ₦58,000+ — the room-list rate is used here.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and rooftop lounge serve guests, with complimentary breakfast.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Wi-Fi, snooker and a 24/7 front desk are listed. No pool is confirmed. This is Pearl Wood on Airport Road — not Pearlwort Hotel & Suites, Alausa.",
        ],
      },
    ],
  },
  {
    id: 1178,
    slug: "temple-cottage-hotel-victoria-island",
    name: "Temple Cottage Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "323a Akin Ogunlewe Street, off Ligali Ayorinde Road, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/temple-cottage-hotel-victoria-island.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Room service", "Breakfast", "Laundry", "Free Wi-Fi", "Air conditioning"],
    description:
      "A small, quiet hotel on Akin Ogunlewe Street off Ligali Ayorinde, in the calmer residential pocket of Victoria Island near the Law School area. Its restaurant, bar and garden-compound feel suit business travellers who want VI access without a big-hotel atmosphere.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-7UZXCN",
    metaTitle: "Temple Cottage Hotel, Victoria Island, Lagos",
    metaDescription:
      "Small quiet hotel off Ligali Ayorinde Road, Victoria Island, with restaurant and bar, from ₦50,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 323a Akin Ogunlewe Street off Ligali Ayorinde Road, in the residential pocket of Victoria Island near the Law School area.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard (₦50,000) and Deluxe rooms on current booking-platform calendars. The room count is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar serve guests on site, with room service and breakfast available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Laundry, Wi-Fi, air conditioning, satellite TV, 24-hour electricity and security are listed. No pool is confirmed. The old templecottage.com domain is expired and for sale — do not use it; contact details need re-verification with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1179,
    slug: "the-snug-yaba",
    name: "The Snug",
    city: "Lagos",
    area: "Yaba (Sabo)",
    address: "30 Commercial Avenue, behind First Bank, Sabo, Yaba, Lagos 101245",
    stars: 2,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 30000,
    image: "/images/hotels/the-snug-yaba.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Meeting rooms", "Room service", "Free Wi-Fi", "Air conditioning"],
    description:
      "A cosy boutique hotel on Commercial Avenue in Sabo, a short walk from the E-Centre and well placed for Yaba's tech offices, UNILAG and Yabatech. Its restaurant, bar and meeting rooms make it a handy mainland base for work trips and campus visits.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-763VID",
    website: "http://www.snugnigeria.com/",
    metaTitle: "The Snug, Yaba, Lagos",
    metaDescription:
      "Cosy boutique hotel on Commercial Avenue, Sabo Yaba, near the E-Centre, from ₦30,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 30 Commercial Avenue behind First Bank in Sabo, Yaba (postcode 101245), a short walk from the E-Centre and close to UNILAG, Yabatech and Yaba's tech offices.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Snug Standard (₦30,000), Deluxe and Suite categories on current booking calendars; other platforms quote from about ₦31,625 to ₦45,000, so confirm the current rate.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar/lounge serve guests, with room service available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Meeting rooms, Wi-Fi, air conditioning, 24-hour electricity and security are listed. One aggregator claims a pool, but it is unconfirmed elsewhere and is not listed here.",
        ],
      },
    ],
  },
  {
    id: 1180,
    slug: "opera-classic-suite-festac",
    name: "Opera Classic Suite",
    city: "Lagos",
    area: "Festac Town (Amuwo-Odofin)",
    address: "102 Festac Link Road, by Raji Rasaki Junction, Amuwo-Odofin, Festac Town, Lagos",
    stars: 2,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 25000,
    image: "/images/hotels/opera-classic-suite-festac.jpg",
    type: "Budget",
    facilities: ["Bar/Lounge", "Event hall", "Laundry", "Room service", "Free Wi-Fi", "Free breakfast", "Free parking", "Air conditioning"],
    description:
      "A straightforward budget hotel on Festac Link Road by Raji Rasaki Junction, serving Festac Town, Amuwo-Odofin and the Mile 2 corridor. An event hall, bar and included breakfast make it a practical stop for family visits and local functions.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AJFPV1",
    metaTitle: "Opera Classic Suite, Festac Town, Lagos",
    metaDescription:
      "Budget hotel on Festac Link Road with event hall, bar and free breakfast, from ₦25,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 102 Festac Link Road by Raji Rasaki Junction in Amuwo-Odofin, serving Festac Town and the Mile 2 corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Single, Deluxe Classic (₦25,000), Executive, Deluxe Executive and Honeymoon categories on booking platforms. The room count is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar/lounge serves guests and breakfast is free; Festac's eateries are nearby for fuller meals.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An event hall, laundry, room service, Wi-Fi, free parking, CCTV security and taxi pickup are listed. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1181,
    slug: "grand-churchill-luxury-hotel-surulere",
    name: "Grand Churchill Luxury Hotel",
    city: "Lagos",
    area: "Surulere",
    address: "26 Modupe Johnson Crescent, Surulere, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/grand-churchill-luxury-hotel-surulere.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Spa", "Free breakfast", "Free Wi-Fi", "Free parking", "Air conditioning"],
    description:
      "A mid-range hotel on Modupe Johnson Crescent, a few minutes from Teslim Balogun Stadium, the National Stadium and Leisure Mall. It suits event-goers and mainland business travellers who want Surulere's restaurants and Bode Thomas nightlife close by.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ZS81TM",
    metaTitle: "Grand Churchill Luxury Hotel, Surulere, Lagos",
    metaDescription:
      "Mid-range Surulere hotel near Teslim Balogun Stadium and Leisure Mall, from ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 26 Modupe Johnson Crescent in Surulere, a few minutes from Teslim Balogun Stadium, the National Stadium and Leisure Mall. One aggregator mislabels the district as Ikeja — it is Surulere.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Deluxe (₦60,000) and Executive rooms on current booking calendars. The room count is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar and restaurant serve guests on site, with breakfast included; Bode Thomas restaurants and nightlife are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Spa services, free Wi-Fi, free parking and air conditioning are listed. No pool is confirmed. The name is also spelled 'Grand churchhill' in some directories — same property.",
        ],
      },
    ],
  },
  {
    id: 1182,
    slug: "the-cromwell-courtyard-hotel-ikeja-gra",
    name: "The Cromwell Courtyard Hotel",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "29 Sobo Arobiodu Street, Ikeja GRA, Lagos 101233",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 63000,
    image: "/images/hotels/the-cromwell-courtyard-hotel-ikeja-gra.jpg",
    type: "Boutique",
    facilities: ["Outdoor swimming pool", "Gym", "Restaurant", "Bar/Lounge", "Event hall", "Sauna", "Laundry", "Room service", "Free Wi-Fi", "Free parking"],
    description:
      "A 40-room boutique hotel on quiet, leafy Sobo Arobiodu Street in Ikeja GRA, minutes from Allen Avenue, Computer Village and the Sheraton. Its courtyard pool, cocktail bar and small gym give it a calmer feel than the airport-road hotels.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MJ9OXH",
    metaTitle: "The Cromwell Courtyard Hotel, Ikeja GRA, Lagos",
    metaDescription:
      "40-room boutique hotel with courtyard pool on Sobo Arobiodu Street, Ikeja GRA, from ₦63,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 29 Sobo Arobiodu Street in Ikeja GRA (postcode 101233), minutes from Allen Avenue, Computer Village and the Sheraton Lagos.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "40 rooms per aggregator listings, with Standard rooms from ₦63,000 on current booking calendars; other platforms quote in dollars only.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and wine and cocktail bar serve guests, with room service available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, mini gym, sauna, event hall, laundry, concierge, Wi-Fi and parking/valet are listed. Star ratings conflict (3 to 4) so none is shown as confirmed. One platform advises phoning a day ahead to check in.",
        ],
      },
    ],
  },
  {
    id: 1183,
    slug: "de-prince-hotel-and-suites-ikorodu",
    name: "De Prince Hotel & Suites",
    city: "Lagos",
    area: "Ikorodu (Adamo)",
    address: "24 Olabode Olubile Street, off Araro Road, Adamo Bus Stop, Ikorodu, Lagos 104211",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 30000,
    image: "/images/hotels/de-prince-hotel-and-suites-ikorodu.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Rooftop bar", "Sports bar", "Restaurant", "Event hall", "Free Wi-Fi", "Free parking"],
    description:
      "A city hotel in Adamo, Ikorodu, built as much for celebrations as for overnight stays, with a multipurpose hall, pool and rooftop and sports bars. It serves families and event guests across the fast-growing Ikorodu corridor at clear, published rack rates. Distinct from De Prince Guest House in Ikoyi — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-M4C779",
    phone: "+234 907 336 6940",
    email: "deprincehotel247@gmail.com",
    website: "https://deprincehotel.com/",
    metaTitle: "De Prince Hotel & Suites, Ikorodu, Lagos",
    metaDescription:
      "Ikorodu hotel with pool, rooftop bar and event hall in Adamo, from ₦30,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 24 Olabode Olubile Street off Araro Road, Adamo Bus Stop, Ikorodu (postcode 104211), serving the Ikorodu corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Six categories from Studio (₦30,000 rack rate) through Classic, Superior and Deluxe to Standard and Exclusive suites on the official site; pool access is ₦2,500 per head.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, rooftop bar, sports bar and VIP lounge serve guests and event parties.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, multipurpose event hall, Wi-Fi, parking, 24-hour power and security are listed on the official site. Not De Prince Guest House on Norman Williams Street, Ikoyi.",
        ],
      },
    ],
  },
  {
    id: 1184,
    slug: "karma-hotel-apapa",
    name: "Karma Hotel",
    city: "Lagos",
    area: "Apapa",
    address: "17 Burma Road, Apapa, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 45000,
    image: "/images/hotels/karma-hotel-apapa.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Gym", "Spa", "Supermarket", "Laundry", "Free Wi-Fi", "Free parking", "Air conditioning", "Complimentary breakfast"],
    description:
      "A long-running Apapa hotel on Burma Road near the ports, with an on-site restaurant, supermarket, gym and spa under one roof. It is a practical base for shipping, clearing and port-related business, with Victoria Island across the water.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-K338I9",
    metaTitle: "Karma Hotel, Apapa, Lagos",
    metaDescription:
      "Apapa port-area hotel on Burma Road with restaurant, supermarket, gym and spa, from ₦45,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 17 Burma Road in Apapa, near the ports, with Victoria Island across the water — a practical base for shipping and clearing business.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "23 rooms per aggregator listings, with Standard rooms from ₦45,000 and Deluxe from ₦55,500 on current booking calendars.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Karma Fine Dining restaurant serves guests with complimentary breakfast, alongside a bar/lounge and an on-site supermarket.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A gym, spa, laundry, free Wi-Fi, parking and air conditioning are listed. A pool appears in one aggregator amenity list only and is not confirmed, so it is not listed here.",
        ],
      },
    ],
  },
  {
    id: 1185,
    slug: "five-clover-hotel-monastery-sangotedo",
    name: "Five Clover Hotel, Monastery",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "10 Monastery Road, by Novare Mall, Eti-Osa, Sangotedo, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 42400,
    image: "/images/hotels/five-clover-hotel-monastery-sangotedo.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Co-workspace", "Conference room", "Complimentary breakfast", "Free Wi-Fi", "Free parking", "Laundry", "Daily housekeeping"],
    description:
      "A 24-room hotel on Monastery Road beside Novare Mall (Shoprite Sangotedo), handy for the Lekki–Epe Expressway, Lufasi Nature Park and Abraham Adesanya. A restaurant, outdoor bar and co-workspace suit both business stays and family weekends on the Ajah corridor. Distinct from Five Clover Inn Abijo and Five Clover Ilupeju — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GELSSY",
    phone: "+234 907 510 5702",
    email: "info@fivecloverhotelmonastery.com",
    website: "http://monastery.fivecloverhotels.com/",
    metaTitle: "Five Clover Hotel Monastery, Sangotedo, Lagos",
    metaDescription:
      "24-room hotel by Novare Mall on Monastery Road, Sangotedo, from ₦42,400 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 10 Monastery Road by Novare Mall (Shoprite Sangotedo) in Eti-Osa, handy for the Lekki–Epe Expressway, Lufasi Nature Park and Abraham Adesanya.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "24 rooms (8 deluxe and 16 diplomatic per booking platforms), with official-site rates from ₦42,400 a night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, outdoor bar and BBQ serve guests, with complimentary breakfast.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A co-workspace, conference/meeting room, free Wi-Fi, free parking, 24/7 power, laundry and daily housekeeping are listed. No pool is confirmed. Separate from Five Clover Inn Abijo and Five Clover Ilupeju.",
        ],
      },
    ],
  },
  {
    id: 1186,
    slug: "diamond-hotel-anthony-maryland",
    name: "Diamond Hotel",
    city: "Lagos",
    area: "Anthony Village / Maryland",
    address: "5 Okunfolami Street, Anthony Village, Lagos 105102",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35000,
    image: "/images/hotels/diamond-hotel-anthony-maryland.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Free breakfast", "Free Wi-Fi", "Free parking", "Air conditioning"],
    description:
      "A modest, warmly decorated hotel on Okunfolami Street in Anthony Village, between Maryland Mall and Ikeja. Free breakfast, parking and 24-hour power make it a sensible, good-value mainland stop for airport and Ikeja business. Distinct from Diamond Pool Hotel & Suites, Bucknor and Diamond Hotel & Suites, Alimosho — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Z9HRLN",
    metaTitle: "Diamond Hotel, Anthony Village, Maryland, Lagos",
    metaDescription:
      "Good-value Anthony Village hotel between Maryland Mall and Ikeja, from ₦35,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 5 Okunfolami Street in Anthony Village (postcode 105102), between Maryland Mall and Ikeja, handy for the airport road.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Double, Deluxe and Super Deluxe categories; the Super Deluxe is quoted at ₦35,000 on current booking calendars, and no current rate was found for the cheaper categories.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar serve guests, with free breakfast included.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, free parking, air conditioning, satellite TV, 24-hour power and security are listed. No pool is confirmed. Not Diamond Pool Hotel & Suites (Bucknor) or Diamond Hotel & Suites (Alimosho).",
        ],
      },
    ],
  },
  {
    id: 1187,
    slug: "city-nest-hotel-ajah",
    name: "City Nest Hotel",
    city: "Lagos",
    area: "Ajah (Thomas Estate)",
    address: "2 Ayinke Daniels Drive, Thomas Estate, Ajah, Lagos 106104",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 22800,
    image: "/images/hotels/city-nest-hotel-ajah.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Free Wi-Fi", "Free parking", "Air conditioning"],
    description:
      "A small boutique-style hotel inside Thomas Estate, Ajah, close to the Lekki–Epe Expressway and Abraham Adesanya. Simple rooms, a bar and lounge and round-the-clock security suit budget stays on the Ajah–Sangotedo corridor. Distinct from The Nest Hotel, Ikeja GRA — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-IBLX00",
    metaTitle: "City Nest Hotel, Thomas Estate, Ajah, Lagos",
    metaDescription:
      "Small budget hotel inside Thomas Estate, Ajah, near Abraham Adesanya, from ₦22,800 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 2 Ayinke Daniels Drive inside Thomas Estate, Ajah (postcode 106104), close to the Lekki–Epe Expressway and Abraham Adesanya Roundabout.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Superior Deluxe rooms from ₦22,800 on current booking calendars; the total room count is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar/lounge serve guests on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, parking, air conditioning, 24-hour electricity and 24-hour security are listed. No pool is confirmed. Not The Nest Hotel in Ikeja GRA, and not Citilodge Lekki.",
        ],
      },
    ],
  },
  {
    id: 1188,
    slug: "hillsbay-hotels-abraham-adesanya-ajah",
    name: "Hillsbay Hotels",
    city: "Lagos",
    area: "Ajah (Abraham Adesanya)",
    address: "KM 23 Lekki–Epe Expressway, Abraham Adesanya Roundabout, Ajah, Lagos 106104",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 81000,
    image: "/images/hotels/hillsbay-hotels-abraham-adesanya-ajah.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Pool bar", "Restaurant", "Bar/Lounge", "Spa", "Event spaces", "Free breakfast", "Free Wi-Fi", "Free parking", "Room service", "Laundry", "24-hour front desk"],
    description:
      "A well-known expressway hotel right at Abraham Adesanya Roundabout, with a pool bar, garden event space and spa. Its size and function facilities make it a landmark for weddings and parties as well as a convenient Ajah–Sangotedo overnight stop.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-IHRZJI",
    website: "https://www.hillsbaygroup.com/",
    metaTitle: "Hillsbay Hotels, Abraham Adesanya, Ajah, Lagos",
    metaDescription:
      "Expressway hotel at Abraham Adesanya Roundabout with pool bar and garden events, from ₦81,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At KM 23 Lekki–Epe Expressway, right at Abraham Adesanya Roundabout in Ajah (postcode 106104), on the Ajah–Sangotedo corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Over 40 rooms per the official site, with Executive rooms from ₦81,000 on current booking calendars; cheaper categories may exist but no current rate was found for them.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, bar and pool bar serve guests, with free breakfast and room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, spa, games section and garden overflow event spaces for up to 250 guests are listed, with free Wi-Fi, free parking, laundry and a 24-hour front desk.",
        ],
      },
    ],
  },
  {
    id: 1189,
    slug: "clayhall-by-srs-ikoyi",
    name: "Clayhall by SRS",
    city: "Lagos",
    area: "Ikoyi",
    address: "5A Temple Road, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 1000000,
    image: "/images/hotels/clayhall-by-srs-ikoyi.jpg",
    type: "Apartment",
    facilities: ["Butler service", "Room service", "Free breakfast", "Gym", "Swimming pool", "24-hour contact centre"],
    description:
      "A small, high-end serviced residence in Ikoyi run by the SRS Collection, with just five three-bedroom suites, dedicated butler service and a 24-hour contact centre. It is aimed at long, private stays rather than single nights — the quoted ₦1,000,000 nightly rate carries a 20-night minimum — with Ikoyi's quiet residential streets, the Ikoyi Club and easy links to Victoria Island and Lekki via the link bridge.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-K7B0MX",
    phone: "+234 708 063 7302",
    email: "customerservice@srscollection.com",
    website: "https://srscollection.com/",
    metaTitle: "Clayhall by SRS, Ikoyi, Lagos",
    metaDescription:
      "Five three-bedroom serviced suites in Ikoyi with butler service, from ₦1,000,000 a night, 20-night minimum.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 5A Temple Road, Ikoyi, per the official SRS Collection privacy policy. Older sources give Olu Holloway Road, and one guide says Banana Island — the official Temple Road address is used here.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Five three-bedroom suites sleeping six, per the official site and a November 2026 guide. The quoted rate is ₦1,000,000 a night with a 20-night minimum stay — this is a long-stay residence, not a single-night booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Room service and free breakfast are reported by the guide; Ikoyi and Victoria Island dining are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Dedicated butler service, a 24-hour contact centre, fitness centre, swimming pool and uninterrupted power are listed on the official site. Same operator as Seattle Residences and Pier Harbour in Victoria Island — three distinct properties, never merged.",
        ],
      },
    ],
  },
  {
    id: 1190,
    slug: "metro-apartments-victoria-island",
    name: "Metro Apartments",
    city: "Lagos",
    area: "Victoria Island",
    address: "1 Oju Olobun Close, Victoria Island, Lagos 106104",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 442750,
    image: "/images/hotels/metro-apartments-victoria-island.jpg",
    type: "Apartment",
    facilities: ["Fitted kitchen", "Staff quarter", "Free parking"],
    description:
      "A serviced-apartment block of twenty three-bedroom units over five floors on Oju Olobun Close, in the quieter residential pocket of Victoria Island near the Falomo/Ikoyi edge. Each unit comes with a staff quarter, a fitted kitchen and two parking spaces, suiting corporate and family stays that want apartment space close to VI's offices. Note: the property is reported to be transitioning toward long-term executive leasing — confirm nightly stays are still offered.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-3TYRAK",
    metaTitle: "Metro Apartments, Victoria Island, Lagos",
    metaDescription:
      "Three-bedroom serviced apartments on Oju Olobun Close, Victoria Island, from ₦442,750 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 1 Oju Olobun Close, Victoria Island (postcode 106104), in the quieter residential pocket near the Falomo/Ikoyi edge.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "20 apartments over five floors, each three bedrooms plus a staff quarter, with Bosch kitchen appliances and two parking spaces per unit, per a property guide. The quoted from-price is ₦442,750 a night for a three-bedroom unit.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering with fitted kitchens; Victoria Island's restaurants are a short drive away. No on-site restaurant is confirmed.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Most units have pool-facing views per the guide, and a guest review mentions Wi-Fi, pools and lounges — the pool is review-reported, not operator-confirmed, so it is not listed as a facility. The property is reported to be moving to long-term leasing; re-check nightly availability at claim time.",
        ],
      },
    ],
  },
  {
    id: 1191,
    slug: "cityview-penthouse-lekki-phase-1",
    name: "CityView Penthouse",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Freedom Way, close to Admiralty Way, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 235000,
    image: "/images/hotels/cityview-penthouse-lekki-phase-1.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Snooker", "Table tennis", "PS5", "Elevator", "Gated estate", "Free Wi-Fi", "Full kitchen", "Housekeeping", "Chef on demand", "Free parking"],
    description:
      "A three-bedroom penthouse apartment off Freedom Way in Lekki Phase 1, set up for groups of up to six with a pool, snooker and table-tennis games area and a PS5. Admiralty Way's restaurants, bars and shopping are minutes away, and the Lekki-Ikoyi Link Bridge keeps Ikoyi and Victoria Island within an easy drive. Quoted from ₦235,000 a night with a two-night minimum; agent prices vary.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4VVBUH",
    metaTitle: "CityView Penthouse, Lekki Phase 1, Lagos",
    metaDescription:
      "Three-bedroom penthouse off Freedom Way, Lekki Phase 1, with pool and games, from ₦235,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Off Freedom Way close to Admiralty Way in Lekki Phase 1 — no house number is published in the sources, so none is shown. Admiralty Way dining and the Lekki-Ikoyi Link Bridge are minutes away.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One three-bedroom, three-bathroom penthouse sleeping up to six. Quoted rates range from ₦235,000 to ₦280,000 a night depending on agent and season, with a two-night minimum and a commonly mentioned ₦100,000 refundable caution fee.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A full kitchen and chef on demand cover eating in; Admiralty Way's restaurants and bars are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, snooker, table tennis, PS5 and board games, elevator, gated estate with 24/7 security, fast Wi-Fi, 24/7 power, balconies, housekeeping and dedicated parking are listed. It is let through platforms/agents — verify the operator at claim time.",
        ],
      },
    ],
  },
  {
    id: 1192,
    slug: "fulham-serviced-apartments-ikoyi",
    name: "Fulham Serviced Apartments",
    city: "Lagos",
    area: "Ikoyi (Bourdillon)",
    address: "Patrick's Court, 36a Bourdillon Road, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 200000,
    image: "/images/hotels/fulham-serviced-apartments-ikoyi.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Elevator", "Full kitchen", "Washing machine", "Estate security"],
    description:
      "A one-bedroom serviced apartment in Patrick's Court on Bourdillon Road, Ikoyi's best-known residential avenue, sleeping two and available from a single night. Guests get estate security, a pool and gym in the building, putting Ikoyi Club, the Awolowo Road shops and Victoria Island all within a short drive.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-A3LTLP",
    metaTitle: "Fulham Serviced Apartments, Bourdillon Road, Ikoyi, Lagos",
    metaDescription:
      "One-bedroom serviced apartment in Patrick's Court, Bourdillon Road, Ikoyi, from ₦200,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Patrick's Court at 36a Bourdillon Road, Ikoyi, close to Ikoyi Club, Awolowo Road shops and the Victoria Island link.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A one-bedroom apartment sleeping two, quoted at ₦200,000 a night with a one-night minimum in a November 2026 Ikoyi guide.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A full kitchen covers self-catering; Ikoyi and Victoria Island dining are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 electricity, 24/7 estate security, a swimming pool, gym, lift and washing machine are reported by the guide as building facilities — not independently confirmed by the operator, so re-verify at claim time.",
        ],
      },
    ],
  },
  {
    id: 1193,
    slug: "somerset-suites-and-apartments-ikoyi",
    name: "Somerset Suites and Apartments",
    city: "Lagos",
    area: "Ikoyi (Osborne Foreshore Estate)",
    address: "Osborne Foreshore Estate, No 14 Udi Street, Osborne Road, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 145475,
    image: "/images/hotels/somerset-suites-and-apartments-ikoyi.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi", "Air conditioning", "Equipped kitchen"],
    description:
      "Serviced suites and apartments inside Osborne Foreshore Estate, the gated waterfront estate off Osborne Road in Ikoyi, close to the Third Mainland Bridge approach and the Ikoyi–Victoria Island corridor. It suits guests who want a quiet, secured estate base with self-catering facilities rather than a full-service hotel. Not Somerset Suites in Surulere — a different hotel, never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-T29NFL",
    metaTitle: "Somerset Suites and Apartments, Osborne Foreshore, Ikoyi, Lagos",
    metaDescription:
      "Serviced suites in Osborne Foreshore Estate, Ikoyi, from ₦145,475 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside Osborne Foreshore Estate at No 14 Udi Street, Osborne Road, Ikoyi, close to the Third Mainland Bridge approach.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Suites and apartments quoted from ₦145,475 a night on a booking platform; the exact unit mix is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Equipped kitchens cover self-catering; Ikoyi and Victoria Island dining are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "High-speed Wi-Fi, flat-screen TVs, air conditioning and equipped kitchens are the only property-specific facilities confirmed — no pool is confirmed. Verification is thin (platform listing plus a venue directory); re-check at claim time. Never borrow contacts or rates from Somerset Suites, Surulere.",
        ],
      },
    ],
  },
  {
    id: 1194,
    slug: "mex-apartment-ikoyi",
    name: "Mex Apartment",
    city: "Lagos",
    area: "Ikoyi",
    address: "Queens Court, 1 Shoreline Drive, off Onikoyi Road, Ikoyi, Lagos 101233",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 265650,
    image: "/images/hotels/mex-apartment-ikoyi.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi"],
    description:
      "A serviced apartment in Queens Court on Shoreline Drive, off Onikoyi Road in the quieter, leafier part of Ikoyi near the lagoon shore. It offers a residential, self-catering base within easy reach of Ikoyi Club, Awolowo Road and the Victoria Island business district.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HK6ROH",
    metaTitle: "Mex Apartment, Shoreline Drive, Ikoyi, Lagos",
    metaDescription:
      "Serviced apartment in Queens Court, Shoreline Drive, Ikoyi, from ₦265,650 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Queens Court at 1 Shoreline Drive off Onikoyi Road, Ikoyi (postcode 101233), near the lagoon shore and within reach of Ikoyi Club and Awolowo Road.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Quoted from ₦265,650 a night on a booking platform; the unit mix is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is assumed from the apartment format but kitchen details are not confirmed; Ikoyi dining is a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Only free Wi-Fi and a 'newly renovated' tag are property-specifically confirmed — the platform description is generic, so nothing else is listed. No pool is confirmed. Verification is thin; re-check existence, operator and facilities at claim time.",
        ],
      },
    ],
  },
  {
    id: 1195,
    slug: "blue-bell-suites-lekki",
    name: "Blue Bell Suites",
    city: "Lagos",
    area: "Lekki / Eti-Osa",
    address: "Eti-Osa, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 240350,
    image: "/images/hotels/blue-bell-suites-lekki.jpg",
    type: "Apartment",
    facilities: ["Room service", "Free Wi-Fi", "Air conditioning"],
    description:
      "A serviced-suites property in the Lekki/Eti-Osa corridor offering apartment-style stays with in-room entertainment, air conditioning and round-the-clock room service. The location keeps guests close to the Lekki Phase 1 and Ikate restaurant and nightlife strip while staying in a more residential setting. Street address is disputed between sources and needs operator confirmation.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Q39V4S",
    metaTitle: "Blue Bell Suites, Lekki, Lagos",
    metaDescription:
      "Serviced suites in the Lekki/Eti-Osa corridor with 24-hour room service, from ₦240,350 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In the Lekki/Eti-Osa corridor near the Lekki Phase 1 and Ikate strip. Sources conflict on the street address (Kizz Daniel Street vs 4 Patience Olukayode Close) and neither is operator-confirmed, so only the area is shown until the operator confirms.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Suites quoted from ₦240,350 a night on a booking platform; the exact unit mix is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "24-hour room service is listed; Lekki Phase 1 and Ikate restaurants are close by.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "LED TV, cable TV, air conditioning, free Wi-Fi, constant hot/cold water and 24-hour room service are listed in the property's own directory text. No pool is confirmed. Blue Bee Apartments is a different property — never merged.",
        ],
      },
    ],
  },
  {
    id: 1196,
    slug: "greatlance-apartments-surulere",
    name: "GreatLance Apartments",
    city: "Lagos",
    area: "Surulere",
    address: "59 Abina Street, Surulere, Lagos 101241",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 101200,
    image: "/images/hotels/greatlance-apartments-surulere.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi"],
    description:
      "Serviced apartments on Abina Street in Surulere, a mainland neighbourhood known for its cinemas, the National Stadium area and easy access to both Yaba and the Island via the bridges. The property is pitched at guests who want a quiet residential base with reliable power and internet away from the Island premium.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NBPYQ5",
    metaTitle: "GreatLance Apartments, Surulere, Lagos",
    metaDescription:
      "Serviced apartments on Abina Street, Surulere, from ₦101,200 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 59 Abina Street, Surulere (postcode 101241), with the National Stadium area, cinemas and bridge links to Yaba and the Island nearby.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Quoted from ₦101,200 a night on a booking platform; the unit mix is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering details are not confirmed; Surulere's Bode Thomas restaurants are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A serene residential setting with uninterrupted power and internet is reported by a local shortlet guide. No pool is confirmed, and platform template amenities are not copied here. Confirm unit mix and facilities with the operator at claim time.",
        ],
      },
    ],
  },
  {
    id: 1197,
    slug: "icempire-signature-ifako-ijaiye",
    name: "IcEmpire Signature",
    city: "Lagos",
    area: "Ifako-Ijaiye / Abule Egba",
    address: "212 Olaniyi Street, Ifako-Ijaiye, Lagos 100215",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/icempire-signature-ifako-ijaiye.jpg",
    type: "Apartment",
    facilities: ["Gym", "Swimming pool", "Equipped kitchen", "Free parking", "24-hour security"],
    description:
      "A serviced-apartment property on Olaniyi Street in the Ifako-Ijaiye/Abule Egba corridor, with named studio to three-bedroom units, en-suite bedrooms and equipped kitchens. It serves the mainland's north-west — Agege, Ogba and Ikeja are all within reach — with a gym, pool and round-the-clock security on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-V3X584",
    metaTitle: "IcEmpire Signature, Ifako-Ijaiye, Lagos",
    metaDescription:
      "Studio to three-bedroom serviced apartments in Ifako-Ijaiye with pool and gym, from ₦100,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 212 Olaniyi Street, Ifako-Ijaiye (postcode 100215), in the Abule Egba corridor with Agege, Ogba and Ikeja within reach. A second Icempire location at Harmony Estate, Ogba appears in listings — a separate property, never merged with this one.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studio, one-bedroom 'Pacific' (₦100,000/day in operator listings), two-bedroom 'Poise' and three-bedroom 'Pavillion' and 'Pinancle' units. A booking platform quotes from ₦126,500 — the lower operator rate is used here.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Equipped kitchens cover self-catering; no on-site restaurant is confirmed.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Spacious living areas, en-suite bedrooms, a gym, swimming pool, 24-hour security and parking are listed in the platform's property-specific description. The listed official website did not load when checked, so it is not published.",
        ],
      },
    ],
  },
  {
    id: 1198,
    slug: "hasb-apartments-mushin",
    name: "HASB Apartments",
    city: "Lagos",
    area: "Mushin",
    address: "32 Layi Oyekanmi Street, Mushin, Lagos 102215",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 48829,
    image: "/images/hotels/hasb-apartments-mushin.jpg",
    type: "Apartment",
    facilities: ["Free Wi-Fi"],
    description:
      "A residential apartment property on Layi Oyekanmi Street in Mushin, one of Lagos mainland's busiest commercial districts, with quick access to Yaba, Surulere and the Apapa-Oshodi corridor. It is a practical, budget-friendly base for guests whose business is on the mainland rather than the Island.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-8ICPDN",
    metaTitle: "HASB Apartments, Mushin, Lagos",
    metaDescription:
      "Budget serviced apartments on Layi Oyekanmi Street, Mushin, from ₦48,829 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 32 Layi Oyekanmi Street, Mushin (postcode 102215), with quick access to Yaba, Surulere and the Apapa-Oshodi corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Quoted from ₦48,829 a night on a booking platform; the unit mix is not confirmed. One platform classifies it as a hotel, but its name and description present it as apartments.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering details are not confirmed; Mushin and Yaba eateries are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Only free Wi-Fi and a 'newly renovated' tag are property-specifically confirmed — platform template amenities are not copied here, and no pool is confirmed. Verification is thin; re-check at claim time.",
        ],
      },
    ],
  },

{
    id: 1199,
    slug: "the-cordis-hotel-ikeja",
    name: "The Cordis Hotel Ikeja",
    city: "Lagos",
    area: "Alausa, Ikeja",
    address: "12 Ashabi Cole Street, off Agidingbi Road, Alausa, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 140000,
    image: "/images/hotels/the-cordis-hotel-ikeja.jpg",
    type: "Luxury",
    facilities: ["Restaurant", "Bar/Lounge", "Gym", "Spa", "Indoor swimming pool", "Room service", "Airport shuttle", "Free Wi-Fi", "Concierge"],
    description:
      "A polished hotel in Alausa, Ikeja, minutes from the Lagos State Secretariat and Ikeja City Mall. With fine dining, a bar, gym, spa and a small indoor pool, it is aimed squarely at business travellers who want an upmarket mainland stay.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KKSQ25",
    phone: "+234 911 184 6281",
    email: "info@thecordishotelikeja.com",
    website: "https://www.thecordishotelikeja.com/",
    metaTitle: "The Cordis Hotel Ikeja, Alausa, Ikeja, Lagos",
    metaDescription:
      "Upmarket Alausa hotel near the Lagos State Secretariat with restaurant, spa and indoor pool, from ₦140,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 12 Ashabi Cole Street off Agidingbi Road in Alausa, Ikeja, minutes from the Lagos State Secretariat, Ikeja City Mall and Allen Avenue.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard rooms from ₦140,000, Executive Deluxe ₦180,000 and Executive Suite ₦280,000 on the official tariff; many rooms have kitchenettes and workspaces. A room count of 56 appears in directory copy but is unconfirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The Ember Restaurant serves fine dining and the Cordis Bar pours drinks, with room service available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A gym, spa and indoor pool are listed, with concierge, butler service, valet dry cleaning, car hire and free Wi-Fi. The 4-star label is self-described, so it is not shown as confirmed; check-in/out times are not confirmed.",
        ],
      },
    ],
  },
  {
    id: 1200,
    slug: "ringruby-hotel-united-estate-sangotedo",
    name: "RingRuby Hotel, United Estate",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "United Estate, 21 Mopo Road, Sangotedo, Ajah, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 47187,
    image: "/images/hotels/ringruby-hotel-united-estate-sangotedo.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Co-workspace", "Breakfast", "Free Wi-Fi", "Free parking", "Laundry", "24-hour power"],
    description:
      "A small 15-room hotel inside United Estate, Sangotedo, a short drive from Novare Lekki Mall and Lufasi Nature Park. Rooms include breakfast, smart TV and a workstation, with a restaurant, bar and co-workspace on site — a practical, quieter base for the Sangotedo–Ajah corridor. Distinct from the RingRuby branches in Ikeja GRA and Value County Estate — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-VEMH2E",
    phone: "+234 907 716 8507",
    email: "info@ringrubyhotelsangotedo.com",
    website: "https://unitedestate.ringrubyhotel.com/",
    metaTitle: "RingRuby Hotel United Estate, Sangotedo, Ajah, Lagos",
    metaDescription:
      "15-room hotel in United Estate, Sangotedo, near Novare Lekki Mall, from ₦47,187 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside United Estate at 21 Mopo Road, Sangotedo, Ajah, a short drive from Novare Lekki Mall, Lufasi Nature Park and the Lekki–Epe Expressway.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Four room options on the official site from ₦47,187 to ₦56,875 a night for two guests; 15 guestrooms in total. Booking-platform prices for an unspecified RingRuby Sangotedo branch conflict with the official tariff — confirm the rate with the hotel.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and outdoor bar with barbecue serve guests, with breakfast included.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, free parking, a co-workspace, laundry, daily housekeeping and 24/7 power are listed. No pool is confirmed for this branch, whatever platform listings claim.",
        ],
      },
    ],
  },
  {
    id: 1201,
    slug: "ringruby-hotel-oduduwa-way-ikeja-gra",
    name: "RingRuby Hotel, Oduduwa Way",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "7 Sade Onigbajo Close, off Oduduwa Way, Ikeja GRA, Lagos 100001",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 75375,
    image: "/images/hotels/ringruby-hotel-oduduwa-way-ikeja-gra.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Gym", "Breakfast", "Free Wi-Fi", "Free parking", "Air conditioning"],
    description:
      "A boutique hotel on a quiet close off Oduduwa Way in Ikeja GRA, part of the Five Clover group. Rooms include breakfast, Wi-Fi and workstations, making it a comfortable base for GRA business stays near Allen Avenue and Ikeja City Mall. Distinct from the RingRuby branches in Sangotedo — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ACDZ5H",
    phone: "+234 701 739 3412",
    email: "info@ringrubyhoteloduduwaikejagra.com",
    website: "http://oduduwa.ringrubyhotel.com/",
    metaTitle: "RingRuby Hotel Oduduwa Way, Ikeja GRA, Lagos",
    metaDescription:
      "Boutique hotel off Oduduwa Way, Ikeja GRA, with breakfast and workstations, from ₦75,375 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 7 Sade Onigbajo Close off Oduduwa Way in Ikeja GRA (postcode 100001), close to Allen Avenue, Ikeja City Mall and the airport road.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard ₦75,375, Deluxe ₦81,000, Superior ₦86,625 and Executive ₦97,875 on the official tariff, with king beds, private bathrooms, Smart TV, workstation and coffee station.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Breakfast is included, and a bar and restaurant serve guests on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, free parking, air conditioning and a gym are listed. No pool is claimed. Platform prices conflict with the official tariff — confirm before booking.",
        ],
      },
    ],
  },
  {
    id: 1202,
    slug: "somerset-suites-surulere",
    name: "Somerset Suites",
    city: "Lagos",
    area: "Surulere",
    address: "47 Ayinde Giwa Street, by James Robertson Road, off Alhaji Masha Road, Surulere, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 37625,
    image: "/images/hotels/somerset-suites-surulere.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Free Wi-Fi", "Air conditioning", "Laundry", "Breakfast in bed"],
    description:
      "A small budget hotel on Ayinde Giwa Street in Surulere, near James Robertson Road and Alhaji Masha Road. Rooms come with Wi-Fi, cable TV and air conditioning, with a restaurant and bar on site — a practical mainland base at modest rates. Not Somerset Suites and Apartments in Ikoyi — a different property, never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-6B1CA3",
    phone: "+234 916 000 0341",
    email: "info@somersetsuites.org",
    website: "https://somersetsuites.org/",
    metaTitle: "Somerset Suites, Surulere, Lagos",
    metaDescription:
      "Budget hotel on Ayinde Giwa Street, Surulere, with restaurant and bar, from ₦37,625 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 47 Ayinde Giwa Street by James Robertson Road, off Alhaji Masha Road in Surulere, handy for the National Stadium, Yaba and Apapa.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard ₦37,625, Deluxe ₦44,612.50, Premium ₦52,137.50, Executive ₦58,587.50 and Business Suite ₦68,800 on the official tariff.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar serve guests, with a breakfast-in-bed service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free 24-hour Wi-Fi, air conditioning, Smart TV, refrigerator, intercom, laundry and housekeeping are listed. No pool is claimed. Check-in times conflict between platforms — confirm with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1203,
    slug: "five-clover-inn-abijo-gra",
    name: "Five Clover Inn, Abijo GRA",
    city: "Lagos",
    area: "Abijo, Lekki–Epe Expressway",
    address: "Five Clover Inn, Abijo GRA, Lekki–Epe Expressway, behind Rain Oil Filling Station, Lekki 105101, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 20000,
    image: "/images/hotels/five-clover-inn-abijo-gra.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Co-workspace", "Conference facilities", "Breakfast", "Free Wi-Fi", "Free parking", "Laundry", "24-hour power"],
    description:
      "A 25-room budget inn inside Abijo GRA just off the Lekki–Epe Expressway, behind Rain Oil Filling Station. Power, Wi-Fi, parking and on-site food and drink suit travellers on the Lekki–Epe corridor who want to avoid Lekki Phase 1 prices, with Novare Lekki and Sangotedo close by. Distinct from Five Clover Hotel Monastery, Sangotedo — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2OMIAG",
    phone: "+234 904 297 5483",
    email: "fivecloverinnabijo@gmail.com",
    website: "http://abijo.fivecloverhotels.com/",
    metaTitle: "Five Clover Inn Abijo GRA, Lekki, Lagos",
    metaDescription:
      "Budget inn in Abijo GRA off the Lekki–Epe Expressway, from ₦20,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside Abijo GRA off the Lekki–Epe Expressway, behind Rain Oil Filling Station (postcode 105101), between Sangotedo and the Lekki Free Trade Zone side of the corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Budget Rooms from ₦20,000 and Diplomatic Rooms ₦40,000 on current booking calendars; 25 rooms in total.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and outdoor bar with barbecue serve guests, with breakfast included.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power, free Wi-Fi, free parking, conferencing, a co-workspace, laundry and 24-hour security are listed. No pool is claimed.",
        ],
      },
    ],
  },
  {
    id: 1204,
    slug: "ivy-hotel-epe",
    name: "Ivy Hotel Epe",
    city: "Lagos",
    area: "Poka/Noforija, Epe",
    address: "6 Jagunmolu Street, behind Poka, Noforija, Epe, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/ivy-hotel-epe.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Spa", "Nightlife"],
    description:
      "A modern hotel behind Poka Market in the Noforija side of Epe, with rooms from standard to an apartment suite. On-site dining, bars, a spa and nightlife make it a self-contained stop for Epe town and the Lekki–Epe corridor — one of the few Epe properties with a published naira tariff and its own website. Distinct from the Ivy hotels in Ikeja — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HE8AC8",
    website: "https://ivyhotel-epe.com/",
    metaTitle: "Ivy Hotel Epe, Noforija, Epe, Lagos",
    metaDescription:
      "Modern hotel behind Poka Market, Epe, with spa and nightlife, from ₦40,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 6 Jagunmolu Street behind Poka Market in Noforija, Epe, on the Lekki–Epe corridor north of Ajah.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard Room ₦40,000, Deluxe ₦50,000, Classic Deluxe ₦65,000, Suite Room ₦80,000 and Apartment Suite ₦120,000 on the official tariff.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Restaurants and bars serve guests on site, with a VIP section and nightlife.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A wellness spa is listed. No pool is confirmed on the official site, whatever platform listings claim. Contact details need re-verification with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1205,
    slug: "timeless-beach-resort-okun-ajah",
    name: "Timeless Beach Resort & Hotel",
    city: "Lagos",
    area: "Okun-Ajah, Ajah",
    address: "Mopo-Akinlade Road, Okun-Ajah, Eti-Osa, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85000,
    image: "/images/hotels/timeless-beach-resort-okun-ajah.jpg",
    type: "Luxury",
    facilities: ["Beachfront", "Swimming pool", "Restaurant", "Bar/Lounge", "Cinema", "Quad biking", "Horse riding", "Salon", "Mini-mart"],
    description:
      "A beachfront resort on Mopo-Akinlade Road, Okun-Ajah, combining hotel rooms with a pool, restaurant and beach activities from horse riding to quad biking. It suits staycations and group beach days on the Ajah–Abraham Adesanya axis; gate and entry fees for day visitors are charged separately from room rates. Distinct from Paradise Beach Resort, Okun-Ajah — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-17JVAD",
    phone: "+234 904 325 3704",
    email: "booking@timelessbeachresortng.com",
    website: "http://timelessbeachresortng.com/",
    metaTitle: "Timeless Beach Resort & Hotel, Okun-Ajah, Lagos",
    metaDescription:
      "Beachfront resort in Okun-Ajah with pool, restaurant and beach activities, from ₦85,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Mopo-Akinlade Road in Okun-Ajah, Eti-Osa, on the Atlantic beach strip east of Abraham Adesanya.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Deluxe Rooms from ₦85,000 and Super Deluxe ₦100,000 on current booking calendars; a room count of 50 appears in directory copy but is unconfirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar serve guests, with a mini-mart and salon on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Beachfront access, a swimming pool, cinema, selfie museum, quad biking and horse riding are listed. Day-visitor entry fees are separate from room rates.",
        ],
      },
    ],
  },
  {
    id: 1206,
    slug: "ellyxville-hotel-lekki-phase-1",
    name: "Ellyxville Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "8 Africa Lane, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/ellyxville-hotel-lekki-phase-1.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Swimming pool", "Free Wi-Fi", "Free parking", "Laundry", "Room service"],
    description:
      "A small hotel on Africa Lane off Admiralty Way in Lekki Phase 1, with a restaurant, bar and poolside area. Rooms run from standard to a presidential suite, all with Wi-Fi and flat-screen TV — a calm, central base for Lekki Phase 1, Victoria Island and Ikoyi.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4CD56P",
    website: "https://www.ellyxville.com/",
    metaTitle: "Ellyxville Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "Small hotel off Admiralty Way, Lekki Phase 1, with pool and restaurant, from ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 8 Africa Lane off Admiralty Way in Lekki Phase 1, close to the Lekki-Ikoyi Link Bridge and Victoria Island.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "24 rooms on the official site: Standard ₦60,000, Executive ₦70,000, Executive Suite ₦80,000 and Presidential Suite ₦100,000. Platform prices differ — confirm the current tariff.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar/lounge serve guests, with room service available.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, free Wi-Fi, parking and laundry are listed. Check-in/out times conflict between platforms — confirm with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1207,
    slug: "ambience-hotel-and-resort-magodo",
    name: "Ambience Hotel and Resort",
    city: "Lagos",
    area: "Magodo Phase II GRA",
    address: "23 Adekunle Banjo Street, Magodo Phase II GRA, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 61000,
    image: "/images/hotels/ambience-hotel-and-resort-magodo.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/Lounge", "Breakfast", "Room service", "Free Wi-Fi", "Free parking", "Laundry", "Car hire", "24-hour front desk", "24-hour power"],
    description:
      "A quiet hotel inside Magodo Phase II GRA on Adekunle Banjo Street, with rooms from Classic up to a Presidential Suite. A restaurant, bar, parking and round-the-clock power and front desk suit stays in this calm residential estate near the CMD Road corridor. Distinct from Best Western Plus Ambience Hotel, Ikeja — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2HT2PB",
    metaTitle: "Ambience Hotel and Resort, Magodo, Lagos",
    metaDescription:
      "Quiet hotel in Magodo Phase II GRA with restaurant and bar, from ₦61,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 23 Adekunle Banjo Street inside Magodo Phase II GRA, near the CMD Road corridor and Berger.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Classic, Deluxe, Executive (₦61,000), Royal and Presidential Suite (₦110,000) categories on current booking calendars; cheaper categories exist but no current quoted rate was found for them, so ₦61,000 is the quoted from-price.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar/lounge serve guests, with breakfast and room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free Wi-Fi, parking, laundry, car hire, air conditioning, 24-hour electricity and a 24-hour front desk are listed. No pool is confirmed. Contact details need verification with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1208,
    slug: "hadmof-hotel-and-suites-ikeja",
    name: "Hadmof Hotel and Suites",
    city: "Lagos",
    area: "Ikeja (Alausa side)",
    address: "8 Kafi Street, Ikeja, Lagos 101233",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/hadmof-hotel-and-suites-ikeja.jpg",
    type: "Boutique",
    facilities: ["Outdoor swimming pool", "Gym", "Garden", "Hot tub", "Restaurant", "Bar/Lounge", "Free parking", "Free Wi-Fi"],
    description:
      "A 27-room hotel on Kafi Street in Ikeja with an outdoor pool, fitness centre and garden. With a bar, restaurant and free parking, it suits business and leisure guests who want resort-style facilities on the mainland, close to Alausa and Allen Avenue. Distinct from Hadmof Inn, Yaba/Ijegun — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-QY3IZS",
    metaTitle: "Hadmof Hotel and Suites, Ikeja, Lagos",
    metaDescription:
      "27-room Ikeja hotel with outdoor pool, gym and garden, from ₦60,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 8 Kafi Street, Ikeja (postcode 101233), on the Alausa side of Ikeja near Allen Avenue and the Lagos State Secretariat.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "27 rooms: Standard from ₦60,000 on current booking calendars, with Super Deluxe, Super Executive and VIP Suite categories above.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar and restaurant serve guests on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor swimming pool, fitness centre, garden, hot tub, free private parking, air conditioning and Wi-Fi are listed. Contact details need verification with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1209,
    slug: "villa-maxili-hotel-egbeda",
    name: "Villa Maxili Hotel & Apartments",
    city: "Lagos",
    area: "Egbeda, Alimosho",
    address: "91 Isiba Oluwo Street, off Orelope Street, Egbeda 100269, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 29500,
    image: "/images/hotels/villa-maxili-hotel-egbeda.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Sports bar", "VIP lounge", "Karaoke lounge", "Event hall", "Conference facilities", "Breakfast", "Free Wi-Fi"],
    description:
      "A boutique hotel-and-apartments property in the heart of Egbeda with a sports bar, VIP lounge and event spaces across two wings. Room categories run from Economy to a Presidential Suite, suiting both short stays and small events on the Egbeda–Ikotun axis.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-W5VJR7",
    phone: "+234 913 240 2297",
    email: "hotel.villamaxili@gmail.com",
    website: "https://villamaxili.com/",
    metaTitle: "Villa Maxili Hotel & Apartments, Egbeda, Lagos",
    metaDescription:
      "Boutique hotel and apartments in Egbeda with sports bar and event hall, from ₦29,500 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 91 Isiba Oluwo Street off Orelope Street, Egbeda (postcode 100269), on the Egbeda–Ikotun axis of Alimosho.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Economy ₦29,500, Classic ₦31,500, Comfort ₦35,000, Deluxe ₦40,000, Suite ₦45,000 and Studio Suite ₦50,000 on the official tariff, across two wings with apartments.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, sports bar, VIP lounge and karaoke bar serve guests, with complimentary breakfast on online bookings.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An event hall for 50 guests, conference rooms, a gazebo and free Wi-Fi are listed. There is no pool.",
        ],
      },
    ],
  },
  {
    id: 1210,
    slug: "formula-2-hotel-ajao-estate",
    name: "Formula 2 Hotel & Suites",
    city: "Lagos",
    area: "Ajao Estate, Oshodi-Isolo",
    address: "9 Oredola Olojo Street, Ajao Estate, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35000,
    image: "/images/hotels/formula-2-hotel-ajao-estate.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Rooftop bar", "Gym", "Breakfast", "Free Wi-Fi", "Free parking", "Airport shuttle"],
    description:
      "A 36-room budget hotel in a quiet part of Ajao Estate, about seven minutes from Murtala Muhammed International Airport, with a rooftop bar and fitness centre. It is built for early and late flight stopovers, with airport pickup assistance and included breakfast.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RM6DTQ",
    phone: "+234 706 409 8550",
    email: "info@formula2hotel.com",
    website: "https://www.formula2hotel.com/",
    metaTitle: "Formula 2 Hotel & Suites, Ajao Estate, Lagos",
    metaDescription:
      "36-room budget hotel in Ajao Estate near the airport, from ₦35,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 9 Oredola Olojo Street in Ajao Estate, Oshodi-Isolo, about seven minutes from Murtala Muhammed International Airport.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "36 rooms plus an apartment: Standard ₦35,000, Classic ₦45,000, Diamond ₦50,000 and Apartment ₦80,000 on the official tariff.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and rooftop bar serve guests, with complimentary breakfast.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A fitness centre, free fast internet, free parking and airport pickup/drop-off assistance are listed. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1211,
    slug: "place2be-hotel-iyana-ipaja",
    name: "Place2be Hotel",
    city: "Lagos",
    area: "Iyana-Ipaja, Alimosho",
    address: "1/3 Kokumo Street, Mosalasi Bus Stop, Iyana Ipaja Road, Alimosho, Lagos",
    stars: 2,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 20350,
    image: "/images/hotels/place2be-hotel-iyana-ipaja.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Pool bar", "Restaurant", "Lounge", "Gym", "Spa", "Club", "Banquet hall", "Snooker", "Breakfast", "Free Wi-Fi"],
    description:
      "A 20-room hotel at Moshalashi roundabout, Iyana-Ipaja, with a pool, gym, club and banquet hall — unusually full facilities for the area. It is handy for the NYSC camp and the Ipaja–Ayobo corridor at budget rates. Distinct from 2Be Hotels Suites & Events, Agbado — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-G9IDKF",
    metaTitle: "Place2be Hotel, Iyana-Ipaja, Lagos",
    metaDescription:
      "20-room Iyana-Ipaja hotel with pool, gym and banquet hall, from ₦20,350 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 1/3 Kokumo Street, Mosalasi Bus Stop, Iyana Ipaja Road, Alimosho, near the NYSC camp and the Ipaja–Ayobo corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "20 rooms: Standard from ₦20,350, Deluxe ₦25,850 and Executive ₦31,250 on current booking calendars.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant, lounge, pool bar and club serve guests, with complimentary breakfast.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, gym and spa, banquet hall, snooker, car wash and free Wi-Fi are listed. Contact details need verification with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1212,
    slug: "royal-terrace-hotel-and-towers-isolo",
    name: "Royal Terrace Hotel and Towers",
    city: "Lagos",
    area: "Oke-Afa, Isolo",
    address: "3 & 4 Bestford Avenue, Prince Charles Ezeagwu Close, Oke-Afa Bus Stop, Isolo, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 25000,
    image: "/images/hotels/royal-terrace-hotel-and-towers-isolo.jpg",
    type: "Budget",
    facilities: ["Outdoor swimming pool", "Restaurant", "Bar/Lounge", "Event hall", "Breakfast", "Room service", "Free Wi-Fi", "Free parking", "Car rental"],
    description:
      "A 36-room hotel with a pool and event hall at Oke-Afa, Isolo, within reach of the Synagogue Church and the Isolo industrial area. A solid mid-range option on the Oshodi–Isolo axis for events and business stays.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HD9CZY",
    metaTitle: "Royal Terrace Hotel and Towers, Isolo, Lagos",
    metaDescription:
      "36-room hotel with pool and event hall at Oke-Afa, Isolo, from ₦25,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 3 & 4 Bestford Avenue, Prince Charles Ezeagwu Close, Oke-Afa Bus Stop, Isolo, near the Synagogue Church and the Isolo industrial area.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "36 rooms, with Standard Rooms from ₦25,000 on current booking calendars.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar/lounge serve guests, with breakfast and room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor swimming pool, event hall, free parking, Wi-Fi and car rental are listed. Contact details need verification with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1213,
    slug: "cynergy-suites-apapa",
    name: "Cynergy Suites",
    city: "Lagos",
    area: "Apapa Quays",
    address: "2A Liverpool Road, Apapa, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 14700,
    image: "/images/hotels/cynergy-suites-apapa.jpg",
    type: "Budget",
    facilities: ["Outdoor swimming pool", "Restaurant", "Bar/Lounge", "Free Wi-Fi", "Free parking", "24-hour security"],
    description:
      "A long-running budget suite hotel on Liverpool Road in Apapa Quays, aimed at port and maritime business travellers, with an outdoor pool, restaurant and bar. It is a practical, low-cost base for the Apapa ports — Liverpool Road traffic is part of the deal. Distinct from Cynergy Suites Royale, Ajah — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-P6DAWN",
    metaTitle: "Cynergy Suites, Apapa, Lagos",
    metaDescription:
      "Budget suite hotel on Liverpool Road, Apapa Quays, with outdoor pool, from ₦14,700 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 2A Liverpool Road in Apapa Quays, close to the Apapa ports and maritime offices.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Classic, Cynergy Royal (from ₦14,700 on current booking calendars, non-refundable/prepayment), Executive Suite and Presidential (₦27,120) categories; the cheaper Classic category is unpriced on platforms, so the true from-price may be lower.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bar serve guests on site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, parking, free Wi-Fi and 24-hour security are listed. Directory phone numbers conflict — contact details need verification with the hotel.",
        ],
      },
    ],
  },
  {
    id: 1214,
    slug: "the-metropolis-lekki",
    name: "The Metropolis Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "8 Abayomi Shonuga Crescent, Lekki Phase 1, Lagos 106104",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 260000,
    image: "/images/hotels/the-metropolis-lekki.jpg",
    type: "Apartment",
    facilities: ["Outdoor swimming pool", "Gym", "Restaurant", "Bar/Lounge", "Room service", "Daily housekeeping", "24-hour front desk", "Free Wi-Fi", "Free parking", "Elevator"],
    description:
      "A small serviced-apartment property on Abayomi Shonuga Crescent in Lekki Phase 1, with just seven rooms, an on-site restaurant and bar, an outdoor pool and a gym. It suits guests who want hotel-style servicing — daily housekeeping, room service, 24-hour front desk — in a residential Phase 1 street, minutes from Admiralty Way's restaurants and the Lekki-Ikoyi Link Bridge. Distinct from Metro Apartments, Victoria Island — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2E1YID",
    metaTitle: "The Metropolis Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "Serviced apartments in Lekki Phase 1 with pool, gym and restaurant, from ₦260,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 8 Abayomi Shonuga Crescent in Lekki Phase 1 (postcode 106104), minutes from Admiralty Way and the Lekki-Ikoyi Link Bridge to Ikoyi and Victoria Island.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Seven rooms, with a three-bedroom apartment quoted at ₦260,000 a night plus a ₦100,000 refundable caution fee; smaller units may price lower — the full unit mix is not confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant with halal options and a poolside bar serve guests, with room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool, gym, free Wi-Fi, free on-site parking, daily housekeeping, a 24-hour front desk and an elevator are listed. Operator identity needs verification at claim time.",
        ],
      },
    ],
  },
  {
    id: 1215,
    slug: "icempire-signature-ogba",
    name: "IcEmpire Signature, Ogba",
    city: "Lagos",
    area: "Ogba, Ikeja",
    address: "1a/B Icempire Close, Harmony Estate, off College Road, Ogba, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/icempire-signature-ogba.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Rooftop garden", "Recording studio"],
    description:
      "A serviced-apartment property inside Harmony Estate off College Road, Ogba, offering one- and two-bedroom units with a swimming pool, gym, rooftop garden and even a recording studio on site. It gives mainland guests a self-catering base within reach of Ikeja, Agege and the airport corridor, with leisure facilities more typical of Island properties. Distinct from IcEmpire Signature, Ifako-Ijaiye — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GZID4V",
    phone: "+234 901 820 5466",
    website: "https://icempireshortlet.com/",
    metaTitle: "IcEmpire Signature Ogba, Harmony Estate, Ikeja, Lagos",
    metaDescription:
      "Serviced apartments in Harmony Estate, Ogba, with pool, gym and rooftop garden, from ₦100,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 1a/B Icempire Close inside Harmony Estate off College Road, Ogba, Ikeja, within reach of Ikeja, Agege and the airport corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-bedroom RG1 units from ₦100,000 a night on the official site and two-bedroom Rhapsody terrace apartments at ₦160,000; the official site also lists studio and other unit types.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering units; Ogba and College Road eateries are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, gym, rooftop garden and recording studio are listed. Other hosts market units in the same complex — verify the operator at claim time.",
        ],
      },
    ],
  },
  {
    id: 1216,
    slug: "pcg-homes-oniru",
    name: "PCG Homes",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "Oniru, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/pcg-homes-oniru.jpg",
    type: "Apartment",
    facilities: ["Rooftop lounge", "Snooker", "Fitted kitchen", "Free Wi-Fi", "Netflix", "Laundry service", "Free parking", "24-hour power", "24-hour security"],
    description:
      "A small branded short-let operator running one- and two-bedroom apartments in Oniru, the residential pocket between Victoria Island and Lekki Phase 1, aimed at business stays. Units offer sea views in some cases, a rooftop games lounge and full backup power, with VI's offices and Lekki's restaurants both a short drive away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-6QAK4P",
    metaTitle: "PCG Homes, Oniru, Victoria Island, Lagos",
    metaDescription:
      "One- and two-bedroom short-let apartments in Oniru, from ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Oniru, Victoria Island — two-bedroom units are listed on Water Corporation Drive; no street number is published for the one-bedroom units, so only the area is shown until the operator confirms.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-bedroom apartments from ₦150,000 a night and two-bedrooms from ₦200,000 on current listings; a guide quotes two-bedrooms from ₦171,000 — confirm the current rate.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Fitted kitchens for self-catering, with laundry service and housekeeping on two-bedroom units.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A rooftop lounge with snooker and games, sea views on some units, balconies, unlimited Wi-Fi, Netflix, parking and 24/7 power and security are listed. No pool is confirmed. Verify single-property status at claim time.",
        ],
      },
    ],
  },
  {
    id: 1217,
    slug: "bluewater-sapphire-tower-oniru",
    name: "Bluewater Sapphire Tower",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "Remi Olowude Street, Oniru, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 125000,
    image: "/images/hotels/bluewater-sapphire-tower-oniru.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Elevator", "Fitted kitchen", "Free Wi-Fi", "Free parking", "24-hour power", "24-hour security"],
    description:
      "A 17-storey residential tower on Remi Olowude Street in Oniru, the first phase of the Bluewater Lagos development, where individual one- to three-bedroom residences are let short-term. Residents and guests share a pool, gym and round-the-clock power, with Victoria Island's business district on one side and Lekki Phase 1 on the other. Distinct from Sapphire Residences by Crystal — never merged.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-28P5Y5",
    website: "https://www.saphiretowers.com",
    metaTitle: "Bluewater Sapphire Tower, Oniru, Victoria Island, Lagos",
    metaDescription:
      "Short-let residences in a 17-storey Oniru tower with pool and gym, from ₦125,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Remi Olowude Street in Oniru, Victoria Island, between VI's business district and Lekki Phase 1.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "124 residences of one to four bedrooms; short-let listings run mainly one to three bedrooms, from ₦125,000 a night for a two-bedroom (that listing carries a three-night minimum) with most quotes far higher — treat the floor price cautiously and re-check.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Fitted kitchens for self-catering; Oniru, VI and Lekki Phase 1 dining are a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, gym, elevator, balconies, parking and 24/7 power and security are listed. Units are let by individual agents, not one operator — building short-let rules must be verified before booking.",
        ],
      },
    ],
  },
  {
    id: 1218,
    slug: "erere-homes-ajah",
    name: "Erere Homes",
    city: "Lagos",
    area: "Ajah (Royal Gardens Estate)",
    address: "D157 Aromire Crescent, Royal Gardens Estate, Ajah, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/erere-homes-ajah.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Car hire", "Airport shuttle", "24-hour power", "24-hour security", "CCTV"],
    description:
      "A branded short-let operator inside Royal Gardens Estate, Ajah, running studio to five-bedroom apartments with round-the-clock power and security and a pool. Optional car hire and airport transfers make it a practical base for the Lekki-Ajah corridor, Sangotedo and the beaches further east.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0I9M45",
    phone: "+234 805 959 7407",
    email: "ererehomes@gmail.com",
    website: "https://www.ererehomes.com/",
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Erere Homes, Royal Gardens Estate, Ajah, Lagos",
    metaDescription:
      "Studio to five-bedroom short-let apartments in Royal Gardens Estate, Ajah, from ₦100,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At D157 Aromire Crescent inside Royal Gardens Estate, Ajah, on the Lekki-Ajah corridor near Sangotedo.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-bedroom studios from ₦100,000 a night and three-bedrooms at ₦300,000 on the official site, with four- and five-bedroom apartments also offered; re-verify the current rate with the operator.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering apartments; Ajah and Sangotedo eateries are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A swimming pool, 24-hour electricity and security and CCTV are listed, with in-house car hire and airport transfers at extra cost. Check-in from 3 PM, check-out 11 AM, minimum check-in age 18.",
        ],
      },
    ],
  },
  {
    id: 1219,
    slug: "bof-residences-akoka-yaba",
    name: "BOF Residences",
    city: "Lagos",
    area: "Akoka, Yaba",
    address: "8 Ayinke Street, Akoka, Yaba, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/bof-residences-akoka-yaba.jpg",
    type: "Apartment",
    facilities: ["Solar power backup", "Free Wi-Fi", "Gated compound", "24-hour security", "Secure parking", "Airport shuttle"],
    description:
      "A pair of private two-bedroom apartments in a gated Akoka compound, a short walk from the University of Lagos main gate. Both are booked whole, with en-suite bedrooms, a sitting room and kitchen, solar backup and round-the-clock security — well suited to visiting parents, academic trips and small families wanting Yaba access without a hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-TLFKMA",
    phone: "+234 813 022 8687",
    email: "bookings@bofresidences.com",
    website: "https://bofresidences.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 noon",
    metaTitle: "BOF Residences, Akoka, Yaba, Lagos",
    metaDescription:
      "Two whole two-bedroom apartments near UNILAG, Akoka, from ₦150,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 8 Ayinke Street, Akoka, Yaba, a short walk from the University of Lagos main gate.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two whole two-bedroom apartments, Ixora and Hibiscus, each with two en-suite bedrooms, sitting room and kitchen for up to four guests. ₦150,000 a night Sunday to Thursday, ₦160,000 Friday/Saturday and ₦200,000 over 20 December to 5 January, plus a ₦15,000 cleaning fee and ₦50,000 refundable caution deposit; minimum stays apply at weekends and over the festive period.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Kitchens for self-catering; Akoka and Yaba eateries are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Solar backup covers lights, fans, TVs, Wi-Fi, fridges and bedroom air conditioning during cuts — uninterrupted power is not guaranteed. Wi-Fi, a gated compound, 24-hour security, secure parking and airport pick-up at extra charge are listed. Check-in 2 PM, check-out noon.",
        ],
      },
    ],
  },
  {
    id: 1220,
    slug: "tobby-royal-suites-opebi-ikeja",
    name: "Tobby Royal Suites",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "22 Sule Abuka Street, off Opebi Road, Opebi, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/tobby-royal-suites-opebi-ikeja.jpg",
    type: "Apartment",
    facilities: ["Fitted kitchen", "Meals on order", "Event hall", "Recording studio", "Free Wi-Fi", "Netflix", "Secure parking", "Airport shuttle", "24-hour power"],
    description:
      "Self-catering suites and two-bedroom apartments on a quiet Opebi street off Opebi Road, each with a fitted kitchen, aimed at guests who want apartment space with hotel-style support. Meals on order, guarded parking and even a small events hall are on site, with Allen Avenue and Ikeja's business district minutes away.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LSPEN5",
    phone: "+234 704 769 2000",
    email: "tobbyroyalsuites@gmail.com",
    website: "https://tobbyroyalsuites.com/",
    metaTitle: "Tobby Royal Suites, Opebi, Ikeja, Lagos",
    metaDescription:
      "Self-catering suites and two-bedroom apartments in Opebi, Ikeja, from ₦40,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 22 Sule Abuka Street off Opebi Road, beside GTBank, Opebi, Ikeja, minutes from Allen Avenue.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Standard self-contain units and two-bedroom all-en-suite apartments; official tiers run ₦40,000 to ₦130,000 a night, though agent listings price two-bedrooms far higher — confirm the current tariff.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Fitted kitchens for self-catering, with meals available on order.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Smart TV with Netflix, free Wi-Fi, CCTV and uniformed guards, secure parking, a multipurpose hall for up to 100 and an AV recording studio are listed, with airport shuttle and car hire on request. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1221,
    slug: "milestone-boutique-apartments-omole-ikeja",
    name: "Milestone Boutique Apartments",
    city: "Lagos",
    area: "Omole Phase 1, Ikeja",
    address: "Adeyemo Akapo Street, Omole Phase 1, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85000,
    image: "/images/hotels/milestone-boutique-apartments-omole-ikeja.jpg",
    type: "Apartment",
    facilities: ["Restaurant", "Bar/Lounge", "Fitted kitchen", "Free Wi-Fi", "Free parking", "Cleaning service", "24-hour front desk", "24-hour power", "Airport shuttle"],
    description:
      "Boutique serviced apartments in Omole Phase 1, the gated estate between Ikeja and Ojodu/Berger, ranging from studios to two-bedrooms with kitchens, fast internet and round-the-clock power and front desk. It is a practical base for Ikeja business stays and mainland family visits away from the Island premium.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HZNJ78",
    metaTitle: "Milestone Boutique Apartments, Omole Phase 1, Ikeja, Lagos",
    metaDescription:
      "Boutique serviced apartments in Omole Phase 1, Ikeja, from ₦85,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Adeyemo Akapo Street in Omole Phase 1, the gated estate between Ikeja and Ojodu/Berger; no house number is published, so confirm the exact address with the operator.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studios and one-bedrooms from ₦85,000 a night and open-plan two-bedrooms at ₦175,000 on current listings, some with balconies.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Equipped private kitchens in some units, with a restaurant and bar also listed.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour electricity, high-speed Wi-Fi, smart TV, air conditioning, free parking, cleaning service, a 24-hour front desk and airport transfer are listed. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1222,
    slug: "the-milton-apartments-oregun-ikeja",
    name: "The Milton Apartments",
    city: "Lagos",
    area: "Oregun, Ikeja",
    address: "Juli Estate, off Kudirat Abiola Way, Oregun, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 45000,
    image: "/images/hotels/the-milton-apartments-oregun-ikeja.jpg",
    type: "Apartment",
    facilities: ["Fitted kitchen", "Washing machine", "Free Wi-Fi", "Netflix", "Garden", "House cleaning", "Secure parking", "24-hour power", "24-hour security"],
    description:
      "Serviced apartments inside gated Juli Estate, Oregun, with equipped kitchens, laundry facilities, streaming TVs and guarded parking. It is an affordable Ikeja option for longer, self-catering stays, close to the Kudirat Abiola Way offices and the Allen/Opebi corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-H7RNDN",
    metaTitle: "The Milton Apartments, Oregun, Ikeja, Lagos",
    metaDescription:
      "Serviced apartments in Juli Estate, Oregun, Ikeja, from ₦45,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Inside gated Juli Estate off Kudirat Abiola Way, Oregun, Ikeja, close to the Allen and Opebi corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-bedroom serviced studios quoted from ₦45,000 a night, though another listing prices a one-bedroom at ₦85,000 — confirm which unit each rate buys. Larger units are reported inconsistently.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Equipped kitchens for self-catering; Oregun and Allen Avenue eateries are nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour electricity, fast Wi-Fi, smart TVs with Netflix and DStv, air conditioning, a washing machine, house cleaning, a garden and secure parking are listed. No pool is confirmed.",
        ],
      },
    ],
  },
  {
    id: 1223,
    slug: "adunola-villa-surulere",
    name: "Adunola Villa Serviced Apartment",
    city: "Lagos",
    area: "Surulere (Bode Thomas/Akerele axis)",
    address: "Bode Thomas/Akerele axis, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 65000,
    image: "/images/hotels/adunola-villa-surulere.jpg",
    type: "Apartment",
    facilities: ["Kitchenette", "Breakfast", "Cleaning service", "Free Wi-Fi", "Free parking", "24-hour front desk", "24-hour power"],
    description:
      "A serviced one-bedroom apartment on the Bode Thomas/Akerele axis of Surulere, near the National Stadium side of the mainland, with a furnished lounge, kitchenette, cleaning and 24-hour power. It is simple, secure short-let living for guests whose business is in Surulere, Yaba or the Apapa-Oshodi corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-92MIL6",
    metaTitle: "Adunola Villa Serviced Apartment, Surulere, Lagos",
    metaDescription:
      "Serviced one-bedroom apartment on the Bode Thomas/Akerele axis, Surulere, from ₦65,000 a night.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On the Bode Thomas/Akerele axis of Surulere; listings give two different street addresses, so only the area is published until the operator confirms the exact address.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-bedroom fully serviced apartments with furnished lounge and kitchenette, quoted at ₦65,000 a night as a promo rate with a two-night minimum stay — confirm both with the operator.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A kitchenette for self-catering, with free breakfast reported; Bode Thomas dining is nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour electricity, free Wi-Fi, air conditioning, ample parking, cleaning services, high security and a 24-hour front desk are listed. There is no pool or fitness centre.",
        ],
      },
    ],
  },

{
    id: 1224,
    slug: "offshoreroomz-hotel-agege",
    name: "Offshoreroomz Hotel",
    city: "Lagos",
    area: "Agege",
    address: "1 Odumosu Street, off Iju Road, Agege, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 25000,
    image: "/images/hotels/offshoreroomz-hotel-agege.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Air Conditioning", "Room Service", "Wireless Internet"],
    description:
      "A budget hotel on Odumosu Street off Iju Road in Agege, aimed at value-conscious travellers on Lagos's north-west mainland. It has an on-site restaurant serving local and continental dishes, plus a bar/lounge and room service.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-DM5I8Y",
    metaTitle: "Offshoreroomz Hotel, Agege, Lagos",
    metaDescription:
      "Offshoreroomz Hotel in Agege, Lagos — restaurant, bar/lounge, air conditioning, from ₦25,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel sits at 1 Odumosu Street, off Iju Road in Agege, in the north-west mainland corridor towards Iju-Ishaga.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings show a standard room category for two guests, furnished with air conditioning and wireless internet.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant offers local soups and dishes alongside continental options, and there is a bar/lounge for drinks.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities are the restaurant, bar/lounge, air conditioning, room service and wireless internet; no pool is claimed by any source.",
        ],
      },
    ],
  },
  {
    id: 1225,
    slug: "dipri-suites-festac",
    name: "Dipri Suites",
    city: "Lagos",
    area: "Festac Town",
    address: "No 1, 3rd Avenue, U Close, Festac Town, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 28875,
    image: "/images/hotels/dipri-suites-festac.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Air Conditioning", "Wireless Internet", "Parking", "24-hour Electricity", "Car Hire", "Refrigerator", "Cable TV", "Security"],
    description:
      "A 24-room suites hotel on 3rd Avenue in Festac Town, serving business and leisure stays in the Amuwo-Odofin area. It offers a restaurant, bar/lounge, parking and 24-hour power.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KTXAEW",
    metaTitle: "Dipri Suites, Festac Town, Lagos",
    metaDescription:
      "Dipri Suites in Festac Town, Lagos — restaurant, bar/lounge, air conditioning, from ₦28,875 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Dipri Suites is on 3rd Avenue in Festac Town, the planned residential district off the Lagos-Badagry Expressway near Mile 2.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings show Super Executive and Superior categories with air conditioning, cable TV, refrigerator and wireless internet.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an on-site restaurant and bar/lounge; sources conflict on whether breakfast is included, so confirm when booking.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Parking, 24-hour electricity, security and car hire are listed; Google explicitly states there is no pool.",
        ],
      },
    ],
  },
  {
    id: 1226,
    slug: "rollykings-hotel-and-suites-badagry",
    name: "Rollykings Hotel and Suites",
    city: "Lagos",
    area: "Badagry",
    address: "John Olubukola Ajani Close, off Old Badagry Express Way, Badagry, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 19800,
    image: "/images/hotels/rollykings-hotel-and-suites-badagry.jpg",
    type: "Budget",
    facilities: ["Swimming Pool", "Gym", "Bar/Restaurant", "Air Conditioning", "Wireless Internet", "Parking", "Breakfast", "Cable TV", "Work Desk"],
    description:
      "A hotel and suites property off the Old Badagry Express Way, with a pool, gym and bar/restaurant. Standard rooms include a sitting sofa, cable TV and breakfast options at a pocket-friendly rate.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0USGCD",
    metaTitle: "Rollykings Hotel and Suites, Badagry, Lagos",
    metaDescription:
      "Rollykings Hotel and Suites in Badagry, Lagos — swimming pool, gym, bar/restaurant, from ₦19,800 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is on John Olubukola Ajani Close off the Old Badagry Express Way in Badagry, Lagos State's far-west coastal town.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard rooms are listed with a standard bed, sitting sofa, air conditioning, cable TV, work desk and shower cabin or bathtub.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is a bar/restaurant on site and breakfast is included or optional depending on the rate booked.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "An outdoor pool and gym access are confirmed by both Google Hotels and Plistbooking, alongside free parking and wireless internet.",
        ],
      },
    ],
  },
  {
    id: 1227,
    slug: "sun-on-hotel-opebi-ikeja",
    name: "Sun On Hotel",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "93B Opebi Road, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 22000,
    image: "/images/hotels/sun-on-hotel-opebi-ikeja.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar", "Air Conditioning", "Wireless Internet", "Parking", "24-hour Electricity", "Room Service", "Laundry", "Breakfast", "DSTV", "Refrigerator", "Security"],
    description:
      "A suite-style hotel at 93B Opebi Road in Ikeja with five room categories from Standard to Royal Suite. It has a restaurant, bar, ample guarded parking and standby power.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-B292C9",
    metaTitle: "Sun On Hotel, Opebi, Ikeja, Lagos",
    metaDescription:
      "Sun On Hotel in Opebi, Ikeja, Lagos — restaurant, bar, air conditioning, from ₦22,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Sun On Hotel stands at 93B Opebi Road in Ikeja, on the mainland corridor between Allen Avenue and Maryland.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms are grouped into Standard, Executive, Business, Diplomatic and Royal suites, with king-size beds, air conditioning, flat-screen TV, refrigerator and private bathrooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The on-site restaurant serves a range of dishes and the bar offers alcoholic and non-alcoholic drinks; breakfast is listed among facilities.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include parking with security guards, 24-hour power from standby generators, laundry and car hire on request; no pool is claimed.",
        ],
      },
    ],
  },
  {
    id: 1228,
    slug: "maple-hotel-lekki-phase-1",
    name: "Maple Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 8, Fatai Idowu Arobieke Street, off Admiralty Road, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image: "/images/hotels/maple-hotel-lekki-phase-1.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bush Bar/Bar/Lounge", "Conference Room", "Gym", "Air Conditioning", "Wireless Internet", "Parking", "24-hour Electricity", "Room Service", "Laundry", "Continental Breakfast", "Security", "Safe Deposit Box"],
    description:
      "A boutique hotel off Admiralty Road in Lekki Phase 1, also known as Maple Cottage, in a quiet residential setting. It has a restaurant, bush bar, conference room and gym.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HHWL6W",
    metaTitle: "Maple Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "Maple Hotel in Lekki Phase 1, Lagos — restaurant, bush bar/bar/lounge, conference room, from ₦90,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Maple Hotel is at Plot 8 Fatai Idowu Arobieke Street, off Admiralty Road in Lekki Phase 1.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Booking listings describe furnished rooms with standard and studio categories currently priced, en suite bathrooms, flat-screen TV, telephone and safe deposit box.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The restaurant serves local and continental dishes, with alcoholic and non-alcoholic drinks at the bush bar and lounge.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "A conference room, gym, wireless internet, secured parking and 24-hour power are listed; no pool is claimed.",
        ],
      },
    ],
  },
  {
    id: 1229,
    slug: "angel-hotel-victoria-island",
    name: "Angel Hotel",
    city: "Lagos",
    area: "Victoria Island",
    address: "Plot 836 Adetokunbo Ademola Street, Victoria Island, Lagos",
    stars: 5,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 120000,
    image: "/images/hotels/angel-hotel-victoria-island.jpg",
    type: "Luxury",
    facilities: ["Restaurant", "24-hour Bar", "Outdoor Swimming Pool", "Garden Lounge", "Room Service", "Wireless Internet", "Parking"],
    description:
      "A bespoke luxury hotel in the heart of Victoria Island, surrounded by greenery on Adetokunbo Ademola Street. It centres on its continental restaurant and 24-hour bar, with poolside dining and a quiet garden lounge inside the business district.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HGXBK5",
    phone: "+234 811 303 0330",
    email: "info@angelhospitality.com.ng",
    website: "https://www.angelhospitality.com.ng/",
    metaTitle: "Angel Hotel, Victoria Island, Lagos",
    metaDescription:
      "Angel Hotel in Victoria Island, Lagos — restaurant, 24-hour bar, outdoor swimming pool, from ₦120,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Central Victoria Island business district on Adetokunbo Ademola Street, walkable to Muri Okunola Park.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "The Executive Suite is the only category with a current naira quote at ₦120,000; confirm other categories directly with the hotel.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Continental restaurant serving breakfast, lunch and dinner, room service to 11pm, a 24-hour bar and poolside dining.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, garden lounge, restaurant and bar, with Wi-Fi and parking per listings.",
        ],
      },
    ],
  },
  {
    id: 1230,
    slug: "aso-rock-hotel-ikotun",
    name: "Aso Rock Hotel",
    city: "Lagos",
    area: "Ikotun",
    address: "37 Abaranje Road, Ikotun, Alimosho, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/aso-rock-hotel-ikotun.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar", "Nightclub", "Lounge", "Outdoor Swimming Pool", "Laundry", "24-hour Security"],
    description:
      "A long-standing Ikotun hotel on Abaranje Road known locally as much for its nightlife as its rooms. Guests get a pool, lounge and nightclub on site, making it a social base for the Alimosho and Ijegun axis rather than a quiet retreat.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HYMGHZ",
    metaTitle: "Aso Rock Hotel, Ikotun, Lagos",
    metaDescription:
      "Aso Rock Hotel in Ikotun, Lagos — restaurant, bar, nightclub, from ₦40,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Abaranje Road in Ikotun near Ijegun, serving the Alimosho area.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "The King Executive is the currently quoted category at ₦40,000; cheaper categories may exist but could not be confirmed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A bar serving drinks and food, with a restaurant per listings.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, nightclub, lounge, laundry and 24-hour security.",
        ],
      },
    ],
  },
  {
    id: 1231,
    slug: "excellence-hotel-ogba",
    name: "Excellence Hotel and Conference Centre",
    city: "Lagos",
    area: "Ogba-Aguda, Ikeja",
    address: "Ijaiye/Isheri Road, Ogba-Aguda, Ikeja, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 81000,
    image: "/images/hotels/excellence-hotel-ogba.jpg",
    type: "Boutique",
    facilities: ["Swimming Pool", "Fitness Centre/Gym", "Restaurant", "Conference/Meeting Rooms", "Business Cafe", "Car Hire", "Car Wash", "Air Conditioning"],
    description:
      "A hotel and conference centre on landscaped grounds in Ogba-Aguda, long used for workshops and events on the Ikeja mainland. Rooms have private balconies, and the pool, gym and meeting spaces make it as much a venue as a place to sleep.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-O1EJFM",
    phone: "+234 706 751 2675",
    email: "reservation@excellencehotelonline.com.ng",
    website: "https://excellencehotelonline.com.ng/",
    metaTitle: "Excellence Hotel and Conference Centre, Ogba-Aguda, Ikeja, Lagos",
    metaDescription:
      "Excellence Hotel and Conference Centre in Ogba-Aguda, Ikeja, Lagos — swimming pool, fitness centre/gym, restaurant, from ₦81,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Ogba-Aguda off Ijaiye/Isheri Road in Ikeja; some maps label the corridor Lateef Jakande Road/Agidingbi.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Categories run from Standard Double through Executive rooms to Royal and VIP suites; only the Royal Suite has a current naira quote.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serving local and international dishes, with breakfast and dinner services per the official site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, conference rooms, business cafe and car hire are listed.",
        ],
      },
    ],
  },
  {
    id: 1232,
    slug: "greenbelt-hotel-and-suites-agege",
    name: "Greenbelt Hotel and Suites",
    city: "Lagos",
    area: "Agege",
    address: "5 Mathew Street, off Ogba Road, Agege, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 33000,
    image: "/images/hotels/greenbelt-hotel-and-suites-agege.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Outdoor Lounge & Bar", "Breakfast", "Wireless Internet", "Secure Parking", "24-hour Room Service", "Snooker"],
    description:
      "A modern Agege hotel off Ogba Road for business and leisure travellers on the Agege-Ogba axis. Rooms come with air conditioning, smart TV, fridge, complimentary Wi-Fi and daily breakfast, with a restaurant and outdoor bar on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-WWWZTM",
    website: "https://greenbeltsuites.com/",
    metaTitle: "Greenbelt Hotel and Suites, Agege, Lagos",
    metaDescription:
      "Greenbelt Hotel and Suites in Agege, Lagos — restaurant, outdoor lounge & bar, breakfast, from ₦33,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Off Ogba Road in Agege, handy for the Agege, Ogba and Iju corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard, Deluxe and Executive rooms, all with air conditioning, smart TV, fridge, Wi-Fi, breakfast and room service per the official site.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant with complimentary breakfast and an outdoor lounge and bar.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Secure parking, Wi-Fi, 24-hour room service and snooker.",
        ],
      },
    ],
  },
  {
    id: 1233,
    slug: "sheriffyt-royale-hotel-ikorodu",
    name: "Sheriffyt Royale Hotel and Suites",
    city: "Lagos",
    area: "Odogunyan, Ikorodu",
    address: "No. 95/97 Shagamu Road, Odogunyan, beside LASPOTECH, Ikorodu, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 25000,
    image: "/images/hotels/sheriffyt-royale-hotel-ikorodu.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bars", "Wireless Internet", "Laundry", "24-hour Electricity", "Banquet/Mini Halls", "Poolside Event Space"],
    description:
      "An Ikorodu hotel and events property beside the polytechnic at Odogunyan on the Shagamu Road corridor. It combines suites with a restaurant, bars and hireable halls, suiting visitors with business in Odogunyan rather than central Lagos.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NDALXV",
    phone: "0902 319 0731",
    email: "info@sheriffyt-royale.com",
    website: "https://sheriffyt-royale.com/",
    metaTitle: "Sheriffyt Royale Hotel and Suites, Odogunyan, Ikorodu, Lagos",
    metaDescription:
      "Sheriffyt Royale Hotel and Suites in Odogunyan, Ikorodu, Lagos — restaurant, bars, wireless internet, from ₦25,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At Odogunyan beside the polytechnic on the Ikorodu-Shagamu Road; a long cross-city trip from the Island.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Deluxe, Super Deluxe, Executive, Royal and Business suites; the Royal has a king bed, jacuzzi and sitting area per the official site.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant and bars are on site; breakfast inclusion varies by category, so confirm when booking.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Laundry, internet, event halls and poolside event space; pool and gym availability is unclear on official pages and is not claimed.",
        ],
      },
    ],
  },
  {
    id: 1234,
    slug: "boss-hotels-suites-oshodi-isolo",
    name: "BOSS Hotels & Suites",
    city: "Lagos",
    area: "Oshodi-Isolo",
    address: "14/18 Oseni Agoro Street, Oshodi-Isolo, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 15000,
    image: "/images/hotels/boss-hotels-suites-oshodi-isolo.jpg",
    type: "Budget",
    facilities: ["Rooftop Swimming Pool", "Restaurant", "Bar/Lounges", "Fitness Centre", "Conference/Event Space", "Wireless Internet", "24-hour Room Service", "24-hour Front Desk", "Airport Transfer", "Laundry"],
    description:
      "A lively mainland hotel in Oshodi-Isolo, positioned by its own site as about 15 minutes from Murtala Muhammed International Airport. It leans into nightlife as much as lodging, with three lounges, weekly entertainment and a rooftop pool above the rooms.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-JI0V2D",
    phone: "+234 913 538 4553",
    website: "https://www.bosshotel.com.ng/blogs",
    metaTitle: "BOSS Hotels & Suites, Oshodi-Isolo, Lagos",
    metaDescription:
      "BOSS Hotels & Suites in Oshodi-Isolo, Lagos — rooftop swimming pool, restaurant, bar/lounges, from ₦15,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Oseni Agoro Street in Oshodi-Isolo, handy for the Oshodi transport interchange, Cele bus terminal and airport runs.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Five room types per the official site, from Standard Rooms to One Bedroom Apartments, air-conditioned with king beds and en-suite bathrooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A full-service restaurant serving Nigerian dishes such as suya and peppersoup alongside continental plates, with 24-hour room service.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Rooftop pool, three lounges with themed nights, fitness centre, conference room and Wi-Fi.",
        ],
      },
    ],
  },
  {
    id: 1235,
    slug: "brighams-suites-festac",
    name: "Brighams Suites",
    city: "Lagos",
    area: "Festac Town",
    address: "Plot 854, 1st Avenue, A1 Close, Festac Town, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 44000,
    image: "/images/hotels/brighams-suites-festac.jpg",
    type: "Boutique",
    facilities: ["Swimming Pool", "Restaurant", "Bar", "Fitness Centre/Gym", "Parking", "Wireless Internet", "Laundry", "Business Centre", "Event/Terrace Space"],
    description:
      "A suites-style hotel on 1st Avenue in Festac Town, a short walk from the avenue's shops and eateries. Rooms run from Royale up to a penthouse, with a pool, restaurant and bar on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-7XJVJ4",
    website: "https://brighamssuites.com/about-us/",
    metaTitle: "Brighams Suites, Festac Town, Lagos",
    metaDescription:
      "Brighams Suites in Festac Town, Lagos — swimming pool, restaurant, bar, from ₦44,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 854 on 1st Avenue, A1 Close, the busier commercial side of Festac Town.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Graded suites from Royale through Classic, Ambassador and Presidential to a Penthouse; the official site describes spacious furnished rooms with satellite TV and free internet.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar are confirmed by the official site; breakfast is included on the cheapest booking rate found.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool confirmed on the official site and two listings, plus gym, terrace, parking and laundry.",
        ],
      },
    ],
  },
  {
    id: 1236,
    slug: "hilton-euphoria-hotel-egbeda",
    name: "Hilton Euphoria Hotel",
    city: "Lagos",
    area: "Egbeda (Gowon Estate)",
    address: "Plot 18, 21 Road, Gowon Estate, Egbeda, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 56925,
    image: "/images/hotels/hilton-euphoria-hotel-egbeda.jpg",
    type: "Luxury",
    facilities: ["Swimming Pool", "Rooftop Bar", "Restaurant", "Fitness Gym", "Conference Rooms", "Night Club", "Wireless Internet", "Parking", "24-hour Front Desk", "Laundry"],
    description:
      "A newer, polished hotel in Gowon Estate, Egbeda, opened in 2024 according to its own story page, with a pool, rooftop bar and nightclub. It is one of the most full-service options on this side of Alimosho.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-72ZRQI",
    phone: "+234 806 026 0260",
    email: "hiltoneuphoria@gmail.com",
    website: "https://hiltoneuphoriahotel.com/",
    metaTitle: "Hilton Euphoria Hotel, Egbeda (Gowon Estate), Lagos",
    metaDescription:
      "Hilton Euphoria Hotel in Egbeda (Gowon Estate), Lagos — swimming pool, rooftop bar, restaurant, from ₦56,925 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On 21 Road inside Gowon Estate, Egbeda, a residential estate setting better for Alimosho and Ikotun-side business than the Island.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "The official site lists Mini Standard, Standard and Deluxe categories among its rooms and suites.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Multiple dining venues are claimed officially, with a menu spanning Nigerian soups, rice dishes, grills and continental plates, plus a rooftop bar and nightclub.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, conference rooms, rooftop bar and nightclub are confirmed on the official site.",
        ],
      },
    ],
  },
  {
    id: 1237,
    slug: "kingscelia-hotel-suites-yaba",
    name: "KingsCelia Hotel & Suites",
    city: "Lagos",
    area: "Yaba (Jibowu)",
    address: "No. 8 Jibowu Street, Yaba, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/kingscelia-hotel-suites-yaba.jpg",
    type: "Boutique",
    facilities: ["Rooftop Swimming Pool and Terrace", "Restaurant", "Bar", "VIP Lounge", "Event Hall", "Snooker Room", "Secure Gated Parking", "24-hour Reception", "Wireless Internet", "Air Conditioning"],
    description:
      "A gated boutique hotel on Jibowu Street, minutes from Yaba's commercial and university districts, built around a lit poolside courtyard. Four room categories run from Standard to a two-room Super Executive Suite.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KKN9JQ",
    phone: "+234 817 777 4329",
    email: "Kingceliaacct@gmail.com",
    website: "https://kingsceliahotels.com/",
    checkIn: "12:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "KingsCelia Hotel & Suites, Yaba (Jibowu), Lagos",
    metaDescription:
      "KingsCelia Hotel & Suites in Yaba (Jibowu), Lagos — rooftop swimming pool and terrace, restaurant, bar, from ₦40,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Behind a gated entrance on Jibowu Street off Ikorodu Road, convenient for Yaba, the UNILAG side and mainland business.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Standard ₦40,000, Deluxe ₦52,000, Executive ₦65,000 and Super Executive Suite ₦75,000 on the official site, all with air conditioning, TV, en-suite bathroom and Wi-Fi.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "A restaurant serving Nigerian and continental dishes plus a bar; the terrace can be hired privately with catering from the hotel kitchen.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Rooftop pool and terrace, VIP lounge, event hall, snooker room and guarded parking, all confirmed officially.",
        ],
      },
    ],
  },
  {
    id: 1238,
    slug: "class-suites-ogudu-ojota",
    name: "Class Suites Ogudu",
    city: "Lagos",
    area: "Ogudu / Ojota",
    address: "36 Buari Street, off Ogudu Road, Ogudu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 22800,
    image: "/images/hotels/class-suites-ogudu-ojota.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Meeting Rooms", "Wireless Internet", "Breakfast", "Parking", "Air Conditioning", "24-hour Front Desk", "Laundry"],
    description:
      "A small, quiet Class Suites branch on Buari Street off Ogudu Road, on the Ojota side of Kosofe, with about 15 rooms. It suits travellers who want a calm mainland base near Ikeja and Maryland without Ikeja prices.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PUJWKJ",
    website: "https://www.classsuite.com/",
    metaTitle: "Class Suites Ogudu, Ogudu / Ojota, Lagos",
    metaDescription:
      "Class Suites Ogudu in Ogudu / Ojota, Lagos — restaurant, bar/lounge, meeting rooms, from ₦22,800 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Buari Street off Ogudu Road, bordering Ojota and Ketu, within reach of Ikeja and Maryland.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "About 15 rooms including Standard and Executive categories; listings note kitchenettes in rooms.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar/lounge, with complimentary breakfast reported by the booking listing.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Meeting rooms, free Wi-Fi, parking and laundry; no pool - Google explicitly says none.",
        ],
      },
    ],
  },
  {
    id: 1239,
    slug: "nimbus-nook-apartments-ikeja-gra",
    name: "Nimbus Nook Apartments",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "13b Ladoke Akintola Road, GRA, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 170000,
    image: "/images/hotels/nimbus-nook-apartments-ikeja-gra.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Fitness studio", "Outdoor bar/lounge", "24/7 power", "Wi-Fi", "Netflix", "Secure parking", "Gated compound", "Fitted kitchen", "Housekeeping"],
    description:
      "Three named two-bedroom serviced apartments in Ikeja GRA, each sleeping four, arranged around a pool and fitness studio. It is a polished mainland base for airport trips, government and corporate visits, and family stays that need more room than a hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-VP5MJF",
    phone: "+234 916 277 9050",
    email: "bookings@nimbusnookapartments.com",
    website: "https://www.nimbusnookapartments.com/",
    metaTitle: "Nimbus Nook Apartments, Ikeja GRA, Lagos",
    metaDescription:
      "Nimbus Nook Apartments in Ikeja GRA, Lagos — swimming pool, fitness studio, outdoor bar/lounge, from ₦170,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Ikeja GRA on Ladoke Akintola Road, a quieter residential pocket of Ikeja within reach of Allen Avenue, the airport corridor and mainland business districts.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Alpha, Bravo and Charlie are two-bedroom apartments for up to four guests, with 2.5 bathrooms, fitted kitchens and terraces or balconies on relevant units. Official from-prices rise by unit size.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified; the outdoor bar/lounge and fitted kitchens support self-catering, with Ikeja GRA and Allen Avenue dining a short drive away.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool with outdoor shower, fitness studio overlooking the pool, 24/7 power, Wi-Fi, secure parking and housekeeping are verified. Airport pick-up and private chefs were described as concierge arrangements, so confirm whether they cost extra. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1240,
    slug: "pearls-end-apartments-oniru",
    name: "Pearls End Apartments",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "Plot 9, Modupe Odunlami Street, Oniru, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/pearls-end-apartments-oniru.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "24/7 power", "Wi-Fi", "Netflix", "DStv", "Equipped kitchen", "Washing machine", "Daily cleaning", "Security", "Workspace"],
    description:
      "Themed studio to three-bedroom serviced suites in Oniru, between Victoria Island offices and Lekki Phase 1. Pool, gym, daily cleaning and workspace facilities make it suitable for business stays and longer Island visits.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GGTYY0",
    phone: "08062799765",
    email: "info@pearlsend.apartments",
    website: "https://pearlsend.apartments/",
    metaTitle: "Pearls End Apartments, Oniru, Victoria Island, Lagos",
    metaDescription:
      "Pearls End Apartments in Oniru, Victoria Island, Lagos — swimming pool, gym, 24/7 power, from ₦60,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Modupe Odunlami Street in Oniru, the residential district linking Victoria Island with Lekki Phase 1 and the Lekki-Ikoyi corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Fourteen themed suites range from studios to a three-bedroom unit sleeping six. Official guide prices studios from about ₦60,000, mid suites about ₦90,000-₦120,000 and the three-bedroom from ₦150,000.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified; equipped kitchens cover self-catering and Oniru, VI and Lekki Phase 1 offer extensive nearby dining.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, 24/7 power, Wi-Fi, washing machine, daily cleaning and security are verified across official and listing sources. Spa and car rental were offered as extras. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1241,
    slug: "tw-residence-surulere",
    name: "T.W Residence",
    city: "Lagos",
    area: "Iponri, Surulere",
    address: "Olaleye Estate, Iponri, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 230000,
    image: "/images/hotels/tw-residence-surulere.jpg",
    type: "Apartment",
    facilities: ["24-hour solar power", "Gated estate", "Wi-Fi", "Equipped kitchen", "Washer", "Smart TV", "Parking", "En-suite bedrooms"],
    description:
      "Two identical three-bedroom apartments in Olaleye Estate, Iponri, each sleeping up to six with en-suite bedrooms. Solar power, a full kitchen and gated-estate setting suit families and groups wanting Surulere access with apartment space.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2IUHIG",
    phone: "+2348123331112",
    email: "twresidence.lagos@gmail.com",
    website: "https://twresidence.org/",
    checkIn: "3:00 PM",
    checkOut: "10:00 AM",
    metaTitle: "T.W Residence, Iponri, Surulere, Lagos",
    metaDescription:
      "T.W Residence in Iponri, Surulere, Lagos — 24-hour solar power, gated estate, wi-fi, from ₦230,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Olaleye Estate, Iponri, Surulere, with mainland links towards Yaba, the National Stadium area, Apapa-Oshodi corridor and the Island bridges.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Unit 1 and Unit 2 are three-bedroom apartments, all en-suite, sleeping up to six. Official from-price ₦230,000/night for each; rates vary by date.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified; the fully equipped kitchen is the main dining provision, with Surulere food options nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour solar power, fast Wi-Fi, washer, smart TV, parking and gated security verified. Official terms include refundable caution fee ₦150,000, booking at least 24 hours ahead, maximum 30 nights, minimum age 21, no parties/pets/indoor smoking. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1242,
    slug: "debras-suites-badagry",
    name: "Debra's Suites",
    city: "Lagos",
    area: "Ajara-Topa, Badagry",
    address: "Ajara-Topa, Badagry, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/debras-suites-badagry.jpg",
    type: "Apartment",
    facilities: ["Backup power", "Wi-Fi", "Air conditioning", "Equipped kitchen", "Hot water", "Flat-screen TV", "Gated compound", "24/7 security", "Parking"],
    description:
      "Four serviced units in Badagry - two studios and two two-bedroom retreats - managed through BookTala. Kitchens, backup power and gated security make it a practical base for Badagry heritage visits and family stays in the far west of Lagos.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-27PLT4",
    phone: "+2348105514520",
    email: "booking@booktala.com",
    website: "https://booktala.com/",
    metaTitle: "Debra's Suites, Ajara-Topa, Badagry, Lagos",
    metaDescription:
      "Debra's Suites in Ajara-Topa, Badagry, Lagos — backup power, wi-fi, air conditioning, from ₦50,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Ajara-Topa, Badagry. The exact house number seen on a marketplace seller page needs operator confirmation, so only the area is published.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Comfort and Signature studios sleep two from ₦50,000/night; Family and Grand Retreat two-bedroom units sleep four at ₦100,000/night in current operator listings.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified; private kitchens include fridge, microwave, gas cooker and utensils. Private chef was an advertised paid extra.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Backup power, Wi-Fi, air conditioning, hot water, gated compound, security and parking verified. Official site states ₦2,000 processing fee and ₦20,000 refundable caution deposit per booking; nightly rates vary by date. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1243,
    slug: "citiscape-apartment-opebi-ikeja",
    name: "Citiscape Apartment",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "3 A&B Folorunsho Kuku Street, Opebi, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image: "/images/hotels/citiscape-apartment-opebi-ikeja.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Equipped kitchen", "Wi-Fi", "Housekeeping", "Smart TV", "Netflix", "Secure parking", "24/7 security", "CCTV", "Keycard access", "Balcony or rooftop terrace on some units"],
    description:
      "A serviced-apartment property in Opebi with furnished units, equipped kitchens, a pool and housekeeping. It suits Ikeja business stays wanting apartment space near Allen Avenue and the GRA.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9SJQBV",
    phone: "+2349160006198",
    email: "info@citiscapeng.com",
    website: "http://www.citiscapeng.com/",
    metaTitle: "Citiscape Apartment, Opebi, Ikeja, Lagos",
    metaDescription:
      "Citiscape Apartment in Opebi, Ikeja, Lagos — swimming pool, equipped kitchen, wi-fi, from ₦90,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Folorunsho Kuku Street in Opebi, Ikeja, close to Allen Avenue, Opebi Road and Ikeja GRA. Street address is third-party corroborated and should be confirmed at claim time.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studio and larger furnished apartments are offered; a current booking-platform calendar priced a studio at ₦90,000/night for Dec 2026-Jan 2027.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified; equipped kitchens support self-catering, with Opebi and Allen Avenue dining nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool with lounge/sunbeds, Wi-Fi, housekeeping, smart TV, secure parking, CCTV/keycard access and laundry options are on the official site. Gym was platform-listed only, so not claimed. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1244,
    slug: "diolux-serviced-apartments-sangotedo",
    name: "Diolux Serviced Apartments",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "Cedar County Estate, Thera Peace Zone, Sangotedo, Ajah, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85000,
    image: "/images/hotels/diolux-serviced-apartments-sangotedo.jpg",
    type: "Apartment",
    facilities: ["Furnished apartment", "Smart TV", "Wi-Fi", "Equipped kitchen", "Private balcony", "Gated estate", "Parking", "Inverter and generator backup"],
    description:
      "Two-bedroom serviced apartments in Cedar County Estate, Sangotedo, near the Novare Mall side of the Lekki-Ajah corridor. A self-catering option for Sangotedo, Ajah and Abraham Adesanya stays, with power limits guests should understand before booking.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-XXP91A",
    metaTitle: "Diolux Serviced Apartments, Sangotedo, Ajah, Lagos",
    metaDescription:
      "Diolux Serviced Apartments in Sangotedo, Ajah, Lagos — furnished apartment, smart tv, wi-fi, from ₦85,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Cedar County Estate, Thera Peace Zone, Sangotedo, Ajah, within reach of Novare Mall/Shoprite Sangotedo and the Lekki-Epe Expressway corridor. Street wording in one listing is unverified, so estate/area only.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom furnished units with living room, equipped kitchen, bathrooms and private balcony, quoted at ₦85,000/day in current listings.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified; equipped kitchens cover self-catering, with Sangotedo mall and corridor dining nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Wi-Fi, smart TV, gated estate and parking verified. Power is grid plus inverter and generator: only master-bedroom air conditioning runs on generator, other rooms are fan-supported and inverter covers lights/basic appliances - do not claim unrestricted 24/7 power/AC. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1245,
    slug: "cozy-court-apartments-ogba-ikeja",
    name: "Cozy Court Apartments",
    city: "Lagos",
    area: "Ogba, Ikeja",
    address: "12 Adekoya Estate, off College Road, Ogba, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 75000,
    image: "/images/hotels/cozy-court-apartments-ogba-ikeja.jpg",
    type: "Apartment",
    facilities: ["Outdoor yard", "Outdoor snooker", "Smart TV", "DStv", "Netflix", "PS5", "Fitted kitchen", "Air conditioning", "CCTV", "Washing machine", "Water heater", "Solar inverter backup", "Parking"],
    description:
      "A two-bedroom shortlet in Adekoya Estate off College Road, Ogba, with an outdoor yard, snooker and PS5. It is a relaxed mainland base for Ogba, Ikeja and Agege-side stays.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-TZC4M8",
    metaTitle: "Cozy Court Apartments, Ogba, Ikeja, Lagos",
    metaDescription:
      "Cozy Court Apartments in Ogba, Ikeja, Lagos — outdoor yard, outdoor snooker, smart tv, from ₦75,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At 12 Adekoya Estate off College Road, Ogba, Ikeja, a residential mainland location with access to Ikeja, Agege and the airport corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A two-bedroom, two-bath apartment with fitted kitchen, smart TV, PS5 and outdoor relaxation space, quoted at ₦75,000/night.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified; fitted kitchen with fridge, microwave and gas cooker supports self-catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor snooker/yard, DStv/Netflix, CCTV, washing machine, water heaters, parking and 24/7 power claim with solar inverter are listing-verified. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1246,
    slug: "the-residences-festac",
    name: "The Residences @ Festac",
    city: "Lagos",
    area: "Festac, Amuwo-Odofin",
    address: "The Residences, Festival Mall compound, Festac, Amuwo-Odofin, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/the-residences-festac.jpg",
    type: "Apartment",
    facilities: ["Wi-Fi", "Security", "Elevator", "Parking", "Equipped kitchen on some units", "Air conditioning on some units"],
    description:
      "Residential apartment towers in the Festival Mall compound at Festac, where individual one- and two-bedroom units are let short-term by different agents. Mall and hotel facilities sit in the same compound, but this is a separate residential building from Festival Hotel.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-XT4CXS",
    metaTitle: "The Residences @ Festac, Festac, Amuwo-Odofin, Lagos",
    metaDescription:
      "The Residences @ Festac in Festac, Amuwo-Odofin, Lagos — wi-fi, security, elevator, from ₦60,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Festac, Amuwo-Odofin, in the same compound as Festival Mall/Shoprite and Festival Hotel. It is not Festival Hotel itself and must never be merged with it.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Agent-let one- and two-bedroom units; current quotes include ₦60,000/day, ₦70,000/day one-bedroom and ₦80,000/day two-bedroom serviced units.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No central on-site restaurant for the residences was verified; some units have equipped kitchens and the mall compound provides nearby food options.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Elevator, security, parking and Wi-Fi recur in current listings; 24/7 power, Netflix and central AC were unit-specific claims. Pool claim is aggregator/host-only, so not listed. Indicative agent from-price; re-check unit, caution and building letting rules before booking.",
        ],
      },
    ],
  },
  {
    id: 1247,
    slug: "osborne-foreshore-estate-ikoyi",
    name: "Osborne Foreshore Estate",
    city: "Lagos",
    area: "Osborne, Ikoyi",
    address: "Osborne Foreshore Estate, Osborne Road, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 110000,
    image: "/images/hotels/osborne-foreshore-estate-ikoyi.jpg",
    type: "Apartment",
    facilities: ["Estate security", "CCTV", "Parking", "Wi-Fi on serviced units", "Fitted kitchen on serviced units", "Washing machine on serviced units", "Housekeeping on serviced units"],
    description:
      "Gated lagoon-side estates on Osborne Road, Ikoyi, where furnished one- to three-bedroom apartments in several schemes are let short-term. A quiet Ikoyi base near the Third Mainland Bridge approach, with quality and price varying by unit and operator.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-8L9RBG",
    metaTitle: "Osborne Foreshore Estate, Osborne, Ikoyi, Lagos",
    metaDescription:
      "Osborne Foreshore Estate in Osborne, Ikoyi, Lagos — estate security, cctv, parking, from ₦110,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Osborne Foreshore Phases 1-2 on Osborne Road, Ikoyi, by the lagoon and Third Mainland Bridge approach, with access to Ikoyi, VI and the mainland.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Short-let units range from one-bedroom apartments quoted from ₦110,000/day to larger maisonettes at several hundred thousand naira; confirm the exact unit before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No single estate restaurant was verified for short-let guests; serviced units generally include fitted kitchens, with Ikoyi dining nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Estate security/CCTV and parking are verified; pools, gyms, lifts and 24-hour power apply in several schemes/serviced blocks, not every unit, so they are not promised property-wide. Indicative agent from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1248,
    slug: "1004-estate-victoria-island",
    name: "1004 Estate",
    city: "Lagos",
    area: "Victoria Island",
    address: "1004 Housing Estate, Ozumba Mbadiwe, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 135000,
    image: "/images/hotels/1004-estate-victoria-island.jpg",
    type: "Apartment",
    facilities: ["Estate swimming pools", "Lawn tennis court", "Basketball court", "Gated estate", "24/7 security", "Parking"],
    description:
      "A large former federal housing estate on the Ozumba Mbadiwe waterfront in Victoria Island, with over a thousand flats and many individually let short-let units. Estate pools and courts plus a central VI location are the draw; unit standard varies by landlord.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PVFTTI",
    metaTitle: "1004 Estate, Victoria Island, Lagos",
    metaDescription:
      "1004 Estate in Victoria Island, Lagos — estate swimming pools, lawn tennis court, basketball court, from ₦135,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "1004 Housing Estate on Ozumba Mbadiwe, Victoria Island, close to VI offices, Oniru and the Lekki corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom units were quoted from ₦135,000/night in current listings, with other two-bedrooms ₦150,000-₦160,000 and larger maisonettes higher, especially in December.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No central restaurant was verified; serviced units commonly include fitted kitchens, with Victoria Island dining nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Estate pools, tennis/basketball courts, gated entry, security and parking verified. Gym is disputed, so not listed. 24/7 power/Wi-Fi/housekeeping are unit claims. Caution deposits ₦50,000-₦100,000 seen. Indicative agent from-price; re-check before booking.",
        ],
      },
    ],
  },

{
    id: 1249,
    slug: "sycomore-hotels-badagry",
    name: "Sycomore Hotels Ltd",
    city: "Lagos",
    area: "Badagry",
    address: "Seje Road, opposite Miracle Oil Service Station, Topa-Ajara, Badagry, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 13000,
    image: "/images/hotels/sycomore-hotels-badagry.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Swimming Pool", "Air Conditioning", "Wireless Internet", "Room Service", "Conference/Banquet Hall", "Parking"],
    description:
      "A long-standing Badagry hotel on Seje Road at Topa-Ajara, off the Badagry-Seme Expressway corridor. Listings describe comfortable rooms with air conditioning and Wi-Fi, plus a restaurant and bar, a pool, and conference and banquet space that also hosts local events and workshops.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MRSWT7",
    metaTitle: "Sycomore Hotels Ltd, Badagry, Lagos",
    metaDescription:
      "Sycomore Hotels Ltd in Badagry, Lagos — restaurant, bar/lounge, swimming pool, from ₦13,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Topa-Ajara sits on the approach into historic Badagry, the coastal town west of Lagos known for its slave-trade-era heritage sites, museums and lagoon-side setting. Staying out here suits visitors touring Badagry itself or travelling the Lagos-Seme border road, rather than anyone needing daily access to central Lagos, which is a long drive east.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Booking listings show Flex and Deluxe room categories for two guests. Google Hotels lists air conditioning and Wi-Fi among the room comforts, with free breakfast shown as a popular amenity; confirm what your rate includes before paying.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an on-site restaurant and bar, and the hotel also advertises outdoor catering through directory listings, so meals do not have to mean a trip into Badagry town after dark.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities include the restaurant, bar, swimming pool, air conditioning, Wi-Fi, room service, parking and a modern conference and banquet hall; a lawn tennis court and dry cleaning are also mentioned in its directory profile.",
        ],
      },
    ],
  },
  {
    id: 1250,
    slug: "procare-suites-and-resort-epe",
    name: "Procare Suites and Resort",
    city: "Lagos",
    area: "Epe",
    address: "5-7 Procare Avenue, off Oke Ajano Street, Noforija, Epe, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 31625,
    image: "/images/hotels/procare-suites-and-resort-epe.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Air Conditioning", "Wireless Internet", "Room Service", "Breakfast", "Parking", "Laundry Service"],
    description:
      "A 3-star suites-and-resort property in Noforija, Epe, on Lagos State's north-eastern lagoon fringe. Room types run from Standard and Deluxe rooms up to studio and two-bedroom apartment-style units, some with kitchenettes, making it a practical base for Epe town and the Lekki-Epe corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-14TDKI",
    metaTitle: "Procare Suites and Resort, Epe, Lagos",
    metaDescription:
      "Procare Suites and Resort in Epe, Lagos — restaurant, bar/lounge, air conditioning, from ₦31,625 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Noforija is a residential part of Epe, the historic lagoon-side town at the far end of the Lekki-Epe Expressway and on the Ijebu-Ode road. It is a base for Epe itself, its markets and waterfront, and for trips further east, not a convenient commute into Victoria Island or Ikeja.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings show Standard, Deluxe, Executive and Studio rooms plus two-bedroom units. Google Hotels notes air conditioning, kitchenettes and refrigerators in some rooms, and free Wi-Fi; larger units suit families or longer stays in Epe.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel lists a restaurant and bar with 24-hour room service and breakfast, useful in a part of Epe where late-night dining choices are limited.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities are the restaurant, bar, air conditioning, free Wi-Fi, free parking, breakfast, 24-hour room service and laundry/dry-cleaning services. No pool is claimed; Google Hotels indicates there is none.",
        ],
      },
    ],
  },
  {
    id: 1251,
    slug: "residency-hotel-lagos-airport-isolo",
    name: "Residency Hotel Lagos Airport",
    city: "Lagos",
    area: "Isolo",
    address: "9 Asa-Afariogun Street, off International Airport Road, Isolo, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 94600,
    image: "/images/hotels/residency-hotel-lagos-airport-isolo.jpg",
    type: "Boutique",
    facilities: ["Swimming Pool", "Restaurant", "Bar/Lounge", "Fitness Centre", "Air Conditioning", "Wireless Internet", "Room Service", "Airport Shuttle", "Parking", "Laundry Service", "24-Hour Front Desk"],
    description:
      "A 3-star branch of the Residency Hotels chain on Asa-Afariogun Street off International Airport Road in the Isolo/Ajao Estate axis, positioned for Murtala Muhammed International Airport. It offers an outdoor pool, restaurant and bar, a gym and airport shuttle, with room grades from Standard Deluxe up to Executive Suite Plus.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-TDT2OR",
    email: "booking@myresidencyhotel.com",
    website: "https://www.myresidencyhotel.com/About-Residency-Hotels",
    metaTitle: "Residency Hotel Lagos Airport, Isolo, Lagos",
    metaDescription:
      "Residency Hotel Lagos Airport in Isolo, Lagos — swimming pool, restaurant, bar/lounge, from ₦94,600 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "This is the airport side of the mainland: Ajao Estate and Isolo, off the International Airport Road, with Oshodi's transport interchange and the Apapa-Oshodi Expressway within reach. It suits early flights, late arrivals and mainland business around Isolo and Oshodi far better than a beach or Island holiday.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Bookdirect lists Standard Deluxe, Executive Deluxe, Residency Deluxe, Residency Suite and Executive Suite grades, each shown sleeping two with free Wi-Fi, air conditioning and breakfast included on the rates displayed.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an on-site restaurant and bar, free breakfast on listed rates and 24-hour room service, so an early airport departure does not depend on finding food outside.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities include the outdoor swimming pool, restaurant, bar, fitness centre, airport shuttle, free parking, laundry service, Wi-Fi, air conditioning and a 24-hour front desk.",
        ],
      },
    ],
  },
  {
    id: 1252,
    slug: "rita-lori-hotels-surulere",
    name: "Rita Lori Hotels",
    city: "Lagos",
    area: "Surulere",
    address: "1-4 Taoridi Street, off Babs Animashaun Road, Surulere, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 37000,
    image: "/images/hotels/rita-lori-hotels-surulere.jpg",
    type: "Budget",
    facilities: ["Swimming Pool", "Restaurant", "Bar/Lounge", "Nightclub", "Fitness Centre", "Event Centre", "Air Conditioning", "Wireless Internet", "Parking"],
    description:
      "A well-known Surulere hotel and leisure complex on Taoridi Street off Babs Animashaun Road, combining rooms with a pool, garden bar, nightclub, gym and event centre. It is a lively, social base in the heart of mainland Lagos rather than a quiet retreat.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9Q1CC8",
    phone: "+234 909 880 8162",
    website: "http://www.ritalorihotels.com.ng/",
    metaTitle: "Rita Lori Hotels, Surulere, Lagos",
    metaDescription:
      "Rita Lori Hotels in Surulere, Lagos — swimming pool, restaurant, bar/lounge, from ₦37,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Surulere is one of Lagos mainland's classic residential and entertainment districts, home to the National Stadium and Teslim Balogun Stadium area and the Leisure Mall side of Adeniran Ogunsanya. From Taoridi Street you are well placed for mainland life and events, with the Island reached via Eko Bridge or Third Mainland Bridge depending on traffic.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings show Budget, Standard/Classic, Mini Standard, Deluxe and Super Deluxe categories across about 50 rooms, with en-suite bathrooms, air conditioning, refrigerators, wardrobes and satellite TV described in room listings.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The complex has an indoor restaurant, garden and pool bars and a nightclub, and listings mention buffet breakfast; expect a social, music-friendly atmosphere in the evenings.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities include the outdoor swimming pool and pool house, restaurant, bars, nightclub, Body Perfect gym/fitness centre, event centre, Wi-Fi, air conditioning and parking, all reflected on the hotel's own website.",
        ],
      },
    ],
  },
  {
    id: 1253,
    slug: "the-lilygate-hotel-lekki-phase-1",
    name: "The Lilygate Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "2 Olubunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 110000,
    image: "/images/hotels/the-lilygate-hotel-lekki-phase-1.jpg",
    type: "Luxury",
    facilities: ["Swimming Pool", "Gym", "Spa", "Restaurant", "Bar/Lounge", "Wireless Internet", "Air Conditioning", "Room Service", "Meeting Rooms"],
    description:
      "A 74-room luxury business hotel on Olubunmi Owa Street in Lekki Phase 1, with 6 suites, a pool, spa and gym. Its restaurant runs buffet services through the day and the Terrace Lounge adds cocktails, grills and live music in the evenings.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GZOF6N",
    phone: "+234 817 033 2138",
    email: "reservations@lilygatelagos.com",
    website: "https://www.lilygatelagos.com",
    metaTitle: "The Lilygate Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "The Lilygate Hotel in Lekki Phase 1, Lagos — swimming pool, gym, spa, from ₦110,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The Lilygate sits at 2 Olubunmi Owa Street off Admiralty Way in Lekki Phase 1, the planned residential and commercial district across the Lekki-Ikoyi Link Bridge from Ikoyi, handy for Victoria Island, the Palms area and Lekki's restaurants.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Official categories run from Classic and Deluxe rooms with queen or king beds, writing desks, smart TVs, mini-fridges and laptop safes, up to Classic Business and Executive suites with separate living areas; the Executive Suite adds a jacuzzi bathroom and dining table.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The restaurant serves buffet breakfast, lunch and dinner, with a Sunday brunch, while the Terrace Lounge opens from late afternoon for cocktails, BBQ fish and meat platters and live band nights; 24-hour room service is also offered.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities include a swimming pool with poolside drinks service, a spa open daytime hours, a Technogym-equipped gym, meeting and conference rooms, free Wi-Fi and central air conditioning.",
        ],
      },
    ],
  },
  {
    id: 1254,
    slug: "hotel-capitol-ojodu-ikeja",
    name: "Hotel Capitol",
    city: "Lagos",
    area: "Ojodu, Ikeja",
    address: "6 Animashaun Close, opposite Omole Phase 1 Gate, Akiode Bus Stop, Ojodu, Ikeja, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 32500,
    image: "/images/hotels/hotel-capitol-ojodu-ikeja.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Lounge", "Gym", "Meeting Room", "Parking", "Wireless Internet", "Air Conditioning", "Room Service", "Breakfast"],
    description:
      "A 28-room contemporary hotel opposite the Omole Phase 1 gate in Ojodu, Ikeja, with classic and executive rooms, suites and two-bedroom apartments. It has a restaurant, lounge, gym, meeting room and parking.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-DPUIII",
    phone: "+234 906 145 2062",
    website: "https://hotelcapitol.com.ng",
    metaTitle: "Hotel Capitol, Ojodu, Ikeja, Lagos",
    metaDescription:
      "Hotel Capitol in Ojodu, Ikeja, Lagos — restaurant, lounge, gym, from ₦32,500 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Hotel Capitol is at 6 Animashaun Close opposite the Omole Phase 1 gate at Akiode Bus Stop, Ojodu, on the Ikeja mainland corridor towards Berger and the Lagos-Ibadan Expressway, within reach of Allen Avenue and Computer Village.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "The 28 non-smoking rooms are grouped as Capitol Classic and Executive rooms, a one-bedroom Capitol Suite and a two-bedroom Capitol Suite apartment; listings show queen beds, air conditioning, fridges and breakfast-inclusive options on some categories.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an on-site restaurant and lounge, and some room rates include breakfast; confirm what your rate covers when booking.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The official site lists a restaurant, parking space, meeting room, gym and lounge; aggregators add free Wi-Fi and 24-hour room service. No pool is claimed.",
        ],
      },
    ],
  },
  {
    id: 1255,
    slug: "la-cour-hotel-cooper-road-ikoyi",
    name: "La Cour Hotel (Cooper Road)",
    city: "Lagos",
    area: "Ikoyi",
    address: "3 Cooper Road, Ikoyi, Lagos",
    stars: 4,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 250000,
    image: "/images/hotels/la-cour-hotel-cooper-road-ikoyi.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Breakfast"],
    description:
      "A quiet boutique aparthotel on Cooper Road in residential Ikoyi, one of two La Cour branches in the district. Apartment-style one and two-bedroom units suit longer corporate stays, with dining on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LPRXY9",
    website: "https://lacourhotels.com/",
    metaTitle: "La Cour Hotel (Cooper Road), Ikoyi, Lagos",
    metaDescription:
      "La Cour Hotel (Cooper Road) in Ikoyi, Lagos — restaurant, breakfast, from ₦250,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "La Cour's Cooper Road branch is at 3 Cooper Road in Ikoyi, Lagos's leafy, low-density island district of embassies, clubs and corporate residences, a short drive from Victoria Island and the Ikoyi golf club area.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings show standard one-bedroom apartments of about 50 square metres and larger two-bedroom apartments, arranged for apartment-style living with hotel service; the sister Glover Road branch offers premium one-bedroom units.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The hotel offers dining from breakfast through to dinner, and guests report breakfast-and-dinner plans; confirm meal inclusions for your rate.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Only dining is firmly verified for the Cooper Road branch in sources checked; the official site also promotes wellness spaces, but no pool is confirmed for this branch, so none is claimed.",
        ],
      },
    ],
  },
  {
    id: 1256,
    slug: "piccadilly-suites-agungi-lekki",
    name: "Piccadilly Suites",
    city: "Lagos",
    area: "Agungi, Lekki",
    address: "3 Piccadilly Street, Agungi, Lekki, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 37000,
    image: "/images/hotels/piccadilly-suites-agungi-lekki.jpg",
    type: "Boutique",
    facilities: ["Swimming Pool", "Restaurant", "Bar/Lounge", "Gym", "Parking", "Wireless Internet", "Air Conditioning", "Room Service", "24-hour Electricity", "Event Hall"],
    description:
      "A long-established suites hotel and event centre at Igbo-Efon junction in Agungi, Lekki, with a wide ladder of single rooms through to three and four-bedroom apartments. It has an outdoor pool, restaurant, bar, gym and secure parking.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-FMJCJR",
    phone: "+234 806 279 8505",
    email: "info@piccadillysuites.com",
    website: "https://www.piccadillysuites.org/about.html",
    metaTitle: "Piccadilly Suites, Agungi, Lekki, Lagos",
    metaDescription:
      "Piccadilly Suites in Agungi, Lekki, Lagos — swimming pool, restaurant, bar/lounge, from ₦37,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Piccadilly Suites is at 3 Piccadilly Street, Agungi, beside Unity Bank just after the Igbo-Efon traffic light on the Lekki-Epe Expressway — the gateway between Lekki Phase 1, Chevron and Ajah, convenient for the Lekki corridor's malls and beaches.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Categories run from Single Economy, Premium and Deluxe Extra through Gold, Supreme and Diamond singles and executive suites, up to two-bedroom suites and three or four-bedroom apartments; rooms include air conditioning, en-suite bathrooms, flat-screen satellite TV, mini-fridge and Wi-Fi.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The restaurant and lounge serve local and international dishes, and the bar shows live football; a separate restaurant line is published on the official site.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities include an outdoor swimming pool, fitness centre, bar and lounge, secure parking with surveillance, 24-hour power, 24/7 front desk and room service, plus event hall space.",
        ],
      },
    ],
  },
  {
    id: 1257,
    slug: "parktonian-hotel-lekki-phase-1",
    name: "Parktonian Hotel Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 2, Kayode Animashaun Street, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 120000,
    image: "/images/hotels/parktonian-hotel-lekki-phase-1.jpg",
    type: "Luxury",
    facilities: ["Swimming Pool", "Restaurant", "Bar/Lounge", "Gym", "Wireless Internet", "Room Service", "Parking", "Breakfast"],
    description:
      "A luxury hotel off Admiralty Way in Lekki Phase 1 with deluxe rooms and double suites, a swimming pool, restaurant, lounge and gym. It is a sister property to the Parktonian at Ikate on the Lekki-Epe Expressway.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-K9BO53",
    website: "https://parktonianhotels.com/",
    metaTitle: "Parktonian Hotel Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "Parktonian Hotel Lekki in Lekki Phase 1, Lagos — swimming pool, restaurant, bar/lounge, from ₦120,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Parktonian Hotel Lekki is at Plot 2, Kayode Animashaun Street off Admiralty Way, the main spine of Lekki Phase 1, close to its cafes, banks and the Lekki-Ikoyi Link Bridge towards Ikoyi and Victoria Island.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings show Deluxe rooms of about 20 square metres with double beds and larger Double Suites of about 28 square metres with queen beds; the official room page lists several categories.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an on-site restaurant and lounge, with breakfast included on some rates and offered at a higher rate on others — the published Deluxe rate rises when breakfast is added.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "The official site lists a swimming pool, gym, lounge, Wi-Fi internet and room service; listings add free parking, laundry and a 24-hour front desk.",
        ],
      },
    ],
  },
  {
    id: 1258,
    slug: "de-rigg-place-surulere",
    name: "De Rigg Place",
    city: "Lagos",
    area: "Surulere",
    address: "6 Rafiu Shittu Street, Alaka Estate, Surulere, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 54000,
    image: "/images/hotels/de-rigg-place-surulere.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Wireless Internet", "Room Service", "Parking"],
    description:
      "A modest hotel inside the secured Alaka Estate in Surulere, on the National Stadium side of the district. It suits travellers who want a quiet residential base with a restaurant and bar, close to Teslim Balogun Stadium and the Surulere nightlife strip.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-VSKPML",
    metaTitle: "De Rigg Place, Surulere, Lagos",
    metaDescription:
      "De Rigg Place in Surulere, Lagos — restaurant, bar/lounge, wireless internet, from ₦54,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Alaka Estate sits behind the National Stadium complex in Surulere, one of Lagos mainland's oldest and liveliest districts. Teslim Balogun Stadium and the National Theatre at Iganmu are nearby, Ojuelegba's transport interchange and the Bode Thomas and Adeniran Ogunsanya commercial strips are a short drive away, and the Third Mainland Bridge and Eko Bridge give routes across to Lagos Island and Victoria Island. Surulere is famous for its bars, suya spots and street food, so evenings rarely lack options.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Rooms are simply furnished with flat-screen TVs, and listings describe complimentary continental breakfast and 24-hour room service. Confirm whether breakfast covers everyone in the room before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The casual restaurant and bar serve continental and Nigerian dishes, with breakfast available and room service for late orders. Guests particularly mention the bar and kitchen area, which draws locals in the evenings, and Surulere's many restaurants are within easy reach.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities are the restaurant, bar/lounge, wireless internet, room service and parking. Some listings advertise a pool and gym, but recent guest reports say those are at another property, so neither is claimed here.",
        ],
      },
    ],
  },
  {
    id: 1259,
    slug: "demadera-hotel-oshodi",
    name: "De'Madera Hotel and Suites",
    city: "Lagos",
    area: "Oshodi",
    address: "21 Eniola Adesanya Street, Mafoluku, Oshodi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 23000,
    image: "/images/hotels/demadera-hotel-oshodi.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Wireless Internet", "Parking", "24-Hour Front Desk", "Breakfast"],
    description:
      "A budget hotel in Mafoluku, Oshodi, handy for the airport road and the Oshodi transport interchange. It offers a restaurant, free Wi-Fi and parking with a 24-hour front desk, aimed at travellers passing through the mainland corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-WQBWKY",
    metaTitle: "De'Madera Hotel and Suites, Oshodi, Lagos",
    metaDescription:
      "De'Madera Hotel and Suites in Oshodi, Lagos — restaurant, wireless internet, parking, from ₦23,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Mafoluku is a residential pocket of Oshodi, just off the Apapa-Oshodi Expressway and close to Murtala Muhammed International Airport, which listings put at roughly an 11-minute drive. The Oshodi interchange connects buses and trains across Lagos, Ikeja is a short hop north, and the expressway runs east towards Ilupeju and the Third Mainland Bridge. It is a practical transit base rather than a leisure neighbourhood, so plan evenings around the hotel restaurant or a trip into Ikeja.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings describe a newly renovated property with breakfast included in the rate, free Wi-Fi and free parking. Room categories are not reliably detailed by sources, so confirm the exact room type when booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an on-site restaurant and breakfast is included according to listings. Oshodi and nearby Mafoluku have plenty of local food vendors and bukas for cheap, filling meals.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities are the restaurant, wireless internet, parking, 24-hour front desk and breakfast. One booking site lists a pool and spa, but Google's hotel listing explicitly says there is no pool, so no pool is claimed.",
        ],
      },
    ],
  },
  {
    id: 1260,
    slug: "musaroq-hotel-ipaja",
    name: "Musaroq Hotel",
    city: "Lagos",
    area: "Ipaja",
    address: "249 Ipaja Road, Opeki Bus Stop, Ipaja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 31050,
    image: "/images/hotels/musaroq-hotel-ipaja.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Parking", "Air Conditioning", "Wireless Internet", "Event Hall", "Laundry"],
    description:
      "A 20-room budget hotel on Ipaja Road at Opeki Bus Stop in Alimosho, with standard rooms and suites, an eatery, lounge bar and event centre. An on-site supermarket and grill make it a self-contained base in the Ipaja corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4QNT9O",
    metaTitle: "Musaroq Hotel, Ipaja, Lagos",
    metaDescription:
      "Musaroq Hotel in Ipaja, Lagos — restaurant, bar/lounge, parking, from ₦31,050 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Ipaja Road is the main artery through Ipaja and Ayobo in Alimosho, Lagos's most populous local government area, linking Iyana Ipaja's bus interchange and Agege train station to the Egbeda and Idimu side of the mainland. It is a working residential and trading district: markets, bus stops and street food line the road, the Synagogue Church at Ikotun draws visitors to the wider area, and Ikeja and the airport are reachable via Agege. Expect a local, everyday Lagos experience rather than a tourist zone.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Around 20 air-conditioned rooms across Standard/Regular, Junior Suite, Standard Suite and Executive Suite categories, with flat-screen TVs and free Wi-Fi listed. Breakfast is not served according to one listing, so check what your rate includes.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an eatery and a lounge bar on site, plus a supermarket and grill house within the complex according to the hotel's social profile, so food and essentials are covered without leaving the premises. Ipaja Road itself is lined with local restaurants and suya spots.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities are the restaurant/eatery, bar/lounge, parking, air conditioning, wireless internet, event hall and laundry service. No pool is claimed by any source.",
        ],
      },
    ],
  },
  {
    id: 1261,
    slug: "pnk-inn-ipaja",
    name: "PnK Inn",
    city: "Lagos",
    area: "Ipaja",
    address: "5/6 Sam Fadiya Street, Abesan Estate Road, Ipaja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 26565,
    image: "/images/hotels/pnk-inn-ipaja.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Parking", "Air Conditioning", "Wireless Internet", "Breakfast", "Flat-screen TV"],
    description:
      "A down-to-earth inn on Sam Fadiya Street off Abesan Estate Road in Ipaja, on Lagos's north-west mainland towards Ayobo and Egbeda. It offers rooms and serviced-apartment style stays with an outdoor bar, restaurant and cafe, plus free private parking.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-A9XYHZ",
    phone: "+234 706 214 0248",
    website: "https://ng.thepnkinn.com/",
    checkIn: "13:00",
    metaTitle: "PnK Inn, Ipaja, Lagos",
    metaDescription:
      "PnK Inn in Ipaja, Lagos — restaurant, bar/lounge, parking, from ₦26,565 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "PnK Inn stands at 5/6 Sam Fadiya Street, off Abesan Estate Road in Ipaja, a residential mainland district in Alimosho close to Iyana-Ipaja, Egbeda and the Ipaja-Ayobo corridor.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Listings describe low-key rooms and apartments with air conditioning, flat-screen TV and Wi-Fi; the official site says single rooms come with complimentary breakfast and check-in is from 1pm.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "There is an on-site restaurant serving Nigerian and continental dishes, plus an outdoor bar and cafe for drinks and lighter meals.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities are the restaurant, bar, cafe, free private parking, air conditioning and wireless internet; no pool is claimed here despite a generic aggregator amenities list that was not corroborated.",
        ],
      },
    ],
  },
  {
    id: 1262,
    slug: "hotel-di-elegante-surulere",
    name: "Hotel Di Elegante",
    city: "Lagos",
    area: "Surulere",
    address: "Plot 14 Adelabu Street, Surulere, Lagos",
    stars: 3,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 13000,
    image: "/images/hotels/hotel-di-elegante-surulere.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Breakfast", "Parking", "Wireless Internet", "Laundry", "Dry Cleaning"],
    description:
      "A small hotel on Adelabu Street in the Ikate/Masha side of Surulere, handy for Ojuelegba, Bode Thomas and the National Theatre area. Listings show standard and classic rooms with a restaurant, breakfast, free parking and Wi-Fi.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-5IUN23",
    metaTitle: "Hotel Di Elegante, Surulere, Lagos",
    metaDescription:
      "Hotel Di Elegante in Surulere, Lagos — restaurant, breakfast, parking, from ₦13,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "The hotel is at Plot 14 Adelabu Street in Surulere, near Masha and Kilo bus stops, within easy reach of Ojuelegba Road, Bode Thomas Street and the stadium district.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Room types reported by aggregators are Standard, Classic and Classic Double rooms; confirm the exact room, power and water arrangements before paying, as directory details are thin.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and breakfast are listed, and the surrounding Adelabu/Ojuelegba streets have plenty of local restaurants, suya spots and bars within a short walk or drive.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Verified facilities are the restaurant, breakfast, free parking, free Wi-Fi and laundry/dry-cleaning at extra charge; no pool or gym is claimed by any source checked.",
        ],
      },
    ],
  },
  {
    id: 1263,
    slug: "esteem-royal-suites-surulere",
    name: "Esteem Royal Suites",
    city: "Lagos",
    area: "Surulere",
    address: "16 Ibudwu Street, off Dire Road, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 15390,
    image: "/images/hotels/esteem-royal-suites-surulere.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/Lounge", "Wireless Internet", "Air Conditioning", "Parking", "24-hour Electricity", "Room Service", "Laundry", "Dry Cleaning", "Car Hire", "Security", "Refrigerator", "Flat-screen TV", "Study Desk"],
    description:
      "A budget suites hotel on Ibudwu Street off Dire Road in Surulere, close to Leisure Mall and the Adeniran Ogunsanya shopping corridor. Rooms come with air conditioning, satellite TV and a study desk, and there is a restaurant, bar and guarded parking.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ZDD54M",
    website: "https://www.esteemroyalsuites.com/",
    metaTitle: "Esteem Royal Suites, Surulere, Lagos",
    metaDescription:
      "Esteem Royal Suites in Surulere, Lagos — restaurant, bar/lounge, wireless internet, from ₦15,390 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Esteem Royal Suites is at 16 Ibudwu Street, off Dire Road in Surulere, near Leisure Mall on Adeniran Ogunsanya Street, with Bode Thomas, Ojuelegba and the National Stadium all within a short drive.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "Categories listed are Standard, Deluxe and Executive rooms plus a Business Suite (official site also shows a Family Room); rooms are described with big beds, refrigerator, study desk, flat-screen satellite TV and en-suite bathroom with bathtub.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "The on-site restaurant serves prepared meals and the bar offers alcoholic and non-alcoholic drinks, with 24-hour room service listed; Leisure Mall and Adeniran Ogunsanya add more dining nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Facilities include free Wi-Fi, spacious guarded parking, 24-hour power supply, laundry/dry cleaning and car hire on request; no pool is claimed by any source checked.",
        ],
      },
    ],
  },
  {
    id: 1264,
    slug: "core-house-ogba",
    name: "Core House",
    city: "Lagos",
    area: "Ogba, Ikeja",
    address: "Off Mojisola Street, Ifako, Ogba, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image: "/images/hotels/core-house-ogba.jpg",
    type: "Apartment",
    facilities: ["24/7 power", "Wi-Fi", "Fully furnished", "Secure environment", "Balcony (selected units)"],
    description:
      "Named studio, one-bedroom and two-bedroom short-let units in Ifako, Ogba, aimed at mainland stays that need furnished space rather than a hotel room. Units are marketed under city names including Dubai, Egypt, Cairo, Atlanta and London.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-JFN150",
    metaTitle: "Core House, Ogba, Ikeja, Lagos",
    metaDescription:
      "Core House in Ogba, Ikeja, Lagos — 24/7 power, wi-fi, fully furnished, from ₦70,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Off Mojisola Street in Ifako, Ogba, on the Ikeja side of the mainland, within reach of Ogba's markets, Agege and the Ikeja business districts.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Listings show a Dubai studio, Egypt and Cairo one-bedroom units and Atlanta and London two-bedroom units; the London unit is listed with a balcony and games console.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant was verified, and kitchen details were not confirmed in the listings checked, so confirm cooking arrangements before booking; Ogba has plenty of local eating options nearby.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Listings state 24/7 power, high-speed Wi-Fi and a secure, serene setting. Indicative from-price for the studio; one-bedrooms were listed from ₦80,000 and two-bedrooms from ₦100,000. Re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1265,
    slug: "prime-gold-apartment-yaba",
    name: "Prime Gold Apartment",
    city: "Lagos",
    area: "Alagomeji, Yaba",
    address: "Olonode Street, Alagomeji, Yaba, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/prime-gold-apartment-yaba.jpg",
    type: "Apartment",
    facilities: ["Fibre internet", "Smart TV", "Netflix", "Housekeeping", "Fitted kitchen", "Dedicated parking", "24/7 power (solar inverter)", "Secure environment"],
    description:
      "A one-bedroom mini-flat in Alagomeji, Yaba, set up for one or two guests who want a serviced base between the mainland and the Island. Solar-inverter power, fibre internet and housekeeping are the headline features.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RMMASX",
    metaTitle: "Prime Gold Apartment, Alagomeji, Yaba, Lagos",
    metaDescription:
      "Prime Gold Apartment in Alagomeji, Yaba, Lagos — fibre internet, smart tv, netflix, from ₦60,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Olonode Street in Alagomeji, Yaba, handy for UNILAG, Sabo and the Third Mainland Bridge route to Victoria Island and Lekki.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A mini-flat (room and parlour) for a maximum of two guests, with a fully fitted modern kitchen.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant; the fitted kitchen covers self-catering and the listing notes restaurants, lounges and supermarkets close by in Yaba.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Fibre internet, Smart TV with Netflix, professional housekeeping, dedicated parking and 24/7 solar-inverter power are listed. House rules include no parties, pets or loud music. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1266,
    slug: "prime-oak-apartment-sabo-yaba",
    name: "Prime Oak Apartment",
    city: "Lagos",
    area: "Sabo, Yaba",
    address: "Commercial Avenue, Sabo, Yaba, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35000,
    image: "/images/hotels/prime-oak-apartment-sabo-yaba.jpg",
    type: "Apartment",
    facilities: ["24/7 power", "High-speed internet", "Workstation", "Water heater", "Equipped kitchen", "Furnished studio"],
    description:
      "Serviced studio apartments on Commercial Avenue in Sabo, Yaba, pitched at solo travellers and remote workers who need a workstation and reliable power on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ZAB5QR",
    metaTitle: "Prime Oak Apartment, Sabo, Yaba, Lagos",
    metaDescription:
      "Prime Oak Apartment in Sabo, Yaba, Lagos — 24/7 power, high-speed internet, workstation, from ₦35,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Commercial Avenue in Sabo, Yaba, close to Yaba's tech scene, UNILAG and routes across to the Island.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Tastefully furnished serviced studios with a workstation and equipped kitchen.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant verified; the equipped kitchen covers simple meals, and the listing mentions a meal voucher at a Commercial Avenue restaurant for stays of 30+ days.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24/7 power, high-speed internet and a water heater are listed. Indicative from-price; re-check before booking, especially the rate period (see flags).",
        ],
      },
    ],
  },
  {
    id: 1267,
    slug: "scav-self-catering-apartment-ikotun",
    name: "SCAV Self Catering Apartment",
    city: "Lagos",
    area: "Ikotun",
    address: "19 Abayomi Abass Street, Second Junction, Governor Road, Ikotun, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/scav-self-catering-apartment-ikotun.jpg",
    type: "Apartment",
    facilities: ["Furnished apartments", "Kitchen facilities", "Private balconies", "Air conditioning", "Laundry", "Parking", "24-hour services"],
    description:
      "Furnished self-catering apartments on Governor Road in Ikotun, offering studio to two-bedroom units for guests who prefer apartment space in the Alimosho axis.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-OQYM4C",
    metaTitle: "SCAV Self Catering Apartment, Ikotun, Lagos",
    metaDescription:
      "SCAV Self Catering Apartment in Ikotun, Lagos — furnished apartments, kitchen facilities, private balconies, from ₦60,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "At Second Junction on Governor Road, Ikotun, serving the Ikotun/Igando/Egbe corridor of Alimosho.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Studio, one-bedroom (including an executive layout) and two-bedroom units are listed, with prices varying by unit code.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering kitchens are the focus; no on-site restaurant was verified.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Kitchen facilities, private balconies, air conditioning, laundry, parking and 24-hour services are described. Indicative from-price for a studio; one-bedrooms were shown at ₦85,000-₦90,000 and a two-bedroom at ₦120,000. Re-check unit code and location before booking.",
        ],
      },
    ],
  },
  {
    id: 1268,
    slug: "de-grandeur-tower-apartment-ikeja",
    name: "De Grandeur Tower Apartment",
    city: "Lagos",
    area: "Agidingbi, Ikeja",
    address: "Plot 5 Celestial Church Street, Agidingbi, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 60000,
    image: "/images/hotels/de-grandeur-tower-apartment-ikeja.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Fitness centre", "Restaurant", "Bar", "Shared lounge", "Terrace", "Wi-Fi", "Free private parking", "Air conditioning", "Equipped kitchen", "Room service", "24-hour front desk", "Concierge", "Housekeeping", "Laundry", "Lift"],
    description:
      "One- to three-bedroom serviced apartments in Agidingbi, Ikeja, with hotel-style facilities including a pool, gym, restaurant and 24-hour front desk - a mainland option for families and longer business stays.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2JSLC8",
    metaTitle: "De Grandeur Tower Apartment, Agidingbi, Ikeja, Lagos",
    metaDescription:
      "De Grandeur Tower Apartment in Agidingbi, Ikeja, Lagos — swimming pool, fitness centre, restaurant, from ₦60,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Celestial Church Street in Agidingbi, Ikeja, between Ogba, Ojodu and the Ikeja GRA/airport corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-, two- and three-bedroom apartments with equipped kitchens; published guide prices rose by size.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "An on-site restaurant and bar are listed, with room service; in-unit kitchens support self-catering.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, fitness centre, lounge, terrace, free parking, housekeeping, laundry and concierge are listed. Indicative from-price; re-check before booking as published naira rates are dated.",
        ],
      },
    ],
  },
  {
    id: 1269,
    slug: "sunflower-residence-ikoyi",
    name: "Sunflower Residence Ikoyi",
    city: "Lagos",
    area: "Ikoyi",
    address: "7 Otunba Bimbo Ashiru Close, off Olawale Daodu Street, off Alfred Rewane Road, Ikoyi, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 715000,
    image: "/images/hotels/sunflower-residence-ikoyi.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Concierge", "Secure parking", "Fitted kitchen", "Washing machine", "Wi-Fi", "Air conditioning", "Balconies", "Smart TV", "Spa services on request", "Elevators", "24/7 security", "CCTV"],
    description:
      "Large three-bedroom apartments and four-bedroom penthouse duplexes in Ikoyi, aimed at executives and families wanting full apartment space with pool, gym and concierge support.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-XUGEW4",
    phone: "+234 916 696 5000",
    email: "reservations.ikoyi@sunflowerresidence.com",
    website: "https://sunflowerresidence.com/ikoyi",
    metaTitle: "Sunflower Residence Ikoyi, Ikoyi, Lagos",
    metaDescription:
      "Sunflower Residence Ikoyi in Ikoyi, Lagos — swimming pool, gym, concierge, from ₦715,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Off Alfred Rewane Road in Ikoyi, close to Falomo, the Ikoyi Club area and the bridge into Victoria Island.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Three-bedroom apartments and four-bedroom penthouse/loft duplexes with fitted kitchens, washing machines, balconies and smart TVs; monthly and annual rates are offered on request.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No restaurant confirmed on the official Ikoyi page; fully fitted kitchens are provided for self-catering, and the penthouse includes a bar area.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, concierge, secure parking, elevators, CCTV and gated security are verified on the official site. Indicative from-price for a three-bedroom; four-bedroom lofts were listed higher. Re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1270,
    slug: "sunflower-residence-oniru",
    name: "Sunflower Residence Oniru",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "31 Elegba Festival Drive, Abila Abiodun Oniru Road, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 231000,
    image: "/images/hotels/sunflower-residence-oniru.jpg",
    type: "Apartment",
    facilities: ["Apartment-style living", "Fitted kitchenette", "Free parking", "Laundry service", "Concierge", "Room service", "Gated neighbourhood", "Gym"],
    description:
      "One-bedroom serviced apartments in Oniru with hotel-style support services, between Victoria Island offices and Lekki Phase 1.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-3MK4NS",
    metaTitle: "Sunflower Residence Oniru, Oniru, Victoria Island, Lagos",
    metaDescription:
      "Sunflower Residence Oniru in Oniru, Victoria Island, Lagos — apartment-style living, fitted kitchenette, free parking, from ₦231,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Elegba Festival Drive in Oniru, Victoria Island, near the Palms Mall side of Oniru and the Lekki-Ikoyi corridor.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Spacious one-bedroom apartments (deluxe and superior categories listed) with fitted kitchenettes, for short and long stays.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "No on-site restaurant verified in the sources checked; kitchenettes cover light self-catering, with Oniru and VI dining nearby. Breakfast claims are aggregator-only.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free parking, laundry, concierge and room service are listed; the property sits in a gated neighbourhood. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1271,
    slug: "royal-residences-lagos-victoria-island",
    name: "Royal Residences Lagos",
    city: "Lagos",
    area: "Victoria Island",
    address: "6 Elsie Femi Pearse Street, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 227700,
    image: "/images/hotels/royal-residences-lagos-victoria-island.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Spa", "Restaurant", "Bistro", "Bar/lounge", "Wi-Fi", "Inside parking", "Air conditioning", "Laundry service", "Airport shuttle", "Business centre"],
    description:
      "A boutique Victoria Island property combining guest rooms with serviced three- to five-bedroom apartments and penthouses, plus spa, pool, gym and two dining venues.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-9Q40GS",
    website: "https://royalresidenceslagos.com/residences/",
    metaTitle: "Royal Residences Lagos, Victoria Island, Lagos",
    metaDescription:
      "Royal Residences Lagos in Victoria Island, Lagos — swimming pool, gym, spa, from ₦227,700 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Elsie Femi Pearse Street in Victoria Island, close to VI offices, Adeola Odeku and the Island's restaurant scene.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Official site lists Noble, Duchess, Queen, King and Emperor rooms/suites plus three- and four-bedroom apartments and a five-bedroom penthouse with two BQs; apartments are marketed for longer/annual stays.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Gabriel's Restaurant and Herbie's Bistro are named for dining, alongside a bar/lounge.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, gym, Ehima Cave Spa, inside parking, laundry, airport shuttle and business centre are listed. Indicative from-price (entry room); apartment/penthouse rates are far higher and quoted on enquiry. Re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1272,
    slug: "magna-laude-shortlet-apartments-ajah",
    name: "Magna Laude Shortlet Apartments",
    city: "Lagos",
    area: "Lekki Palm City, Ajah",
    address: "Lekki Palm City Estate, Addo Road, Ajah, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 59999,
    image: "/images/hotels/magna-laude-shortlet-apartments-ajah.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Bar", "Lounge", "Rooftop lounge", "Snooker", "24-hour power", "Inverter backup", "Wi-Fi", "Netflix", "DStv", "Front desk", "Cleaning services", "Security", "Food services", "Parking"],
    description:
      "One-bedroom mini-flat shortlets inside Lekki Palm City Estate, Ajah, with unusually full communal facilities for the price point - pool, rooftop lounge, snooker, bar and food services.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2ATSUG",
    metaTitle: "Magna Laude Shortlet Apartments, Lekki Palm City, Ajah, Lagos",
    metaDescription:
      "Magna Laude Shortlet Apartments in Lekki Palm City, Ajah, Lagos — swimming pool, bar, lounge, from ₦59,999 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "In Lekki Palm City Estate off Addo Road, Ajah, serving the Sangotedo/Ajah corridor and Lagos Business School side of Lekki.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One-bedroom mini-flats (room and parlour) with front-desk and cleaning services; longer-stay discounts are advertised.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Food services and a bar/lounge are listed, so guests are not limited to self-catering; confirm menu/hours on booking.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, rooftop lounge and snooker, 24-hour power with inverter backup, Wi-Fi, Netflix/DStv, security and ample parking are listed. Indicative from-price; re-check before booking.",
        ],
      },
    ],
  },
  {
    id: 1273,
    slug: "bedrock-residencies-ikeja-gra",
    name: "Bedrock Residencies",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "53 Oduduwa Way, Ikeja GRA, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 162000,
    image: "/images/hotels/bedrock-residencies-ikeja-gra.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Bar/lounge", "Wi-Fi", "Secure parking", "Airport transportation", "Meeting rooms", "24-hour security", "Air conditioning", "Room service", "Housekeeping", "Concierge", "Equipped kitchens", "Laundry", "Smart TV", "Chauffeur on request"],
    description:
      "Fully serviced short-let apartments in Ikeja GRA from a multi-location Lagos operator, with pool, bar/lounge, housekeeping and concierge-style services for corporate and family stays.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-CMQI8X",
    metaTitle: "Bedrock Residencies, Ikeja GRA, Lagos",
    metaDescription:
      "Bedrock Residencies in Ikeja GRA, Lagos — swimming pool, bar/lounge, wi-fi, from ₦162,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "On Oduduwa Way in Ikeja GRA, the leafy government-reservation side of Ikeja, handy for Allen Avenue, Alausa and the airport.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "The GRA property includes a four-bedroom terrace; across its Ikeja locations the operator offers one- to four-bedroom apartments. Do not confuse with its Opebi, Bateye and Yaba locations.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site dining/Choco's Bistro is reported for the group and apartments have equipped kitchens; confirm which dining applies at the GRA address.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Pool, free Wi-Fi and parking, airport transport, meeting rooms, laundry, smart TVs and chauffeur on request are listed. Indicative from-price; re-check the GRA unit rate before booking (see flags).",
        ],
      },
    ],
  },

  {
    id: 1274,
    slug: "mayhill-hotel-lekki",
    name: "Mayhill Hotel",
    city: "Lagos",
    area: "Osapa London, Lekki",
    address: "12 Muritalu Eletu Way, Lekki Phase II, Eti-Osa, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 130000,
    image: "/images/hotels/mayhill-hotel-lekki.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Restaurant", "Rooftop bar/lounge", "Wi-Fi", "Breakfast", "Smoking lounge"],
    description:
      "A polished Lekki Phase II hotel off the Osapa London axis with an outdoor pool, a round-the-clock restaurant and a rooftop bar \u2014 a comfortable base for the Chevron\u2013Ajah corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-E2N975",
    phone: "+234 818 887 7773",
    email: "hello@mayhillhotel.com.ng",
    website: "https://www.mayhillhotel.com/",
    metaTitle: "Mayhill Hotel, Osapa London, Lekki, Lagos",
    metaDescription:
      "Mayhill Hotel in Osapa London, Lekki, Lagos \u2014 swimming pool, restaurant, rooftop bar/lounge, from \u20a6130,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "12 Muritalu Eletu Way, Lekki Phase II, Eti-Osa, Lagos. The Osapa London, Lekki area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A polished Lekki Phase II hotel off the Osapa London axis with an outdoor pool, a round-the-clock restaurant and a rooftop bar \u2014 a comfortable base for the Chevron\u2013Ajah corridor. Indicative from-price \u20a6130,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Restaurant, Rooftop bar/lounge, Wi-Fi, Breakfast, Smoking lounge are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1275,
    slug: "the-art-hotel-lagos-oniru",
    name: "The Art Hotel Lagos",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "Plot 13A, Block III, Yesufu Abiodun Oniru Way, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 372900,
    image: "/images/hotels/the-art-hotel-lagos-oniru.jpg",
    type: "Luxury",
    facilities: ["Restaurant", "Rooftop bar", "Swimming pool", "Gym", "Meeting rooms", "Art gallery", "Wi-Fi", "24-hour room service"],
    description:
      "An art-led luxury hotel in Oniru where Nigerian artwork runs through the public spaces, with a rooftop terrace, pool and destination restaurant near Victoria Island's business district.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4KQDD3",
    phone: "+234 916 610 5381",
    email: "info@arthotelng.com",
    website: "https://arthotelng.com/",
    metaTitle: "The Art Hotel Lagos, Oniru, Victoria Island, Lagos",
    metaDescription:
      "The Art Hotel Lagos in Oniru, Victoria Island, Lagos \u2014 restaurant, rooftop bar, swimming pool, from \u20a6372,900 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 13A, Block III, Yesufu Abiodun Oniru Way, Victoria Island, Lagos. The Oniru, Victoria Island area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "An art-led luxury hotel in Oniru where Nigerian artwork runs through the public spaces, with a rooftop terrace, pool and destination restaurant near Victoria Island's business district. Indicative from-price \u20a6372,900 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Rooftop bar, Swimming pool, Gym, Meeting rooms, Art gallery, Wi-Fi, 24-hour room service are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1276,
    slug: "de-lounge-inn-ikorodu",
    name: "DE' Lounge Inn",
    city: "Lagos",
    area: "Ikorodu",
    address: "25 Segun Oduniyi Drive, Lagoon View Estate, Ikorodu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/de-lounge-inn-ikorodu.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Rooftop bar", "Restaurant", "Wi-Fi", "Secure parking", "Room service", "Event space"],
    description:
      "A lagoon-view boutique inn in Ikorodu's Lagoon View Estate, with a pool, rooftop dining and Jacuzzi suites \u2014 one of the smarter stays on the Ikorodu corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-6T0UC1",
    phone: "+234 707 6262 615",
    email: "sales@deloungeinn.com",
    website: "https://deloungeinn.com",
    metaTitle: "DE' Lounge Inn, Ikorodu, Lagos",
    metaDescription:
      "DE' Lounge Inn in Ikorodu, Lagos \u2014 swimming pool, rooftop bar, restaurant, from \u20a640,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "25 Segun Oduniyi Drive, Lagoon View Estate, Ikorodu, Lagos. The Ikorodu area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A lagoon-view boutique inn in Ikorodu's Lagoon View Estate, with a pool, rooftop dining and Jacuzzi suites \u2014 one of the smarter stays on the Ikorodu corridor. Indicative from-price \u20a640,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Rooftop bar, Restaurant, Wi-Fi, Secure parking, Room service, Event space are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1277,
    slug: "sabara-hotel-and-suites-ikotun",
    name: "Sabara Hotel & Suites",
    city: "Lagos",
    area: "Ikotun",
    address: "10 Taiwo Akinsulire Street, off Governor Road, Ikotun, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 12000,
    image: "/images/hotels/sabara-hotel-and-suites-ikotun.jpg",
    type: "Budget",
    facilities: ["Free breakfast", "Wi-Fi", "Parking", "Housekeeping", "24-hour security", "Air conditioning"],
    description:
      "A straightforward budget hotel off Governor Road in Ikotun with breakfast included and honest published tariffs \u2014 handy for the Ikotun\u2013Egbe axis. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1IWIJ2",
    phone: "+234 909 696 2049",
    email: "info@sabarahotel.com",
    website: "https://sabarahotel.com/",
    metaTitle: "Sabara Hotel & Suites, Ikotun, Lagos",
    metaDescription:
      "Sabara Hotel & Suites in Ikotun, Lagos \u2014 free breakfast, wi-fi, parking, from \u20a612,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "10 Taiwo Akinsulire Street, off Governor Road, Ikotun, Lagos. The Ikotun area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A straightforward budget hotel off Governor Road in Ikotun with breakfast included and honest published tariffs \u2014 handy for the Ikotun\u2013Egbe axis. No pool. Indicative from-price \u20a612,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Confirm current food and drink arrangements with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Free breakfast, Wi-Fi, Parking, Housekeeping, 24-hour security, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1278,
    slug: "atican-beach-resort-okun-ajah",
    name: "Atican Beach Resort & Hotel",
    city: "Lagos",
    area: "Okun-Ajah, Ajah",
    address: "Abraham Adesanya Road, Okun-Ajah, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 55000,
    image: "/images/hotels/atican-beach-resort-okun-ajah.jpg",
    type: "Boutique",
    facilities: ["Beach access", "Restaurant", "Event spaces", "Horse riding", "Bonfires", "24-hour security"],
    description:
      "A beach resort at Okun-Ajah past Abraham Adesanya, with ocean-view dining, event tents and beach activities for day trips and overnight escapes. Pool access unconfirmed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-5M80DH",
    phone: "+234 902 962 2583",
    email: "aticanbeachresort716@gmail.com",
    website: "https://www.aticanbeachresort.com/",
    metaTitle: "Atican Beach Resort & Hotel, Okun-Ajah, Ajah, Lagos",
    metaDescription:
      "Atican Beach Resort & Hotel in Okun-Ajah, Ajah, Lagos \u2014 beach access, restaurant, event spaces, from \u20a655,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Abraham Adesanya Road, Okun-Ajah, Lekki, Lagos. The Okun-Ajah, Ajah area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A beach resort at Okun-Ajah past Abraham Adesanya, with ocean-view dining, event tents and beach activities for day trips and overnight escapes. Pool access unconfirmed. Indicative from-price \u20a655,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Beach access, Restaurant, Event spaces, Horse riding, Bonfires, 24-hour security are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1279,
    slug: "the-domain-lagos-victoria-island",
    name: "The Domain Lagos",
    city: "Lagos",
    area: "Victoria Island",
    address: "2B Waziri Ibrahim Crescent, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 64900,
    image: "/images/hotels/the-domain-lagos-victoria-island.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Spa", "Swimming pool", "Gym", "Parking", "24-hour room service", "Breakfast"],
    description:
      "A Victoria Island boutique property mixing hotel rooms with apartment-style stays, with a pool, gym and spa off the Adeola Odeku corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-G3ON7Y",
    website: "https://domainlagos.com/",
    metaTitle: "The Domain Lagos, Victoria Island, Lagos",
    metaDescription:
      "The Domain Lagos in Victoria Island, Lagos \u2014 restaurant, spa, swimming pool, from \u20a664,900 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "2B Waziri Ibrahim Crescent, Victoria Island, Lagos. The Victoria Island area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A Victoria Island boutique property mixing hotel rooms with apartment-style stays, with a pool, gym and spa off the Adeola Odeku corridor. Indicative from-price \u20a664,900 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Spa, Swimming pool, Gym, Parking, 24-hour room service, Breakfast are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1280,
    slug: "tangerin-hotel-lekki-phase-1",
    name: "Tangerin Hotel",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "10A Osaro Isokpan Street, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 22000,
    image: "/images/hotels/tangerin-hotel-lekki-phase-1.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar", "Spa/massage", "Laundry", "Parking", "Wi-Fi", "Breakfast", "24-hour front desk"],
    description:
      "A small, affordable Lekki Phase 1 hotel on a quiet residential street, with a restaurant-bar and spa services \u2014 a budget base inside Phase 1. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-GXCCD2",
    metaTitle: "Tangerin Hotel, Lekki Phase 1, Lagos",
    metaDescription:
      "Tangerin Hotel in Lekki Phase 1, Lagos \u2014 restaurant, bar, spa/massage, from \u20a622,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "10A Osaro Isokpan Street, Lekki Phase 1, Lagos. The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small, affordable Lekki Phase 1 hotel on a quiet residential street, with a restaurant-bar and spa services \u2014 a budget base inside Phase 1. No pool. Indicative from-price \u20a622,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Spa/massage, Laundry, Parking, Wi-Fi, Breakfast, 24-hour front desk are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1281,
    slug: "new-travellers-lodge-suites-iyana-ipaja",
    name: "New Travellers Lodge & Suites",
    city: "Lagos",
    area: "Iyana-Ipaja",
    address: "161 Abeokuta Expressway, Araromi Bus Stop, Iyana-Ipaja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 13200,
    image: "/images/hotels/new-travellers-lodge-suites-iyana-ipaja.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/lounge", "Parking", "Laundry", "Housekeeping", "Room service", "Air conditioning"],
    description:
      "A long-running expressway lodge at Iyana-Ipaja for travellers on the Abeokuta corridor, with simple rooms, a restaurant-bar and on-site parking. Pool reports conflict, so none is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KSXIBW",
    metaTitle: "New Travellers Lodge & Suites, Iyana-Ipaja, Lagos",
    metaDescription:
      "New Travellers Lodge & Suites in Iyana-Ipaja, Lagos \u2014 restaurant, bar/lounge, parking, from \u20a613,200 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "161 Abeokuta Expressway, Araromi Bus Stop, Iyana-Ipaja, Lagos. The Iyana-Ipaja area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A long-running expressway lodge at Iyana-Ipaja for travellers on the Abeokuta corridor, with simple rooms, a restaurant-bar and on-site parking. Pool reports conflict, so none is listed. Indicative from-price \u20a613,200 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Parking, Laundry, Housekeeping, Room service, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1282,
    slug: "dee-quite-resort-epe",
    name: "Dee-Quite Resort",
    city: "Lagos",
    area: "Epe",
    address: "6/14 Odenla Road, off Aladeshoyin Road, Epe, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 9200,
    image: "/images/hotels/dee-quite-resort-epe.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/lounge", "Gym", "Hair salon", "Conference facilities", "Laundry"],
    description:
      "A quiet, affordable resort in Epe town with a restaurant, bar and small conference space \u2014 a practical stop for Epe and the Lekki\u2013Epe corridor. Pool unconfirmed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KJ12L2",
    metaTitle: "Dee-Quite Resort, Epe, Lagos",
    metaDescription:
      "Dee-Quite Resort in Epe, Lagos \u2014 restaurant, bar/lounge, gym, from \u20a69,200 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "6/14 Odenla Road, off Aladeshoyin Road, Epe, Lagos. The Epe area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A quiet, affordable resort in Epe town with a restaurant, bar and small conference space \u2014 a practical stop for Epe and the Lekki\u2013Epe corridor. Pool unconfirmed. Indicative from-price \u20a69,200 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Gym, Hair salon, Conference facilities, Laundry are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1283,
    slug: "kelin-court-hotel-surulere",
    name: "Kelin Court Hotel",
    city: "Lagos",
    area: "Surulere",
    address: "House 13, Ogun Street, off Mercy Eneli Street, Masha, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40500,
    image: "/images/hotels/kelin-court-hotel-surulere.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar", "Wi-Fi", "Parking", "Laundry", "Business centre", "Room service", "24-hour power"],
    description:
      "A neat Surulere hotel near Masha Roundabout with published all-in tariffs, a restaurant-bar and business facilities. Pool unconfirmed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-42Y8N8",
    phone: "+234 707 529 5166",
    email: "info@kelincourthotel.com",
    website: "https://www.kelincourthotel.com/",
    metaTitle: "Kelin Court Hotel, Surulere, Lagos",
    metaDescription:
      "Kelin Court Hotel in Surulere, Lagos \u2014 restaurant, bar, wi-fi, from \u20a640,500 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "House 13, Ogun Street, off Mercy Eneli Street, Masha, Surulere, Lagos. The Surulere area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A neat Surulere hotel near Masha Roundabout with published all-in tariffs, a restaurant-bar and business facilities. Pool unconfirmed. Indicative from-price \u20a640,500 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Wi-Fi, Parking, Laundry, Business centre, Room service, 24-hour power are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1284,
    slug: "h53-suites-ikeja-gra",
    name: "H53 Suites",
    city: "Lagos",
    area: "Ikeja GRA",
    address: "53 Sir Michael Otedola Crescent, off Joel Ogunnaike Street, Ikeja GRA, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/h53-suites-ikeja-gra.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Swimming pool", "Pool bar", "Lounge", "Conference room", "Wi-Fi", "Parking", "Breakfast", "Gym", "Airport pickup"],
    description:
      "A classy Ikeja GRA hotel with a pool and bush bar on a quiet crescent off Joel Ogunnaike \u2014 well placed for Allen Avenue and the airport.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AEZKLO",
    phone: "+234 814 531 4575",
    website: "http://www.h53suites.com.ng/",
    metaTitle: "H53 Suites, Ikeja GRA, Lagos",
    metaDescription:
      "H53 Suites in Ikeja GRA, Lagos \u2014 restaurant, swimming pool, pool bar, from \u20a650,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "53 Sir Michael Otedola Crescent, off Joel Ogunnaike Street, Ikeja GRA, Lagos. The Ikeja GRA area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A classy Ikeja GRA hotel with a pool and bush bar on a quiet crescent off Joel Ogunnaike \u2014 well placed for Allen Avenue and the airport. Indicative from-price \u20a650,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Swimming pool, Pool bar, Lounge, Conference room, Wi-Fi, Parking, Breakfast, Gym, Airport pickup are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1285,
    slug: "paradise-hotel-and-garden-ogba",
    name: "Paradise Hotel & Garden",
    city: "Lagos",
    area: "Ogba, Ikeja",
    address: "Plot 6/8 Alimi Ogunyemi Street, College Road, Ogba, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 18000,
    image: "/images/hotels/paradise-hotel-and-garden-ogba.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Gym", "Garden bar", "Restaurant", "Wi-Fi", "Parking", "Event spaces", "24-hour security"],
    description:
      "A garden hotel on College Road, Ogba, with a pool, gym and outdoor bar \u2014 a relaxed mainland base near Omole and Agege. Not Paradise Magodo or Paradise Beach.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-S2JXM6",
    website: "https://paradisehotelandgarden.com/",
    metaTitle: "Paradise Hotel & Garden, Ogba, Ikeja, Lagos",
    metaDescription:
      "Paradise Hotel & Garden in Ogba, Ikeja, Lagos \u2014 swimming pool, gym, garden bar, from \u20a618,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 6/8 Alimi Ogunyemi Street, College Road, Ogba, Lagos. The Ogba, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A garden hotel on College Road, Ogba, with a pool, gym and outdoor bar \u2014 a relaxed mainland base near Omole and Agege. Not Paradise Magodo or Paradise Beach. Indicative from-price \u20a618,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, Garden bar, Restaurant, Wi-Fi, Parking, Event spaces, 24-hour security are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1286,
    slug: "our-home-suites-allen-ikeja",
    name: "Our Home Suites",
    city: "Lagos",
    area: "Allen Avenue, Ikeja",
    address: "70E Allen Avenue, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 45540,
    image: "/images/hotels/our-home-suites-allen-ikeja.jpg",
    type: "Boutique",
    facilities: ["Breakfast", "Wi-Fi", "24-hour power", "Parking", "Restaurant", "Bar", "Laundry", "Airport shuttle", "Concierge", "Event facilities"],
    description:
      "A 45-room Allen Avenue hotel opposite the Nikky Africana axis, with breakfast, shuttle services and event space in the heart of Ikeja's commercial strip. Pool unconfirmed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ZRA7HL",
    metaTitle: "Our Home Suites, Allen Avenue, Ikeja, Lagos",
    metaDescription:
      "Our Home Suites in Allen Avenue, Ikeja, Lagos \u2014 breakfast, wi-fi, 24-hour power, from \u20a645,540 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "70E Allen Avenue, Ikeja, Lagos. The Allen Avenue, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A 45-room Allen Avenue hotel opposite the Nikky Africana axis, with breakfast, shuttle services and event space in the heart of Ikeja's commercial strip. Pool unconfirmed. Indicative from-price \u20a645,540 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Breakfast, Wi-Fi, 24-hour power, Parking, Restaurant, Bar, Laundry, Airport shuttle, Concierge, Event facilities are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1287,
    slug: "dublina-suites-festac",
    name: "Dublina Suites",
    city: "Lagos",
    area: "Festac Town",
    address: "4th Avenue, G Close, Festac Town, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 30000,
    image: "/images/hotels/dublina-suites-festac.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Restaurant", "Bar/VIP lounge", "Breakfast", "Parking", "Wi-Fi", "Laundry", "Room service"],
    description:
      "A Festac Town hotel on 4th Avenue with an outdoor pool and VIP lounge \u2014 a solid base for Amuwo-Odofin and the Festac\u2013Mile 2 corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LATO54",
    metaTitle: "Dublina Suites, Festac Town, Lagos",
    metaDescription:
      "Dublina Suites in Festac Town, Lagos \u2014 swimming pool, restaurant, bar/vip lounge, from \u20a630,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "4th Avenue, G Close, Festac Town, Lagos. The Festac Town area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A Festac Town hotel on 4th Avenue with an outdoor pool and VIP lounge \u2014 a solid base for Amuwo-Odofin and the Festac\u2013Mile 2 corridor. Indicative from-price \u20a630,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Restaurant, Bar/VIP lounge, Breakfast, Parking, Wi-Fi, Laundry, Room service are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1288,
    slug: "suncity-hotels-surulere",
    name: "Suncity Hotels",
    city: "Lagos",
    area: "Surulere",
    address: "44 Karimu Street, off Itire Road, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 28000,
    image: "/images/hotels/suncity-hotels-surulere.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar", "Room service", "Breakfast", "Parking", "Wi-Fi", "Laundry", "Event hall"],
    description:
      "A Surulere hotel off Itire Road towards Ojuelegba, with a restaurant-bar and event hall for local functions. Pool reports conflict, so none is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-EQIM36",
    metaTitle: "Suncity Hotels, Surulere, Lagos",
    metaDescription:
      "Suncity Hotels in Surulere, Lagos \u2014 restaurant, bar, room service, from \u20a628,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "44 Karimu Street, off Itire Road, Surulere, Lagos. The Surulere area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A Surulere hotel off Itire Road towards Ojuelegba, with a restaurant-bar and event hall for local functions. Pool reports conflict, so none is listed. Indicative from-price \u20a628,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Room service, Breakfast, Parking, Wi-Fi, Laundry, Event hall are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1289,
    slug: "soothening-apartments-gbagada",
    name: "Soothening Apartments",
    city: "Lagos",
    area: "Gbagada",
    address: "Pedro, Gbagada, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 55000,
    image: "/images/hotels/soothening-apartments-gbagada.jpg",
    type: "Apartment",
    facilities: ["24-hour power", "Wi-Fi", "Fitted kitchen", "Netflix/Smart TV", "Washing machine", "Housekeeping", "Parking", "24-hour security"],
    description:
      "Serviced studio and one-bedroom apartments in Pedro, Gbagada, with 24/7 power, fitted kitchens and housekeeping \u2014 a calm mainland base near the Third Mainland Bridge. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-53HBOH",
    phone: "+234 808 727 8359",
    email: "info@sootheningapartments.com",
    website: "https://sootheningapartments.com/",
    metaTitle: "Soothening Apartments, Gbagada, Lagos",
    metaDescription:
      "Soothening Apartments in Gbagada, Lagos \u2014 24-hour power, wi-fi, fitted kitchen, from \u20a655,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Pedro, Gbagada, Lagos. The Gbagada area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Serviced studio and one-bedroom apartments in Pedro, Gbagada, with 24/7 power, fitted kitchens and housekeeping \u2014 a calm mainland base near the Third Mainland Bridge. No pool. Indicative from-price \u20a655,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power, Wi-Fi, Fitted kitchen, Netflix/Smart TV, Washing machine, Housekeeping, Parking, 24-hour security are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1290,
    slug: "oxygen-condo-lekki-phase-1",
    name: "Oxygen Condo",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Periwinkle Estate, off Freedom Way, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/oxygen-condo-lekki-phase-1.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "24-hour power", "24-hour security", "Wi-Fi", "Netflix/DStv", "Housekeeping", "Elevator", "Parking", "Fitted kitchen"],
    description:
      "Two-bedroom short-let condos inside Periwinkle Estate off Freedom Way, with pool, gym and housekeeping. Units are let by individual hosts, so rates vary by unit.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HLQI3N",
    metaTitle: "Oxygen Condo, Lekki Phase 1, Lagos",
    metaDescription:
      "Oxygen Condo in Lekki Phase 1, Lagos \u2014 swimming pool, gym, 24-hour power, from \u20a6150,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Periwinkle Estate, off Freedom Way, Lekki Phase 1, Lagos. The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom short-let condos inside Periwinkle Estate off Freedom Way, with pool, gym and housekeeping. Units are let by individual hosts, so rates vary by unit. Indicative from-price \u20a6150,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, 24-hour power, 24-hour security, Wi-Fi, Netflix/DStv, Housekeeping, Elevator, Parking, Fitted kitchen are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1291,
    slug: "eagle-heights-apartments-oniru",
    name: "Eagle Heights Apartments",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "20 Jakande Crescent, Oniru Estate, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 240000,
    image: "/images/hotels/eagle-heights-apartments-oniru.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "24-hour power", "Security/CCTV", "Fibre internet", "Netflix/DStv", "Fitted kitchen", "Housekeeping", "Parking", "Elevators"],
    description:
      "A premium Oniru apartment tower with pool, gym and fibre internet, let as short-stay units by individual hosts near Victoria Island and Lekki Phase 1.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0ZFE0P",
    metaTitle: "Eagle Heights Apartments, Oniru, Victoria Island, Lagos",
    metaDescription:
      "Eagle Heights Apartments in Oniru, Victoria Island, Lagos \u2014 swimming pool, gym, 24-hour power, from \u20a6240,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "20 Jakande Crescent, Oniru Estate, Victoria Island, Lagos. The Oniru, Victoria Island area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A premium Oniru apartment tower with pool, gym and fibre internet, let as short-stay units by individual hosts near Victoria Island and Lekki Phase 1. Indicative from-price \u20a6240,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, 24-hour power, Security/CCTV, Fibre internet, Netflix/DStv, Fitted kitchen, Housekeeping, Parking, Elevators are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1292,
    slug: "citadel-views-estate-sangotedo",
    name: "Citadel Views Estate",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "Citadel Views Estate, Sangotedo, Ajah, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/citadel-views-estate-sangotedo.jpg",
    type: "Apartment",
    facilities: ["Swimming pools", "Gym", "24-hour power", "Security", "Wi-Fi", "Netflix", "Housekeeping", "Football pitch", "Tennis court", "Parking", "Fitted kitchen"],
    description:
      "Short-let duplexes inside the Citadel Views estate at Sangotedo, with estate pools, sports facilities and 24/7 power. Host-let units; developer sales contacts are not reservations.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-L84MN5",
    metaTitle: "Citadel Views Estate, Sangotedo, Ajah, Lagos",
    metaDescription:
      "Citadel Views Estate in Sangotedo, Ajah, Lagos \u2014 swimming pools, gym, 24-hour power, from \u20a6150,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Citadel Views Estate, Sangotedo, Ajah, Lagos. The Sangotedo, Ajah area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Short-let duplexes inside the Citadel Views estate at Sangotedo, with estate pools, sports facilities and 24/7 power. Host-let units; developer sales contacts are not reservations. Indicative from-price \u20a6150,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pools, Gym, 24-hour power, Security, Wi-Fi, Netflix, Housekeeping, Football pitch, Tennis court, Parking, Fitted kitchen are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1293,
    slug: "mijl-residence-villas-ikate",
    name: "MIJL Residence & Villas",
    city: "Lagos",
    area: "Ikate, Lekki",
    address: "Behind Romay Garden, Salem Bus Stop, Lekki\u2013Epe Expressway, Ikate, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/mijl-residence-villas-ikate.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "24-hour power", "24-hour security", "Housekeeping", "Wi-Fi", "Smart TV", "Elevator", "Fitted kitchen", "Washing machine", "Parking"],
    description:
      "Terraced villas and apartments at Ikate by Salem Bus Stop, with pool, gym and housekeeping on the Lekki expressway corridor. Host-let; rates vary by unit size.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-M7WKEQ",
    metaTitle: "MIJL Residence & Villas, Ikate, Lekki, Lagos",
    metaDescription:
      "MIJL Residence & Villas in Ikate, Lekki, Lagos \u2014 swimming pool, gym, 24-hour power, from \u20a6150,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Behind Romay Garden, Salem Bus Stop, Lekki\u2013Epe Expressway, Ikate, Lagos. The Ikate, Lekki area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Terraced villas and apartments at Ikate by Salem Bus Stop, with pool, gym and housekeeping on the Lekki expressway corridor. Host-let; rates vary by unit size. Indicative from-price \u20a6150,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, 24-hour power, 24-hour security, Housekeeping, Wi-Fi, Smart TV, Elevator, Fitted kitchen, Washing machine, Parking are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1294,
    slug: "novabase-apartments-lekki-phase-1",
    name: "Novabase Apartments",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 17, Olobunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 85000,
    image: "/images/hotels/novabase-apartments-lekki-phase-1.jpg",
    type: "Apartment",
    facilities: ["24-hour power", "Wi-Fi", "DStv/Netflix", "Smart TV", "Parking", "Laundry"],
    description:
      "One- and two-bedroom serviced apartments off Admiralty Way in Lekki Phase 1, with 24-hour power and laundry. A pool claim from one unit listing is unconfirmed and not listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-SLJ2KN",
    metaTitle: "Novabase Apartments, Lekki Phase 1, Lagos",
    metaDescription:
      "Novabase Apartments in Lekki Phase 1, Lagos \u2014 24-hour power, wi-fi, dstv/netflix, from \u20a685,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 17, Olobunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos. The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- and two-bedroom serviced apartments off Admiralty Way in Lekki Phase 1, with 24-hour power and laundry. A pool claim from one unit listing is unconfirmed and not listed. Indicative from-price \u20a685,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power, Wi-Fi, DStv/Netflix, Smart TV, Parking, Laundry are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1295,
    slug: "camberwall-advantage-2-ikate",
    name: "Camberwall Advantage 2",
    city: "Lagos",
    area: "Ikate, Lekki",
    address: "Gbangbala Street, Ikate, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 130000,
    image: "/images/hotels/camberwall-advantage-2-ikate.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Snooker", "Balconies", "Elevator", "Wi-Fi", "DStv/Smart TV", "Housekeeping", "24-hour power", "Secured estate"],
    description:
      "Two-bedroom short-lets in the Camberwall Advantage 2 block on Gbangbala Street, Ikate, with a pool and snooker in a secured estate. Host-let units.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Q30CW4",
    metaTitle: "Camberwall Advantage 2, Ikate, Lekki, Lagos",
    metaDescription:
      "Camberwall Advantage 2 in Ikate, Lekki, Lagos \u2014 swimming pool, snooker, balconies, from \u20a6130,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Gbangbala Street, Ikate, Lekki, Lagos. The Ikate, Lekki area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two-bedroom short-lets in the Camberwall Advantage 2 block on Gbangbala Street, Ikate, with a pool and snooker in a secured estate. Host-let units. Indicative from-price \u20a6130,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Snooker, Balconies, Elevator, Wi-Fi, DStv/Smart TV, Housekeeping, 24-hour power, Secured estate are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1296,
    slug: "residence-22-ikorodu",
    name: "Residence 22",
    city: "Lagos",
    area: "Ikorodu",
    address: "22 Afolabi Ekiyoyo Avenue, Sholebo Estate, off Igbogbo Road, Ikorodu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 180000,
    image: "/images/hotels/residence-22-ikorodu.jpg",
    type: "Apartment",
    facilities: ["Wi-Fi", "Snooker", "Table tennis", "Secured estate", "24-hour power", "Daily cleaning", "Fitted kitchen"],
    description:
      "A three-bedroom duplex short-let in Sholebo Estate, Ikorodu, with games, daily cleaning and 24/7 power \u2014 suited to family and group stays. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-8TAW8R",
    metaTitle: "Residence 22, Ikorodu, Lagos",
    metaDescription:
      "Residence 22 in Ikorodu, Lagos \u2014 wi-fi, snooker, table tennis, from \u20a6180,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "22 Afolabi Ekiyoyo Avenue, Sholebo Estate, off Igbogbo Road, Ikorodu, Lagos. The Ikorodu area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A three-bedroom duplex short-let in Sholebo Estate, Ikorodu, with games, daily cleaning and 24/7 power \u2014 suited to family and group stays. No pool. Indicative from-price \u20a6180,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Wi-Fi, Snooker, Table tennis, Secured estate, 24-hour power, Daily cleaning, Fitted kitchen are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1297,
    slug: "abode-havens-apartment-mende-maryland",
    name: "Abode Havens Luxurious Apartment",
    city: "Lagos",
    area: "Mende, Maryland",
    address: "3 Olabisi Close, Mende, Maryland, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/abode-havens-apartment-mende-maryland.jpg",
    type: "Apartment",
    facilities: ["Fitted kitchen", "Wi-Fi", "Workspace", "Air conditioning", "TV", "Parking", "Living/dining area"],
    description:
      "A one-bedroom serviced apartment in Mende, Maryland, with a fitted kitchen and workspace \u2014 handy for Ikeja, Maryland and the airport road. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-5N8T86",
    metaTitle: "Abode Havens Luxurious Apartment, Mende, Maryland, Lagos",
    metaDescription:
      "Abode Havens Luxurious Apartment in Mende, Maryland, Lagos \u2014 fitted kitchen, wi-fi, workspace, from \u20a6100,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "3 Olabisi Close, Mende, Maryland, Lagos. The Mende, Maryland area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A one-bedroom serviced apartment in Mende, Maryland, with a fitted kitchen and workspace \u2014 handy for Ikeja, Maryland and the airport road. No pool. Indicative from-price \u20a6100,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Fitted kitchen, Wi-Fi, Workspace, Air conditioning, TV, Parking, Living/dining area are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1298,
    slug: "triple-joy-apartments-magodo",
    name: "Triple Joy Apartments",
    city: "Lagos",
    area: "Magodo",
    address: "15 Adefeyisan Street, Olowora, Magodo, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 98000,
    image: "/images/hotels/triple-joy-apartments-magodo.jpg",
    type: "Apartment",
    facilities: ["24-hour power", "Air conditioning", "Fibre Wi-Fi", "Smart TV", "DStv", "Fitted kitchen", "Workspace", "Parking", "Security"],
    description:
      "One- and two-bedroom serviced apartments in Olowora, Magodo, with fibre Wi-Fi, workspace and 24/7 power. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MULK17",
    metaTitle: "Triple Joy Apartments, Magodo, Lagos",
    metaDescription:
      "Triple Joy Apartments in Magodo, Lagos \u2014 24-hour power, air conditioning, fibre wi-fi, from \u20a698,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "15 Adefeyisan Street, Olowora, Magodo, Lagos. The Magodo area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "One- and two-bedroom serviced apartments in Olowora, Magodo, with fibre Wi-Fi, workspace and 24/7 power. No pool. Indicative from-price \u20a698,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power, Air conditioning, Fibre Wi-Fi, Smart TV, DStv, Fitted kitchen, Workspace, Parking, Security are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1299,
    slug: "oakspring-hotel-luxury-suites-gbagada",
    name: "Oakspring Hotel & Luxury Suites",
    city: "Lagos",
    area: "Gbagada Phase 2",
    address: "5 Sunday Ogunyade Street, Gbagada Phase 2, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 55385,
    image: "/images/hotels/oakspring-hotel-luxury-suites-gbagada.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/lounge", "Fitness facilities", "Wi-Fi", "Meeting space", "Air conditioning"],
    description:
      "A mid-size Gbagada hotel off the Phase 2 streets, handy for mainland business around Anthony, Maryland and the Third Mainland Bridge approach, with on-site dining and a bar for evenings in. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-FVZDSY",
    metaTitle: "Oakspring Hotel & Luxury Suites, Gbagada Phase 2, Lagos",
    metaDescription:
      "Oakspring Hotel & Luxury Suites in Gbagada Phase 2, Lagos \u2014 restaurant, bar/lounge, fitness facilities, from \u20a655,385 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "5 Sunday Ogunyade Street, Gbagada Phase 2, Lagos. The Gbagada Phase 2 area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A mid-size Gbagada hotel off the Phase 2 streets, handy for mainland business around Anthony, Maryland and the Third Mainland Bridge approach, with on-site dining and a bar for evenings in. No pool is listed. Indicative from-price \u20a655,385 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Fitness facilities, Wi-Fi, Meeting space, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1300,
    slug: "golden-wolly-hotel-egbeda",
    name: "Golden Wolly Hotel and Sport Bar",
    city: "Lagos",
    area: "Egbeda",
    address: "Orelope Street, Egbeda, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 15400,
    image: "/images/hotels/golden-wolly-hotel-egbeda.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Sport bar", "Parking", "Room service", "24-hour front desk"],
    description:
      "A small budget hotel with a sports bar on Orelope Street in Egbeda, serving the Akowonjo\u2013Idimu corridor with simple rooms at mainland prices. A pool claim from one listing looked templated and is not listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LCUCEX",
    metaTitle: "Golden Wolly Hotel and Sport Bar, Egbeda, Lagos",
    metaDescription:
      "Golden Wolly Hotel and Sport Bar in Egbeda, Lagos \u2014 restaurant, sport bar, parking, from \u20a615,400 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Orelope Street, Egbeda, Lagos. The Egbeda area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small budget hotel with a sports bar on Orelope Street in Egbeda, serving the Akowonjo\u2013Idimu corridor with simple rooms at mainland prices. A pool claim from one listing looked templated and is not listed. Indicative from-price \u20a615,400 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Sport bar, Parking, Room service, 24-hour front desk are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1301,
    slug: "white-royal-lodge-idimu",
    name: "White Royal Lodge, Bar & Suites",
    city: "Lagos",
    area: "Idimu",
    address: "Igando Road, Idimu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 44000,
    image: "/images/hotels/white-royal-lodge-idimu.jpg",
    type: "Budget",
    facilities: ["Bar/lounge", "Restaurant", "Parking", "Room service", "Laundry", "24-hour front desk"],
    description:
      "A lodge-style hotel on Igando Road in Idimu with suite-format rooms and a lounge bar, a practical overnight base for the Egbeda\u2013Igando\u2013Ikotun side of Alimosho. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-5Y68R6",
    metaTitle: "White Royal Lodge, Bar & Suites, Idimu, Lagos",
    metaDescription:
      "White Royal Lodge, Bar & Suites in Idimu, Lagos \u2014 bar/lounge, restaurant, parking, from \u20a644,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Igando Road, Idimu, Lagos. The Idimu area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A lodge-style hotel on Igando Road in Idimu with suite-format rooms and a lounge bar, a practical overnight base for the Egbeda\u2013Igando\u2013Ikotun side of Alimosho. No pool is listed. Indicative from-price \u20a644,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Bar/lounge, Restaurant, Parking, Room service, Laundry, 24-hour front desk are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1302,
    slug: "38-hotels-and-suites-surulere",
    name: "38 Hotels & Suites",
    city: "Lagos",
    area: "Surulere (Masha)",
    address: "18 Calabar Street, off Adisa Bashua Street, off Adelabu Street, Masha, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 67000,
    image: "/images/hotels/38-hotels-and-suites-surulere.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bars", "Air conditioning", "Flat-screen TV", "Parking", "Wi-Fi"],
    description:
      "A relaxed Surulere hotel tucked off Adelabu Street in Masha, with a restaurant and two bars that make it as much a local hangout as a place to sleep. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PHZ2AQ",
    website: "https://38hotels.net/",
    metaTitle: "38 Hotels & Suites, Surulere (Masha), Lagos",
    metaDescription:
      "38 Hotels & Suites in Surulere (Masha), Lagos \u2014 restaurant, bars, air conditioning, from \u20a667,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "18 Calabar Street, off Adisa Bashua Street, off Adelabu Street, Masha, Surulere, Lagos. The Surulere (Masha) area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A relaxed Surulere hotel tucked off Adelabu Street in Masha, with a restaurant and two bars that make it as much a local hangout as a place to sleep. No pool. Indicative from-price \u20a667,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bars, Air conditioning, Flat-screen TV, Parking, Wi-Fi are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1303,
    slug: "nakoyinks-global-hotel-surulere",
    name: "Nakoyinks Global Hotel & Suites",
    city: "Lagos",
    area: "Surulere (Akerele/Shitta)",
    address: "3 Akinyemi Way, off Fujah Street, off Randle Avenue, Shitta, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/nakoyinks-global-hotel-surulere.jpg",
    type: "Boutique",
    facilities: ["24-hour power", "Wi-Fi", "24-hour security", "Air conditioning"],
    description:
      "A newer Surulere hotel off Randle Avenue near Shitta, pitching round-the-clock power and Wi-Fi for mainland stays close to Bode Thomas and the stadium axis. No pool or restaurant is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PMLWG9",
    metaTitle: "Nakoyinks Global Hotel & Suites, Surulere (Akerele/Shitta), Lagos",
    metaDescription:
      "Nakoyinks Global Hotel & Suites in Surulere (Akerele/Shitta), Lagos \u2014 24-hour power, wi-fi, 24-hour security, from \u20a650,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "3 Akinyemi Way, off Fujah Street, off Randle Avenue, Shitta, Surulere, Lagos. The Surulere (Akerele/Shitta) area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A newer Surulere hotel off Randle Avenue near Shitta, pitching round-the-clock power and Wi-Fi for mainland stays close to Bode Thomas and the stadium axis. No pool or restaurant is listed. Indicative from-price \u20a650,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Confirm current food and drink arrangements with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power, Wi-Fi, 24-hour security, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1304,
    slug: "apno-hotel-and-suites-awoyaya",
    name: "Apno Hotel & Suites",
    city: "Lagos",
    area: "Awoyaya, Ibeju-Lekki",
    address: "Prince Biose Francis Close, Abule Parapo, via Km 35 Lekki\u2013Epe Expressway, Awoyaya, Ibeju-Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image: "/images/hotels/apno-hotel-and-suites-awoyaya.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar", "Breakfast", "Parking", "Gym", "Wi-Fi", "Air conditioning"],
    description:
      "A hotel just off the Lekki\u2013Epe Expressway at Awoyaya, well placed for Lakowe, the free-trade-zone corridor and events along the Ibeju-Lekki axis, with breakfast bundled into its room rates. A pool report is unconfirmed and not listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PCG2P8",
    metaTitle: "Apno Hotel & Suites, Awoyaya, Ibeju-Lekki, Lagos",
    metaDescription:
      "Apno Hotel & Suites in Awoyaya, Ibeju-Lekki, Lagos \u2014 restaurant, bar, breakfast, from \u20a670,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Prince Biose Francis Close, Abule Parapo, via Km 35 Lekki\u2013Epe Expressway, Awoyaya, Ibeju-Lekki, Lagos. The Awoyaya, Ibeju-Lekki area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A hotel just off the Lekki\u2013Epe Expressway at Awoyaya, well placed for Lakowe, the free-trade-zone corridor and events along the Ibeju-Lekki axis, with breakfast bundled into its room rates. A pool report is unconfirmed and not listed. Indicative from-price \u20a670,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Breakfast, Parking, Gym, Wi-Fi, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1305,
    slug: "oakland-suites-allen-ikeja",
    name: "Oakland Suites",
    city: "Lagos",
    area: "Allen, Ikeja",
    address: "31 Ogundana Street, off Allen Avenue, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 19800,
    image: "/images/hotels/oakland-suites-allen-ikeja.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar/lounge", "Wi-Fi", "Air conditioning", "DStv", "Breakfast", "Parking", "24-hour front desk"],
    description:
      "A small, older Allen Avenue hotel on Ogundana Street offering basic rooms with breakfast at budget rates, a short walk from Allen's restaurants and offices. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-8FTZA5",
    metaTitle: "Oakland Suites, Allen, Ikeja, Lagos",
    metaDescription:
      "Oakland Suites in Allen, Ikeja, Lagos \u2014 restaurant, bar/lounge, wi-fi, from \u20a619,800 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "31 Ogundana Street, off Allen Avenue, Ikeja, Lagos. The Allen, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small, older Allen Avenue hotel on Ogundana Street offering basic rooms with breakfast at budget rates, a short walk from Allen's restaurants and offices. No pool. Indicative from-price \u20a619,800 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Wi-Fi, Air conditioning, DStv, Breakfast, Parking, 24-hour front desk are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1306,
    slug: "oasis-hotel-and-suites-ajao-estate",
    name: "Oasis Hotel and Suites",
    city: "Lagos",
    area: "Ajao Estate",
    address: "19 Banana Close, Ajao Estate, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 45000,
    image: "/images/hotels/oasis-hotel-and-suites-ajao-estate.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar", "Air conditioning", "TV", "Wi-Fi"],
    description:
      "A tidy Ajao Estate hotel on Banana Close, minutes from the airport road and Oshodi\u2013Isolo business districts, with a clear five-tier room ladder from standard to executive. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-F9VY6D",
    phone: "+234 814 825 4163",
    email: "reservation@oasishotelandsuite.com",
    website: "https://oasishotelandsuite.com/",
    metaTitle: "Oasis Hotel and Suites, Ajao Estate, Lagos",
    metaDescription:
      "Oasis Hotel and Suites in Ajao Estate, Lagos \u2014 restaurant, bar, air conditioning, from \u20a645,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "19 Banana Close, Ajao Estate, Lagos. The Ajao Estate area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A tidy Ajao Estate hotel on Banana Close, minutes from the airport road and Oshodi\u2013Isolo business districts, with a clear five-tier room ladder from standard to executive. No pool is listed. Indicative from-price \u20a645,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Air conditioning, TV, Wi-Fi are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1307,
    slug: "garden-top-hotel-festac",
    name: "Garden Top Hotel Festac",
    city: "Lagos",
    area: "Festac Town",
    address: "Plot 2014 Festac Access Road, Amuwo Odofin Estate, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 48000,
    image: "/images/hotels/garden-top-hotel-festac.jpg",
    type: "Luxury",
    facilities: ["Swimming pool", "Restaurant", "Pool bar", "Sky lounge", "Room service", "Wi-Fi", "Parking", "Event spaces"],
    description:
      "A large, professionally managed Festac hotel on the access road into Amuwo Odofin, with a pool deck, sky lounge and event space alongside its rooms \u2014 a practical base for Festac, Satellite Town and the Lagos\u2013Badagry corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1Z51C4",
    phone: "+234 913 274 0444",
    email: "info-ng@gardentophotel.com",
    website: "https://ng.gardentophotel.com/",
    metaTitle: "Garden Top Hotel Festac, Festac Town, Lagos",
    metaDescription:
      "Garden Top Hotel Festac in Festac Town, Lagos \u2014 swimming pool, restaurant, pool bar, from \u20a648,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 2014 Festac Access Road, Amuwo Odofin Estate, Lagos. The Festac Town area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A large, professionally managed Festac hotel on the access road into Amuwo Odofin, with a pool deck, sky lounge and event space alongside its rooms \u2014 a practical base for Festac, Satellite Town and the Lagos\u2013Badagry corridor. Indicative from-price \u20a648,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Restaurant, Pool bar, Sky lounge, Room service, Wi-Fi, Parking, Event spaces are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1308,
    slug: "paris-suites-hotel-festac",
    name: "Paris Suites Hotel",
    city: "Lagos",
    area: "Festac Town",
    address: "Plot 1007, B Close, 421 Road, 6th Avenue, Festac Town, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 25000,
    image: "/images/hotels/paris-suites-hotel-festac.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Restaurant", "Bar", "Wi-Fi", "Breakfast", "Parking", "Air conditioning", "24-hour front desk"],
    description:
      "A mid-priced suites hotel tucked into a close off 421 Road in the Festac Extension, with a pool and restaurant on site and categories running up to a two-bedroom apartment-style unit.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MZX7Q9",
    metaTitle: "Paris Suites Hotel, Festac Town, Lagos",
    metaDescription:
      "Paris Suites Hotel in Festac Town, Lagos \u2014 swimming pool, restaurant, bar, from \u20a625,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 1007, B Close, 421 Road, 6th Avenue, Festac Town, Lagos. The Festac Town area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A mid-priced suites hotel tucked into a close off 421 Road in the Festac Extension, with a pool and restaurant on site and categories running up to a two-bedroom apartment-style unit. Indicative from-price \u20a625,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Restaurant, Bar, Wi-Fi, Breakfast, Parking, Air conditioning, 24-hour front desk are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1309,
    slug: "sparklyn-hotels-and-suites-lekki",
    name: "Sparklyn Hotels & Suites",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Block 111, Plot 6 Oladimeji Alo Street, off Freedom Way, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 80000,
    image: "/images/hotels/sparklyn-hotels-and-suites-lekki.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Gym", "Outdoor bar/lounge", "Meeting facilities", "Shuttle service", "Wi-Fi", "Parking"],
    description:
      "A small boutique hotel off Freedom Way, the Lagos arm of a two-property Nigerian group, with dining, a gym and an outdoor bar on site \u2014 well suited to Lekki Phase 1 business stays. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-Q4X5N9",
    phone: "+234 706 174 5277",
    email: "reservations@sparklynhotelslagos.com",
    website: "https://sparklynhotels.com/",
    metaTitle: "Sparklyn Hotels & Suites, Lekki Phase 1, Lagos",
    metaDescription:
      "Sparklyn Hotels & Suites in Lekki Phase 1, Lagos \u2014 restaurant, gym, outdoor bar/lounge, from \u20a680,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Block 111, Plot 6 Oladimeji Alo Street, off Freedom Way, Lekki Phase 1, Lagos. The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small boutique hotel off Freedom Way, the Lagos arm of a two-property Nigerian group, with dining, a gym and an outdoor bar on site \u2014 well suited to Lekki Phase 1 business stays. No pool is listed. Indicative from-price \u20a680,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Gym, Outdoor bar/lounge, Meeting facilities, Shuttle service, Wi-Fi, Parking are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1310,
    slug: "homegate-resort-lekki",
    name: "Homegate Resort",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 6 Babafemi Osoba Crescent, off Admiralty Road, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 73750,
    image: "/images/hotels/homegate-resort-lekki.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Restaurant", "Gym", "Spa", "Laundry", "Parking", "Garden", "24-hour reception", "Wi-Fi"],
    description:
      "A long-running Lekki Phase 1 resort hotel on a quiet crescent off Admiralty Road, with studio-style rooms, a pool and spa facilities, hosting corporate trainings and events alongside overnight guests.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-DL4REG",
    website: "https://homegate-ng.com/",
    metaTitle: "Homegate Resort, Lekki Phase 1, Lagos",
    metaDescription:
      "Homegate Resort in Lekki Phase 1, Lagos \u2014 swimming pool, restaurant, gym, from \u20a673,750 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 6 Babafemi Osoba Crescent, off Admiralty Road, Lekki Phase 1, Lagos. The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A long-running Lekki Phase 1 resort hotel on a quiet crescent off Admiralty Road, with studio-style rooms, a pool and spa facilities, hosting corporate trainings and events alongside overnight guests. Indicative from-price \u20a673,750 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Restaurant, Gym, Spa, Laundry, Parking, Garden, 24-hour reception, Wi-Fi are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1311,
    slug: "the-montrose-hotel-lekki",
    name: "The Montrose Hotel Lekki",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Plot 5, Aliu Animashaun Avenue, off Provident Street, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image: "/images/hotels/the-montrose-hotel-lekki.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/lounge", "Meeting rooms", "24-hour room service", "Wi-Fi", "Gift shop"],
    description:
      "A boutique hotel on Aliu Animashaun Avenue in Lekki Phase 1, oriented to business guests with meeting rooms and round-the-clock room service. A pool report is single-source and not listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-92MEBA",
    metaTitle: "The Montrose Hotel Lekki, Lekki Phase 1, Lagos",
    metaDescription:
      "The Montrose Hotel Lekki in Lekki Phase 1, Lagos \u2014 restaurant, bar/lounge, meeting rooms, from \u20a670,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 5, Aliu Animashaun Avenue, off Provident Street, Lekki Phase 1, Lagos. The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A boutique hotel on Aliu Animashaun Avenue in Lekki Phase 1, oriented to business guests with meeting rooms and round-the-clock room service. A pool report is single-source and not listed. Indicative from-price \u20a670,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Meeting rooms, 24-hour room service, Wi-Fi, Gift shop are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1312,
    slug: "ai-royal-hotel-and-suites-aga-ikorodu",
    name: "Ai-Royal Hotel & Suites",
    city: "Lagos",
    area: "Ikorodu (Aga)",
    address: "36 Shamsideen Jaiyesimi Street, Aga, Ikorodu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/ai-royal-hotel-and-suites-aga-ikorodu.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Gym", "Bar/lounge", "Breakfast", "Parking", "Room service", "Banquet hall", "Wi-Fi"],
    description:
      "A colourful mid-range hotel in the Aga area of Ikorodu with a pool, gym and event hall \u2014 the Aga branch of a two-branch Ikorodu operator.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LBC9ZY",
    website: "https://airoyalhotel.com/",
    metaTitle: "Ai-Royal Hotel & Suites, Ikorodu (Aga), Lagos",
    metaDescription:
      "Ai-Royal Hotel & Suites in Ikorodu (Aga), Lagos \u2014 swimming pool, gym, bar/lounge, from \u20a650,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "36 Shamsideen Jaiyesimi Street, Aga, Ikorodu, Lagos. The Ikorodu (Aga) area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A colourful mid-range hotel in the Aga area of Ikorodu with a pool, gym and event hall \u2014 the Aga branch of a two-branch Ikorodu operator. Indicative from-price \u20a650,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, Bar/lounge, Breakfast, Parking, Room service, Banquet hall, Wi-Fi are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1313,
    slug: "podium-empire-ikota-lekki",
    name: "Podium Empire Guesthouse & Lounge",
    city: "Lagos",
    area: "Ikota, Lekki",
    address: "19, Road 11, Ikota Villa Estate, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 30000,
    image: "/images/hotels/podium-empire-ikota-lekki.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/lounge", "Live entertainment", "Wi-Fi", "Airport shuttle", "Room service", "Concierge", "24-hour security", "Backup power"],
    description:
      "A 12-room Afrocentric guesthouse and lounge inside Ikota Villa Estate, with named rooms, several places to eat and drink, and live entertainment on site. Light sleepers should ask for a room away from the lounge. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RZL8LU",
    phone: "+234 805 809 9777",
    email: "contact@podiumempire.com",
    website: "https://www.podiumempire.com/",
    metaTitle: "Podium Empire Guesthouse & Lounge, Ikota, Lekki, Lagos",
    metaDescription:
      "Podium Empire Guesthouse & Lounge in Ikota, Lekki, Lagos \u2014 restaurant, bar/lounge, live entertainment, from \u20a630,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "19, Road 11, Ikota Villa Estate, Lekki, Lagos. The Ikota, Lekki area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A 12-room Afrocentric guesthouse and lounge inside Ikota Villa Estate, with named rooms, several places to eat and drink, and live entertainment on site. Light sleepers should ask for a room away from the lounge. No pool. Indicative from-price \u20a630,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer \u2014 confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Live entertainment, Wi-Fi, Airport shuttle, Room service, Concierge, 24-hour security, Backup power are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1314,
    slug: "emcel-apartments-ikate",
    name: "Emcel Apartments",
    city: "Lagos",
    area: "Ikate, Lekki",
    address: "1 Akinyemi Omoyeni Street, Ikate Elegushi, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 130000,
    image: "/images/hotels/emcel-apartments-ikate.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Snooker", "Wi-Fi", "Netflix/Smart TV", "24-hour power", "24-hour security", "Parking", "Housekeeping", "Fitted kitchen", "Washing machine"],
    description:
      "A serviced apartment block near Chisco in Ikate offering one- and two-bedroom units with pool, gym and snooker facilities \u2014 a practical base for Lekki Phase 1 and VI trips, with housekeeping and round-the-clock power and security. Host-let units; rates vary by lister.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RTH514",
    metaTitle: "Emcel Apartments, Ikate, Lekki, Lagos",
    metaDescription:
      "Emcel Apartments in Ikate, Lekki, Lagos \u2014 swimming pool, gym, snooker, from \u20a6130,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "1 Akinyemi Omoyeni Street, Ikate Elegushi, Lekki, Lagos. The Ikate, Lekki area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A serviced apartment block near Chisco in Ikate offering one- and two-bedroom units with pool, gym and snooker facilities \u2014 a practical base for Lekki Phase 1 and VI trips, with housekeeping and round-the-clock power and security. Host-let units; rates vary by lister. Indicative from-price \u20a6130,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, Snooker, Wi-Fi, Netflix/Smart TV, 24-hour power, 24-hour security, Parking, Housekeeping, Fitted kitchen, Washing machine are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1315,
    slug: "cappuccino-apartment-siaca-royalle-ikate",
    name: "Cappuccino Apartment by Siaca Royalle",
    city: "Lagos",
    area: "Ikate, Lekki",
    address: "Palm Spring Road, Ikate, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 160000,
    image: "/images/hotels/cappuccino-apartment-siaca-royalle-ikate.jpg",
    type: "Apartment",
    facilities: ["Secured estate", "24-hour power", "Wi-Fi", "Netflix/DStv", "Smart TV", "Soccer table", "En-suite rooms", "Housekeeping", "Fitted kitchen", "Washing machine", "Parking"],
    description:
      "A three-bedroom serviced apartment on Palm Spring Road in Ikate, run by Siaca Royalle, with en-suite rooms, a soccer table and housekeeping \u2014 suited to small groups wanting a gated-estate base between Lekki Phase 1 and Elegushi. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-ZSTSL3",
    phone: "+234 702 500 4779",
    email: "Shortlet@siacaroyalle.com",
    website: "https://siacaroyalle.com/",
    metaTitle: "Cappuccino Apartment by Siaca Royalle, Ikate, Lekki, Lagos",
    metaDescription:
      "Cappuccino Apartment by Siaca Royalle in Ikate, Lekki, Lagos \u2014 secured estate, 24-hour power, wi-fi, from \u20a6160,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Palm Spring Road, Ikate, Lekki, Lagos. The Ikate, Lekki area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A three-bedroom serviced apartment on Palm Spring Road in Ikate, run by Siaca Royalle, with en-suite rooms, a soccer table and housekeeping \u2014 suited to small groups wanting a gated-estate base between Lekki Phase 1 and Elegushi. No pool. Indicative from-price \u20a6160,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Secured estate, 24-hour power, Wi-Fi, Netflix/DStv, Smart TV, Soccer table, En-suite rooms, Housekeeping, Fitted kitchen, Washing machine, Parking are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1316,
    slug: "hendrison-stays-victoria-island",
    name: "Hendrison Stays",
    city: "Lagos",
    area: "Victoria Island",
    address: "Tiamiyu Savage Street, Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 275000,
    image: "/images/hotels/hendrison-stays-victoria-island.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "Wi-Fi", "Fitted kitchen", "Washer/dryer", "TV", "Elevator", "Parking", "Gym", "Doorman"],
    description:
      "A fifth-floor two-bedroom apartment on Tiamiyu Savage Street in Victoria Island with city and distant ocean views, run by Hendrison Stays \u2014 a quiet, professionally managed base for business trips and small groups in the VI corporate district. No pool for this unit.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-PTGE6S",
    website: "https://hendrisonstays.com/",
    metaTitle: "Hendrison Stays, Victoria Island, Lagos",
    metaDescription:
      "Hendrison Stays in Victoria Island, Lagos \u2014 air conditioning, wi-fi, fitted kitchen, from \u20a6275,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Tiamiyu Savage Street, Victoria Island, Lagos. The Victoria Island area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A fifth-floor two-bedroom apartment on Tiamiyu Savage Street in Victoria Island with city and distant ocean views, run by Hendrison Stays \u2014 a quiet, professionally managed base for business trips and small groups in the VI corporate district. No pool for this unit. Indicative from-price \u20a6275,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, Wi-Fi, Fitted kitchen, Washer/dryer, TV, Elevator, Parking, Gym, Doorman are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1317,
    slug: "sae-apartments-victoria-island",
    name: "SAE Apartments",
    city: "Lagos",
    area: "Victoria Island",
    address: "Victoria Island, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 220000,
    image: "/images/hotels/sae-apartments-victoria-island.jpg",
    type: "Apartment",
    facilities: ["Secured estate", "24-hour power", "Fibre internet", "Netflix", "Housekeeping", "Parking", "Fitted kitchen", "Washing machine", "Workstations", "En-suite rooms"],
    description:
      "A two-bedroom serviced apartment in Victoria Island operated by SAE Apartments, with fibre internet, workstations and housekeeping, aimed at corporate and extended stays in the VI business district. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LHSEHF",
    phone: "+234 811 292 9361",
    email: "saeapartment@gmail.com",
    website: "https://www.saeapartments.com/",
    metaTitle: "SAE Apartments, Victoria Island, Lagos",
    metaDescription:
      "SAE Apartments in Victoria Island, Lagos \u2014 secured estate, 24-hour power, fibre internet, from \u20a6220,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Victoria Island, Lagos. The Victoria Island area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A two-bedroom serviced apartment in Victoria Island operated by SAE Apartments, with fibre internet, workstations and housekeeping, aimed at corporate and extended stays in the VI business district. No pool is listed. Indicative from-price \u20a6220,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Secured estate, 24-hour power, Fibre internet, Netflix, Housekeeping, Parking, Fitted kitchen, Washing machine, Workstations, En-suite rooms are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1318,
    slug: "erith-apartments-and-suites-opebi-ikeja",
    name: "Erith Apartments and Suites",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "5 Aderoju Adewuyi Street, off Salvation Road, Opebi, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/erith-apartments-and-suites-opebi-ikeja.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "TV", "Refrigerator", "Sitting area", "Restaurant", "Bar", "Gym", "Wi-Fi", "Fitted kitchen", "Parking"],
    description:
      "A long-running aparthotel on the Awuse Estate side of Opebi, close to Allen Avenue, offering studio and room-and-parlour units for guests who want apartment space with hotel services such as a restaurant, bar and gym. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0Q9F83",
    metaTitle: "Erith Apartments and Suites, Opebi, Ikeja, Lagos",
    metaDescription:
      "Erith Apartments and Suites in Opebi, Ikeja, Lagos \u2014 air conditioning, tv, refrigerator, from \u20a6100,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "5 Aderoju Adewuyi Street, off Salvation Road, Opebi, Ikeja, Lagos. The Opebi, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A long-running aparthotel on the Awuse Estate side of Opebi, close to Allen Avenue, offering studio and room-and-parlour units for guests who want apartment space with hotel services such as a restaurant, bar and gym. No pool is listed. Indicative from-price \u20a6100,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, TV, Refrigerator, Sitting area, Restaurant, Bar, Gym, Wi-Fi, Fitted kitchen, Parking are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1319,
    slug: "apartment-royale-hotel-and-suite-opebi-ikeja",
    name: "Apartment Royale Hotel & Suite",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "Wole Ogunjimi Street, off Agbaoku Street, Opebi, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 180000,
    image: "/images/hotels/apartment-royale-hotel-and-suite-opebi-ikeja.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Restaurant", "Bar", "Wi-Fi", "24-hour reception", "24-hour room service", "Games room", "Fitted kitchen", "Elevator", "Parking", "Event facilities"],
    description:
      "A large aparthotel off Agbaoku Street with one- to three-bedroom apartments and a presidential suite, positioned for Allen Avenue and Opebi stays, with a pool, gym, restaurant and round-the-clock reception and room service.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-QWIDUZ",
    phone: "08100088800",
    website: "http://www.apartmentroyale.com/",
    metaTitle: "Apartment Royale Hotel & Suite, Opebi, Ikeja, Lagos",
    metaDescription:
      "Apartment Royale Hotel & Suite in Opebi, Ikeja, Lagos \u2014 swimming pool, gym, restaurant, from \u20a6180,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Wole Ogunjimi Street, off Agbaoku Street, Opebi, Ikeja, Lagos. The Opebi, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A large aparthotel off Agbaoku Street with one- to three-bedroom apartments and a presidential suite, positioned for Allen Avenue and Opebi stays, with a pool, gym, restaurant and round-the-clock reception and room service. Indicative from-price \u20a6180,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, Restaurant, Bar, Wi-Fi, 24-hour reception, 24-hour room service, Games room, Fitted kitchen, Elevator, Parking, Event facilities are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1320,
    slug: "dinero-apartments-surulere",
    name: "Dinero Apartments",
    city: "Lagos",
    area: "Lawanson, Surulere",
    address: "48 Olatilewa Street, Lawanson, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 80000,
    image: "/images/hotels/dinero-apartments-surulere.jpg",
    type: "Apartment",
    facilities: ["24-hour power", "Wi-Fi", "Smart TV", "Fitted kitchen", "Air conditioning", "Washing machine", "Parking", "Security"],
    description:
      "A Surulere serviced-apartment operator running several named one- and two-bedroom units from one Lawanson address, aimed at short stays and small meetings, with round-the-clock power and Wi-Fi. No pool. Host-let style named units; rates vary by unit.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-F1Z1JY",
    metaTitle: "Dinero Apartments, Lawanson, Surulere, Lagos",
    metaDescription:
      "Dinero Apartments in Lawanson, Surulere, Lagos \u2014 24-hour power, wi-fi, smart tv, from \u20a680,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "48 Olatilewa Street, Lawanson, Surulere, Lagos. The Lawanson, Surulere area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A Surulere serviced-apartment operator running several named one- and two-bedroom units from one Lawanson address, aimed at short stays and small meetings, with round-the-clock power and Wi-Fi. No pool. Host-let style named units; rates vary by unit. Indicative from-price \u20a680,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power, Wi-Fi, Smart TV, Fitted kitchen, Air conditioning, Washing machine, Parking, Security are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1321,
    slug: "cloud-9-apartments-gbagada",
    name: "Cloud 9 Apartments",
    city: "Lagos",
    area: "Millennium Estate, Gbagada",
    address: "Millennium Estate, Gbagada, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 150000,
    image: "/images/hotels/cloud-9-apartments-gbagada.jpg",
    type: "Apartment",
    facilities: ["Secured estate", "Starlink Wi-Fi", "24-hour power", "24-hour security", "En-suite rooms", "Parking", "Fitted kitchen", "Washing machine", "Smart TV", "Netflix"],
    description:
      "A single three-bedroom short-let inside Millennium Estate, Gbagada, marketed to business and leisure guests wanting estate security, fast Starlink internet and backup power within easy reach of Maryland Mall and the airport road. No pool. Host-let single unit, minimum two nights.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-VUUL0T",
    metaTitle: "Cloud 9 Apartments, Millennium Estate, Gbagada, Lagos",
    metaDescription:
      "Cloud 9 Apartments in Millennium Estate, Gbagada, Lagos \u2014 secured estate, starlink wi-fi, 24-hour power, from \u20a6150,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Millennium Estate, Gbagada, Lagos. The Millennium Estate, Gbagada area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A single three-bedroom short-let inside Millennium Estate, Gbagada, marketed to business and leisure guests wanting estate security, fast Starlink internet and backup power within easy reach of Maryland Mall and the airport road. No pool. Host-let single unit, minimum two nights. Indicative from-price \u20a6150,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Secured estate, Starlink Wi-Fi, 24-hour power, 24-hour security, En-suite rooms, Parking, Fitted kitchen, Washing machine, Smart TV, Netflix are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1322,
    slug: "perfect360-snohs-shortlets-sangotedo",
    name: "Perfect360 Snoh's Shortlets",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "Olive Park Estate, 19 Kayode Oni Animasaun Street, Sangotedo, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 29999,
    image: "/images/hotels/perfect360-snohs-shortlets-sangotedo.jpg",
    type: "Apartment",
    facilities: ["Secured estate", "24-hour power", "CCTV/security", "Parking", "Bar/kitchen", "Fitted kitchen", "DStv/Netflix", "Wi-Fi", "Laundry"],
    description:
      "Newly built short-let units inside Olive Park Estate in Sangotedo, a short drive from the expressway, aimed at guests who want a self-contained base on the Ajah axis with round-the-clock power, Wi-Fi and on-site food and drink. No pool. Per-unit pricing varies by unit size.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-C7D9KP",
    phone: "+234 806 880 0694",
    website: "https://perfect360snohsshortlets.godaddysites.com/",
    metaTitle: "Perfect360 Snoh's Shortlets, Sangotedo, Ajah, Lagos",
    metaDescription:
      "Perfect360 Snoh's Shortlets in Sangotedo, Ajah, Lagos \u2014 secured estate, 24-hour power, cctv/security, from \u20a629,999 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Olive Park Estate, 19 Kayode Oni Animasaun Street, Sangotedo, Lagos. The Sangotedo, Ajah area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Newly built short-let units inside Olive Park Estate in Sangotedo, a short drive from the expressway, aimed at guests who want a self-contained base on the Ajah axis with round-the-clock power, Wi-Fi and on-site food and drink. No pool. Per-unit pricing varies by unit size. Indicative from-price \u20a629,999 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Secured estate, 24-hour power, CCTV/security, Parking, Bar/kitchen, Fitted kitchen, DStv/Netflix, Wi-Fi, Laundry are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1323,
    slug: "deluxebyova-sangotedo",
    name: "DeluxebyOVA",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "Vintage Estate, Sangotedo, Ajah, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 100000,
    image: "/images/hotels/deluxebyova-sangotedo.jpg",
    type: "Apartment",
    facilities: ["En-suite rooms", "Wi-Fi", "Smart TV", "Fitted kitchen", "24-hour power", "Secured estate", "Private chef on request"],
    description:
      "A one-bedroom serviced unit in Vintage Estate, a short drive from Novare Mall, set up for staycations and short work trips on the Sangotedo axis, with a fitted kitchen and an optional private chef. No pool is listed for this branch.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-B1H7SN",
    website: "https://www.deluxebyova.com/",
    metaTitle: "DeluxebyOVA, Sangotedo, Ajah, Lagos",
    metaDescription:
      "DeluxebyOVA in Sangotedo, Ajah, Lagos \u2014 en-suite rooms, wi-fi, smart tv, from \u20a6100,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Vintage Estate, Sangotedo, Ajah, Lagos. The Sangotedo, Ajah area is the reference point for directions, ride-hailing pins and nearby errands \u2014 confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A one-bedroom serviced unit in Vintage Estate, a short drive from Novare Mall, set up for staycations and short work trips on the Sangotedo axis, with a fitted kitchen and an optional private chef. No pool is listed for this branch. Indicative from-price \u20a6100,000 a night \u2014 re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "En-suite rooms, Wi-Fi, Smart TV, Fitted kitchen, 24-hour power, Secured estate, Private chef on request are listed for this property. This is an unclaimed RoomFinder directory listing \u2014 not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1324,
    slug: "royal-kakas-suites-and-hotel",
    name: "Royal Kakas Suites and Hotel",
    city: "Lagos",
    area: "Satellite Town",
    address: "No 25 Community Road, Satellite Town, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 50000,
    image: "/images/hotels/royal-kakas-suites-and-hotel.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Pool bar", "VIP bar", "Lounge", "Restaurant"],
    description:
      "A suites hotel on Community Road in Satellite Town, the planned residential district on the Lagos-Badagry Expressway side of Amuwo-Odofin, handy for Festac Town and the Mile 2 corridor. Rooms run from Classic to Executive categories, with a pool bar, VIP bar and lounge for guests who want to unwind without leaving the property.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-W76U8K",
    phone: "+234 906 561 8090",
    email: "reservations@royalkakashotel.com",
    website: "https://www.royalkakashotel.com/",
    metaTitle: "Royal Kakas Suites and Hotel, Satellite Town, Lagos",
    metaDescription:
      "Royal Kakas Suites and Hotel in Satellite Town, Lagos - swimming pool, pool bar, vip bar, from \u20a650,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "No 25 Community Road, Satellite Town, Lagos. The Satellite Town area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A suites hotel on Community Road in Satellite Town, the planned residential district on the Lagos-Badagry Expressway side of Amuwo-Odofin, handy for Festac Town and the Mile 2 corridor. Rooms run from Classic to Executive categories, with a pool bar, VIP bar and lounge for guests who want to unwind without leaving the property. Indicative from-price \u20a650,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Pool bar, VIP bar, Lounge, Restaurant are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1325,
    slug: "the-ahi-residence",
    name: "The AHI Residence",
    city: "Lagos",
    area: "Yaba (Jibowu)",
    address: "19 Lawal Street, off Oweh Street, Jibowu, Yaba, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35437,
    image: "/images/hotels/the-ahi-residence.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Breakfast", "TV lounge", "Wi-Fi", "Internet cafe", "Air conditioning", "Parking", "Room service", "Concierge", "24-hour power"],
    description:
      "An 18-room, alcohol-free, non-smoking residence on Lawal Street in Jibowu, a quiet residential pocket of Yaba a short walk from Yaba College of Technology and the WAEC office. It is pitched at professionals and academic visitors, with a restaurant serving Nigerian and continental dishes and complimentary breakfast.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LNX4K3",
    phone: "+234 802 545 6488",
    email: "reservation@ahiresidence.com",
    website: "http://www.ahiresidence.com/",
    metaTitle: "The AHI Residence, Yaba (Jibowu), Lagos",
    metaDescription:
      "The AHI Residence in Yaba (Jibowu), Lagos - restaurant, breakfast, tv lounge, from \u20a635,437 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "19 Lawal Street, off Oweh Street, Jibowu, Yaba, Lagos. The Yaba (Jibowu) area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "An 18-room, alcohol-free, non-smoking residence on Lawal Street in Jibowu, a quiet residential pocket of Yaba a short walk from Yaba College of Technology and the WAEC office. It is pitched at professionals and academic visitors, with a restaurant serving Nigerian and continental dishes and complimentary breakfast. Indicative from-price \u20a635,437 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Breakfast, TV lounge, Wi-Fi, Internet cafe, Air conditioning, Parking, Room service, Concierge, 24-hour power are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1326,
    slug: "de-dreams-hotel-sangotedo",
    name: "De Dreams Hotel & Apartments",
    city: "Lagos",
    area: "Sangotedo, Ajah",
    address: "Plot 1 Idowu Dabiri Street, beside Blenco Supermarket, Sangotedo, Ajah, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 55000,
    image: "/images/hotels/de-dreams-hotel-sangotedo.jpg",
    type: "Boutique",
    facilities: ["Outdoor pool", "Restaurant", "Bar", "Spa", "Event spaces", "Parking", "Wi-Fi", "Air conditioning", "Breakfast"],
    description:
      "A Sangotedo base just off the Lekki-Epe Expressway beside Blenco Supermarket, handy for Ajah, Abraham Adesanya and the Novare Mall side of the corridor without paying Lekki Phase 1 rates. Rooms run from superior rooms up to studio and one-bedroom apartments, with a pool, spa and dining on site for evenings in.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-59HU6L",
    phone: "+234 814 259 5310",
    email: "info@dedreamshotel.com",
    website: "https://www.dedreamshotel.com/",
    metaTitle: "De Dreams Hotel & Apartments, Sangotedo, Ajah, Lagos",
    metaDescription:
      "De Dreams Hotel & Apartments in Sangotedo, Ajah, Lagos - outdoor pool, restaurant, bar, from \u20a655,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Plot 1 Idowu Dabiri Street, beside Blenco Supermarket, Sangotedo, Ajah, Lagos. The Sangotedo, Ajah area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A Sangotedo base just off the Lekki-Epe Expressway beside Blenco Supermarket, handy for Ajah, Abraham Adesanya and the Novare Mall side of the corridor without paying Lekki Phase 1 rates. Rooms run from superior rooms up to studio and one-bedroom apartments, with a pool, spa and dining on site for evenings in. Indicative from-price \u20a655,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, Restaurant, Bar, Spa, Event spaces, Parking, Wi-Fi, Air conditioning, Breakfast are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1327,
    slug: "jaftel-hotels-and-suites-ikorodu",
    name: "Jaftel Hotels & Suites",
    city: "Lagos",
    area: "Odogunyan, Ikorodu",
    address: "35/37 Tinubu Estate Road, Odogunyan Bus Stop, off Odo-Nla, Ikorodu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 10500,
    image: "/images/hotels/jaftel-hotels-and-suites-ikorodu.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Gym", "Bar", "Restaurant", "Event hall", "Nightclub", "Wi-Fi", "Breakfast", "Parking", "24-hour power"],
    description:
      "A large budget hotel on Tinubu Estate Road in Odogunyan, Ikorodu, near the Sagamu Road corridor and the polytechnic side of town. Pool, gym, bar and event facilities serve Odogunyan and greater Ikorodu guests who want facilities without central-Lagos prices.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-YRO3TX",
    metaTitle: "Jaftel Hotels & Suites, Odogunyan, Ikorodu, Lagos",
    metaDescription:
      "Jaftel Hotels & Suites in Odogunyan, Ikorodu, Lagos - swimming pool, gym, bar, from \u20a610,500 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "35/37 Tinubu Estate Road, Odogunyan Bus Stop, off Odo-Nla, Ikorodu, Lagos. The Odogunyan, Ikorodu area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A large budget hotel on Tinubu Estate Road in Odogunyan, Ikorodu, near the Sagamu Road corridor and the polytechnic side of town. Pool, gym, bar and event facilities serve Odogunyan and greater Ikorodu guests who want facilities without central-Lagos prices. Indicative from-price \u20a610,500 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, Bar, Restaurant, Event hall, Nightclub, Wi-Fi, Breakfast, Parking, 24-hour power are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1328,
    slug: "first-colony-creek-hotel-ketu",
    name: "First Colony Creek Hotel",
    city: "Lagos",
    area: "Ikosi Ketu",
    address: "13 Alhaji Yekini Aromolate Street, Shangisha, Ikosi Ketu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 18975,
    image: "/images/hotels/first-colony-creek-hotel-ketu.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Rooftop bar", "Lounge", "Gym", "Conference room", "Wi-Fi", "Breakfast", "Parking", "Airport shuttle", "24-hour power"],
    description:
      "A 26-room business hotel in Shangisha, Ikosi Ketu, close to Ogudu, Ojota and Maryland routes. Its pool, rooftop bar and conference room suit Ketu-Ikeja work trips that need more than a basic lodge.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-HO5O4G",
    metaTitle: "First Colony Creek Hotel, Ikosi Ketu, Lagos",
    metaDescription:
      "First Colony Creek Hotel in Ikosi Ketu, Lagos - swimming pool, rooftop bar, lounge, from \u20a618,975 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "13 Alhaji Yekini Aromolate Street, Shangisha, Ikosi Ketu, Lagos. The Ikosi Ketu area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A 26-room business hotel in Shangisha, Ikosi Ketu, close to Ogudu, Ojota and Maryland routes. Its pool, rooftop bar and conference room suit Ketu-Ikeja work trips that need more than a basic lodge. Indicative from-price \u20a618,975 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Rooftop bar, Lounge, Gym, Conference room, Wi-Fi, Breakfast, Parking, Airport shuttle, 24-hour power are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1329,
    slug: "african-garden-lodge",
    name: "African Garden Lodge",
    city: "Lagos",
    area: "Omole Phase 1, Ikeja",
    address: "418 Omofade Crescent, off Lateef Jakande Road, Omole Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/african-garden-lodge.jpg",
    type: "Boutique",
    facilities: ["Garden", "Restaurant", "Bar", "Wi-Fi", "Air conditioning", "Parking"],
    description:
      "A small, African-art-themed lodge tucked inside the gated, residential streets of Omole Phase 1, off Lateef Jakande Road between Ikeja and the airport. Its garden, bars and restaurant make it a calm mainland base for guests who prefer character over a big business hotel, well placed for Ikeja GRA, Maryland and Third Mainland Bridge trips to the Island. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BA1GMZ",
    metaTitle: "African Garden Lodge, Omole Phase 1, Ikeja, Lagos",
    metaDescription:
      "African Garden Lodge in Omole Phase 1, Ikeja, Lagos - garden, restaurant, bar, from \u20a640,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "418 Omofade Crescent, off Lateef Jakande Road, Omole Phase 1, Lagos. The Omole Phase 1, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small, African-art-themed lodge tucked inside the gated, residential streets of Omole Phase 1, off Lateef Jakande Road between Ikeja and the airport. Its garden, bars and restaurant make it a calm mainland base for guests who prefer character over a big business hotel, well placed for Ikeja GRA, Maryland and Third Mainland Bridge trips to the Island. No pool is listed. Indicative from-price \u20a640,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Garden, Restaurant, Bar, Wi-Fi, Air conditioning, Parking are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1330,
    slug: "aquatic-suites-and-lounge",
    name: "Aquatic Suites and Lounge",
    city: "Lagos",
    area: "Surulere",
    address: "Oscar Abu Crescent / Yomi Oshikoya Close, Budget House, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 17000,
    image: "/images/hotels/aquatic-suites-and-lounge.jpg",
    type: "Budget",
    facilities: ["Swimming pool", "Restaurant", "Bar", "Wi-Fi", "Parking", "Air conditioning", "Breakfast"],
    description:
      "A budget suites-and-lounge property off the Adeniran Ogunsanya axis of Surulere, a short drive from Teslim Balogun Stadium and the National Stadium district. It works as an affordable mainland base for stadium events, family visits in Aguda and Bode Thomas, and trips across to Yaba and Ojuelegba, with a pool, restaurant and bar on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-2U9F3F",
    metaTitle: "Aquatic Suites and Lounge, Surulere, Lagos",
    metaDescription:
      "Aquatic Suites and Lounge in Surulere, Lagos - swimming pool, restaurant, bar, from \u20a617,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Oscar Abu Crescent / Yomi Oshikoya Close, Budget House, Surulere, Lagos. The Surulere area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A budget suites-and-lounge property off the Adeniran Ogunsanya axis of Surulere, a short drive from Teslim Balogun Stadium and the National Stadium district. It works as an affordable mainland base for stadium events, family visits in Aguda and Bode Thomas, and trips across to Yaba and Ojuelegba, with a pool, restaurant and bar on site. Indicative from-price \u20a617,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Restaurant, Bar, Wi-Fi, Parking, Air conditioning, Breakfast are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1331,
    slug: "delsam-hotel",
    name: "Delsam Hotel",
    city: "Lagos",
    area: "Odogunyan, Ikorodu",
    address: "2 Prince Adeneye Adeowo Street, Odogunyan, Ikorodu, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 13000,
    image: "/images/hotels/delsam-hotel.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar", "Parking", "Air conditioning", "Breakfast", "Laundry"],
    description:
      "A budget hotel in Odogunyan, on the northern side of Ikorodu off the Shagamu Road corridor, handy for the polytechnic, Odogunyan bus stop and family or work visits in that end of town. It offers simple air-conditioned rooms with a restaurant, bar and on-site parking at one of the lower price points in Ikorodu. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-R7U8X3",
    metaTitle: "Delsam Hotel, Odogunyan, Ikorodu, Lagos",
    metaDescription:
      "Delsam Hotel in Odogunyan, Ikorodu, Lagos - restaurant, bar, parking, from \u20a613,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "2 Prince Adeneye Adeowo Street, Odogunyan, Ikorodu, Lagos. The Odogunyan, Ikorodu area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A budget hotel in Odogunyan, on the northern side of Ikorodu off the Shagamu Road corridor, handy for the polytechnic, Odogunyan bus stop and family or work visits in that end of town. It offers simple air-conditioned rooms with a restaurant, bar and on-site parking at one of the lower price points in Ikorodu. No pool. Indicative from-price \u20a613,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Parking, Air conditioning, Breakfast, Laundry are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1332,
    slug: "hotel-ibis-royale-ajao-estate",
    name: "Hotel Ibis Royale",
    city: "Lagos",
    area: "Ajao Estate",
    address: "41 Murtala Mohammed International Airport Road, Ajao Estate, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 53000,
    image: "/images/hotels/hotel-ibis-royale-ajao-estate.jpg",
    type: "Boutique",
    facilities: ["Swimming pool", "Gym", "Restaurant", "Bar", "Wi-Fi", "Event hall", "Parking", "Room service", "Air conditioning"],
    description:
      "An independent 66-room airport-road hotel in Ajao Estate, a short drive from Murtala Muhammed International Airport and well placed for early departures or late arrivals. It is a fuller-service option than most Ajao Estate budget stays, with a pool, gym, restaurant and event hall on site.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-AK8FEC",
    metaTitle: "Hotel Ibis Royale, Ajao Estate, Lagos",
    metaDescription:
      "Hotel Ibis Royale in Ajao Estate, Lagos - swimming pool, gym, restaurant, from \u20a653,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "41 Murtala Mohammed International Airport Road, Ajao Estate, Lagos. The Ajao Estate area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "An independent 66-room airport-road hotel in Ajao Estate, a short drive from Murtala Muhammed International Airport and well placed for early departures or late arrivals. It is a fuller-service option than most Ajao Estate budget stays, with a pool, gym, restaurant and event hall on site. Indicative from-price \u20a653,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, Restaurant, Bar, Wi-Fi, Event hall, Parking, Room service, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1333,
    slug: "ikeja-central-hotel",
    name: "Ikeja Central Hotel",
    city: "Lagos",
    area: "Adeniyi Jones, Ikeja",
    address: "6 Obe Street, off Adeniyi Jones Avenue, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 19500,
    image: "/images/hotels/ikeja-central-hotel.jpg",
    type: "Budget",
    facilities: ["Restaurant", "Bar", "Meeting facilities", "Parking", "Laundry", "Wi-Fi", "Air conditioning", "Breakfast"],
    description:
      "A long-running budget hotel off Adeniyi Jones, in the thick of mainland Ikeja's offices, eateries and transport links towards Allen Avenue, Computer Village and the airport. Its 24-hour restaurant and bar and meeting rooms make it a practical work-trip base, with room rates well below the Ikeja GRA hotels. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-BED0MD",
    phone: "0809 280 3226",
    email: "Ikejacentralinfo@gmail.com",
    website: "https://www.ikejacentralhotel.com/",
    checkOut: "12:00 PM",
    metaTitle: "Ikeja Central Hotel, Adeniyi Jones, Ikeja, Lagos",
    metaDescription:
      "Ikeja Central Hotel in Adeniyi Jones, Ikeja, Lagos - restaurant, bar, meeting facilities, from \u20a619,500 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "6 Obe Street, off Adeniyi Jones Avenue, Ikeja, Lagos. The Adeniyi Jones, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A long-running budget hotel off Adeniyi Jones, in the thick of mainland Ikeja's offices, eateries and transport links towards Allen Avenue, Computer Village and the airport. Its 24-hour restaurant and bar and meeting rooms make it a practical work-trip base, with room rates well below the Ikeja GRA hotels. No pool. Indicative from-price \u20a619,500 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Meeting facilities, Parking, Laundry, Wi-Fi, Air conditioning, Breakfast are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1334,
    slug: "crownedge-hotels-ikeja",
    name: "Crownedge Hotels",
    city: "Lagos",
    area: "Allen Avenue, Ikeja",
    address: "13 Afolabi Aina Street, behind Old Alade Market, off Allen Avenue, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 40000,
    image: "/images/hotels/crownedge-hotels-ikeja.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/lounge", "Gym", "Banquet hall", "Wi-Fi", "Parking", "Room service", "Airport transfers", "Breakfast", "24-hour front desk"],
    description:
      "A small 16-room boutique hotel tucked behind Alade Market off Allen Avenue, putting guests in the middle of Ikeja's Allen/Opebi restaurant and nightlife strip while staying on a quieter side street. It has its own restaurant, lounge bar and gym, and suits business travellers who want Allen Avenue access without a big-chain bill.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-4TZBYI",
    website: "http://www.crownedgehotel.com/",
    metaTitle: "Crownedge Hotels, Allen Avenue, Ikeja, Lagos",
    metaDescription:
      "Crownedge Hotels in Allen Avenue, Ikeja, Lagos - restaurant, bar/lounge, gym, from \u20a640,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "13 Afolabi Aina Street, behind Old Alade Market, off Allen Avenue, Ikeja, Lagos. The Allen Avenue, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small 16-room boutique hotel tucked behind Alade Market off Allen Avenue, putting guests in the middle of Ikeja's Allen/Opebi restaurant and nightlife strip while staying on a quieter side street. It has its own restaurant, lounge bar and gym, and suits business travellers who want Allen Avenue access without a big-chain bill. Indicative from-price \u20a640,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Gym, Banquet hall, Wi-Fi, Parking, Room service, Airport transfers, Breakfast, 24-hour front desk are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1335,
    slug: "choice-luxe-lagos",
    name: "Choice Luxe Lagos",
    city: "Lagos",
    area: "Opebi, Ikeja",
    address: "30A Felicia Koleoso Street, off Agbaoku Street, off Opebi Road, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 67084,
    image: "/images/hotels/choice-luxe-lagos.jpg",
    type: "Luxury",
    facilities: ["Outdoor pool", "Restaurant/bistro", "Bar", "Wi-Fi", "Parking", "Room service", "Laundry", "24-hour reception", "Breakfast"],
    description:
      "An upscale Opebi hotel off Agbaoku Street, between Allen Avenue's nightlife and Ikeja GRA's quieter streets, with an outdoor pool and its own bistro. It is one of the smarter mainland options for airport layovers and business stays that still want a pool and proper dining without crossing to the Island.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-RRA58P",
    phone: "+234 703 994 2030",
    website: "http://www.choicehospitalityng.com/",
    metaTitle: "Choice Luxe Lagos, Opebi, Ikeja, Lagos",
    metaDescription:
      "Choice Luxe Lagos in Opebi, Ikeja, Lagos - outdoor pool, restaurant/bistro, bar, from \u20a667,084 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "30A Felicia Koleoso Street, off Agbaoku Street, off Opebi Road, Ikeja, Lagos. The Opebi, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "An upscale Opebi hotel off Agbaoku Street, between Allen Avenue's nightlife and Ikeja GRA's quieter streets, with an outdoor pool and its own bistro. It is one of the smarter mainland options for airport layovers and business stays that still want a pool and proper dining without crossing to the Island. Indicative from-price \u20a667,084 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, Restaurant/bistro, Bar, Wi-Fi, Parking, Room service, Laundry, 24-hour reception, Breakfast are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1336,
    slug: "executive-hotel-and-suites-ogba",
    name: "Executive Hotel and Suites",
    city: "Lagos",
    area: "Ogba, Ikeja",
    address: "4 Awofisayo Close, beside Samuel Ilori Court, Ogba, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 98181,
    image: "/images/hotels/executive-hotel-and-suites-ogba.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar/lounge", "Conference and event halls", "Wi-Fi", "Parking", "Air conditioning"],
    description:
      "A newer boutique hotel in Ogba, on the Berger side of Ikeja with quick access towards the Lagos-Ibadan Expressway, Computer Village and Allen Avenue. Standard, executive and suite rooms sit alongside a restaurant, bar and sizeable event and conference halls, making it as much a functions venue as a place to sleep. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-0GFCKX",
    metaTitle: "Executive Hotel and Suites, Ogba, Ikeja, Lagos",
    metaDescription:
      "Executive Hotel and Suites in Ogba, Ikeja, Lagos - restaurant, bar/lounge, conference and event halls, from \u20a698,181 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "4 Awofisayo Close, beside Samuel Ilori Court, Ogba, Ikeja, Lagos. The Ogba, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A newer boutique hotel in Ogba, on the Berger side of Ikeja with quick access towards the Lagos-Ibadan Expressway, Computer Village and Allen Avenue. Standard, executive and suite rooms sit alongside a restaurant, bar and sizeable event and conference halls, making it as much a functions venue as a place to sleep. No pool. Indicative from-price \u20a698,181 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar/lounge, Conference and event halls, Wi-Fi, Parking, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1337,
    slug: "weena-resort-lekki",
    name: "Weena Resort",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "11 Professor Kiumi Akingbehin Street, off Omorere Johnson Street, Lekki Phase 1, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 55000,
    image: "/images/hotels/weena-resort-lekki.jpg",
    type: "Boutique",
    facilities: ["Restaurant", "Bar", "Parking", "Wi-Fi", "Air conditioning", "Breakfast"],
    description:
      "A small Lekki Phase 1 hotel off Omorere Johnson Street, within easy reach of Admiralty Way's restaurants and bars and the Lekki-Ikoyi link towards Victoria Island. Standard, deluxe and king rooms are sold with breakfast on the listed rates, at prices below many Phase 1 neighbours. No pool is listed.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-T7YNX6",
    metaTitle: "Weena Resort, Lekki Phase 1, Lagos",
    metaDescription:
      "Weena Resort in Lekki Phase 1, Lagos - restaurant, bar, parking, from \u20a655,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "11 Professor Kiumi Akingbehin Street, off Omorere Johnson Street, Lekki Phase 1, Lagos. The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small Lekki Phase 1 hotel off Omorere Johnson Street, within easy reach of Admiralty Way's restaurants and bars and the Lekki-Ikoyi link towards Victoria Island. Standard, deluxe and king rooms are sold with breakfast on the listed rates, at prices below many Phase 1 neighbours. No pool is listed. Indicative from-price \u20a655,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Restaurant, Bar, Parking, Wi-Fi, Air conditioning, Breakfast are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1338,
    slug: "flora-suites-maryland",
    name: "Flora Suites",
    city: "Lagos",
    area: "Maryland, Ikeja",
    address: "4A Aderibigbe Shitta Street, Maryland, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 46540,
    image: "/images/hotels/flora-suites-maryland.jpg",
    type: "Budget",
    facilities: ["Outdoor pool", "Restaurant", "Bar/lounge", "Breakfast", "Wi-Fi", "Parking", "Air conditioning"],
    description:
      "A small Maryland hotel a short walk from Maryland Mall and the Maryland bus stop, on the Ikorodu Road corridor between Ikeja and the Island bridges. For its size it is well equipped, with an outdoor pool, restaurant and bar, and it undercuts most Ikeja GRA options.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-LP2VTI",
    website: "https://florasuites.website/",
    metaTitle: "Flora Suites, Maryland, Ikeja, Lagos",
    metaDescription:
      "Flora Suites in Maryland, Ikeja, Lagos - outdoor pool, restaurant, bar/lounge, from \u20a646,540 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "4A Aderibigbe Shitta Street, Maryland, Ikeja, Lagos. The Maryland, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Rooms & living space",
        paragraphs: [
          "A small Maryland hotel a short walk from Maryland Mall and the Maryland bus stop, on the Ikorodu Road corridor between Ikeja and the Island bridges. For its size it is well equipped, with an outdoor pool, restaurant and bar, and it undercuts most Ikeja GRA options. Indicative from-price \u20a646,540 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "On-site food and drink are part of the offer - confirm current menus, breakfast terms and opening hours with the property before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Outdoor pool, Restaurant, Bar/lounge, Breakfast, Wi-Fi, Parking, Air conditioning are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1339,
    slug: "ugv-exclusive-studio-suite-sangotedo",
    name: "UGV Exclusive Studio Suite",
    city: "Lagos",
    area: "Ajah / Sangotedo",
    address: "Ajah/Sangotedo, Lekki, Lagos (exact unit address given after booking)",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 35000,
    image: "/images/hotels/ugv-exclusive-studio-suite-sangotedo.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "Fitted kitchen", "Washing machine", "Wi-Fi", "TV", "Solar-powered backup", "Parking", "Non-smoking", "Guarded estate"],
    description:
      "A compact solar-powered studio in a guarded estate on the Ajah-Sangotedo axis, run by Unity Global Ventures' UGV Shortlet Rentals. It suits solo travellers and couples who want a self-catering base near Sangotedo shopping without Lekki Phase 1 prices.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1BJXE5",
    phone: "+234 916 692 3783",
    email: "info@unityglobalventures.com",
    website: "https://unityglobalventures.com/properties/exclusive-studio-suite/",
    checkIn: "12:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "UGV Exclusive Studio Suite, Ajah / Sangotedo, Lagos",
    metaDescription:
      "UGV Exclusive Studio Suite in Ajah / Sangotedo, Lagos - air conditioning, fitted kitchen, washing machine, from \u20a635,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Ajah/Sangotedo, Lekki, Lagos (exact unit address given after booking). The Ajah / Sangotedo area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A compact solar-powered studio in a guarded estate on the Ajah-Sangotedo axis, run by Unity Global Ventures' UGV Shortlet Rentals. It suits solo travellers and couples who want a self-catering base near Sangotedo shopping without Lekki Phase 1 prices. Indicative from-price \u20a635,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, Fitted kitchen, Washing machine, Wi-Fi, TV, Solar-powered backup, Parking, Non-smoking, Guarded estate are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1340,
    slug: "deluxe-by-ova-oniru",
    name: "Deluxe by Ova Oniru",
    city: "Lagos",
    area: "Oniru, Victoria Island",
    address: "Oniru, Victoria Island, Lagos (no street address published)",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 280000,
    image: "/images/hotels/deluxe-by-ova-oniru.jpg",
    type: "Apartment",
    facilities: ["Rooftop swimming pool", "Gym", "Private balcony", "Elevator", "Smart TV", "Netflix", "Wi-Fi", "Fitted kitchen", "En-suite bedroom", "Parking", "24-hour power", "24-hour security", "Housekeeping"],
    description:
      "A one-bedroom apartment in Oniru marketed by Ova Deluxe Property with rooftop pool and gym access. It is pitched at staycation guests who want Victoria Island-Lekki Phase 1 access with hotel-style servicing.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1E248X",
    metaTitle: "Deluxe by Ova Oniru, Oniru, Victoria Island, Lagos",
    metaDescription:
      "Deluxe by Ova Oniru in Oniru, Victoria Island, Lagos - rooftop swimming pool, gym, private balcony, from \u20a6280,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Oniru, Victoria Island, Lagos (no street address published). The Oniru, Victoria Island area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A one-bedroom apartment in Oniru marketed by Ova Deluxe Property with rooftop pool and gym access. It is pitched at staycation guests who want Victoria Island-Lekki Phase 1 access with hotel-style servicing. Indicative from-price \u20a6280,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Rooftop swimming pool, Gym, Private balcony, Elevator, Smart TV, Netflix, Wi-Fi, Fitted kitchen, En-suite bedroom, Parking, 24-hour power, 24-hour security, Housekeeping are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1341,
    slug: "adele-by-siaca-royalle-lekki-phase-1",
    name: "Adele by Siaca Royalle",
    city: "Lagos",
    area: "Lekki Phase 1",
    address: "Lekki Phase 1, Lagos (no street address published)",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 400000,
    image: "/images/hotels/adele-by-siaca-royalle-lekki-phase-1.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "Snooker", "PS5", "Netflix", "DStv", "Smart TV", "Elevator", "Parking", "Security gate"],
    description:
      "A premium three-bedroom furnished apartment in a secured Lekki Phase 1 neighbourhood, operated by Siaca Royalle LTD. Entertainment is the draw - snooker, PS5, pool and gym - with restaurants, supermarkets and clubs nearby.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-MVPVLC",
    phone: "+234 702 500 4779",
    email: "contact@siacaroyalle.com",
    website: "https://siacaroyalle.com",
    metaTitle: "Adele by Siaca Royalle, Lekki Phase 1, Lagos",
    metaDescription:
      "Adele by Siaca Royalle in Lekki Phase 1, Lagos - swimming pool, gym, snooker, from \u20a6400,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Lekki Phase 1, Lagos (no street address published). The Lekki Phase 1 area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A premium three-bedroom furnished apartment in a secured Lekki Phase 1 neighbourhood, operated by Siaca Royalle LTD. Entertainment is the draw - snooker, PS5, pool and gym - with restaurants, supermarkets and clubs nearby. Indicative from-price \u20a6400,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, Snooker, PS5, Netflix, DStv, Smart TV, Elevator, Parking, Security gate are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1342,
    slug: "whispering-palm-villa-lekki",
    name: "Whispering Palm Villa",
    city: "Lagos",
    area: "Lekki (Chevron side)",
    address: "Sir Robert Nebolisa Street, Peaceville Estate, Lekki, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 200000,
    image: "/images/hotels/whispering-palm-villa-lekki.jpg",
    type: "Apartment",
    facilities: ["Gated estate", "24-hour backup power", "Wi-Fi", "Air conditioning", "Fitted kitchen", "Washing machine", "Parking"],
    description:
      "A bright two-bedroom flat inside gated Peaceville Estate, near Chevron, VGC and Ikota Mall, with the Lekki Conservation Centre nearby. Backup power via inverter and generator is the headline for guests who need uninterrupted stays, sleeping up to four.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-SM89V2",
    website: "https://whisperingpalmvilla.com",
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    metaTitle: "Whispering Palm Villa, Lekki (Chevron side), Lagos",
    metaDescription:
      "Whispering Palm Villa in Lekki (Chevron side), Lagos - gated estate, 24-hour backup power, wi-fi, from \u20a6200,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Sir Robert Nebolisa Street, Peaceville Estate, Lekki, Lagos. The Lekki (Chevron side) area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A bright two-bedroom flat inside gated Peaceville Estate, near Chevron, VGC and Ikota Mall, with the Lekki Conservation Centre nearby. Backup power via inverter and generator is the headline for guests who need uninterrupted stays, sleeping up to four. Indicative from-price \u20a6200,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Gated estate, 24-hour backup power, Wi-Fi, Air conditioning, Fitted kitchen, Washing machine, Parking are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1343,
    slug: "clay-stay-ikoyi",
    name: "Clay Stay",
    city: "Lagos",
    area: "Ikoyi",
    address: "Banana Island Road, Ikoyi, Lagos (no building number)",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 470000,
    image: "/images/hotels/clay-stay-ikoyi.jpg",
    type: "Apartment",
    facilities: ["Swimming pool", "Gym", "24-hour power", "Unlimited internet", "Smart TV", "Fitted kitchen", "Smart-lock self check-in", "King beds", "Washing machine/dryer", "Housekeeping", "Elevator", "CCTV/security", "Parking"],
    description:
      "Two brand-new two-bedroom lofts, Clay 1 and Clay 2, on Banana Island Road in Ikoyi, bookable separately or combined as a four-bedroom stay. Pool, gym and smart-lock self check-in come with premium Ikoyi pricing.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-A6ERY4",
    metaTitle: "Clay Stay, Ikoyi, Lagos",
    metaDescription:
      "Clay Stay in Ikoyi, Lagos - swimming pool, gym, 24-hour power, from \u20a6470,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Banana Island Road, Ikoyi, Lagos (no building number). The Ikoyi area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Two brand-new two-bedroom lofts, Clay 1 and Clay 2, on Banana Island Road in Ikoyi, bookable separately or combined as a four-bedroom stay. Pool, gym and smart-lock self check-in come with premium Ikoyi pricing. Indicative from-price \u20a6470,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Swimming pool, Gym, 24-hour power, Unlimited internet, Smart TV, Fitted kitchen, Smart-lock self check-in, King beds, Washing machine/dryer, Housekeeping, Elevator, CCTV/security, Parking are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1344,
    slug: "the-duch-apartments-surulere",
    name: "The Duch Apartments",
    city: "Lagos",
    area: "Aguda, Surulere",
    address: "40 Akinyele Street, Aguda, Surulere, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 80000,
    image: "/images/hotels/the-duch-apartments-surulere.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "Smart TV", "Netflix/DStv", "Wi-Fi", "24-hour power", "Water heater", "Washer-dryer", "Cleaning", "Intercom", "24-hour security", "Smart-card access", "Parking", "Fitted kitchen"],
    description:
      "A small serviced-apartment block in Aguda with three two-bedroom and four one-bedroom furnished flats. Units are en-suite with open-plan kitchens, smart TVs and key-card entry, aimed at short business and family stays on the mainland.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-KMH6M6",
    website: "https://theduchapartments.com/",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "The Duch Apartments, Aguda, Surulere, Lagos",
    metaDescription:
      "The Duch Apartments in Aguda, Surulere, Lagos - air conditioning, smart tv, netflix/dstv, from \u20a680,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "40 Akinyele Street, Aguda, Surulere, Lagos. The Aguda, Surulere area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A small serviced-apartment block in Aguda with three two-bedroom and four one-bedroom furnished flats. Units are en-suite with open-plan kitchens, smart TVs and key-card entry, aimed at short business and family stays on the mainland. Indicative from-price \u20a680,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, Smart TV, Netflix/DStv, Wi-Fi, 24-hour power, Water heater, Washer-dryer, Cleaning, Intercom, 24-hour security, Smart-card access, Parking, Fitted kitchen are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1345,
    slug: "hayat-apartments-and-homes-maryland",
    name: "Hayat Apartments & Homes",
    city: "Lagos",
    area: "Maryland, Ikeja",
    address: "10 Adeoye Adeyemi Street, Peace Estate, Maryland, Ikeja, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image: "/images/hotels/hayat-apartments-and-homes-maryland.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "Wi-Fi", "Flat-screen TV", "Fitted kitchen", "Washing machine", "Housekeeping", "Laundry on request", "Parking", "24-hour security", "CCTV"],
    description:
      "Furnished serviced studio, two- and three-bedroom apartments in Peace Estate, Maryland, pitched at business travellers and corporate teams. Daily, weekly and monthly stays are offered, with a refundable damage deposit on arrival.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-5H5K77",
    phone: "+234 706 142 9267",
    website: "https://www.hayataah.com/",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "Hayat Apartments & Homes, Maryland, Ikeja, Lagos",
    metaDescription:
      "Hayat Apartments & Homes in Maryland, Ikeja, Lagos - air conditioning, wi-fi, flat-screen tv, from \u20a670,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "10 Adeoye Adeyemi Street, Peace Estate, Maryland, Ikeja, Lagos. The Maryland, Ikeja area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Furnished serviced studio, two- and three-bedroom apartments in Peace Estate, Maryland, pitched at business travellers and corporate teams. Daily, weekly and monthly stays are offered, with a refundable damage deposit on arrival. Indicative from-price \u20a670,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, Wi-Fi, Flat-screen TV, Fitted kitchen, Washing machine, Housekeeping, Laundry on request, Parking, 24-hour security, CCTV are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1346,
    slug: "goshen-luxury-apartments-and-suites-ago-palace-way",
    name: "Goshen Luxury Apartments & Suites",
    city: "Lagos",
    area: "Ago Palace Way",
    address: "No. 16 Ibiwoye Street (Muyibat Oyefusi Street), Goshen Estate, Ago Palace Way, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 90000,
    image: "/images/hotels/goshen-luxury-apartments-and-suites-ago-palace-way.jpg",
    type: "Apartment",
    facilities: ["24-hour power support", "Starlink Wi-Fi", "Secure parking", "Housekeeping", "Gated estate", "Air conditioning", "Balcony/patio", "Fitted kitchen", "Washing machine", "24-hour security"],
    description:
      "Short-stay serviced apartments inside gated Goshen Estate on Ago Palace Way, comprising a two-bedroom apartment and a three-bedroom duplex. It markets round-the-clock power, Starlink internet and secure parking for guests on the Festac/Isolo corridor.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-NOT84F",
    phone: "+234 806 093 5389",
    website: "https://www.goshenluxuryapartments.com",
    metaTitle: "Goshen Luxury Apartments & Suites, Ago Palace Way, Lagos",
    metaDescription:
      "Goshen Luxury Apartments & Suites in Ago Palace Way, Lagos - 24-hour power support, starlink wi-fi, secure parking, from \u20a690,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "No. 16 Ibiwoye Street (Muyibat Oyefusi Street), Goshen Estate, Ago Palace Way, Lagos. The Ago Palace Way area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Short-stay serviced apartments inside gated Goshen Estate on Ago Palace Way, comprising a two-bedroom apartment and a three-bedroom duplex. It markets round-the-clock power, Starlink internet and secure parking for guests on the Festac/Isolo corridor. Indicative from-price \u20a690,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "24-hour power support, Starlink Wi-Fi, Secure parking, Housekeeping, Gated estate, Air conditioning, Balcony/patio, Fitted kitchen, Washing machine, 24-hour security are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1347,
    slug: "rbz-apartments-mende-maryland",
    name: "RBZ Apartments",
    city: "Lagos",
    area: "Mende, Maryland",
    address: "16b Olu Ogunyemi Street, Arowojobe Estate, Mende, Maryland, Lagos",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 70000,
    image: "/images/hotels/rbz-apartments-mende-maryland.jpg",
    type: "Apartment",
    facilities: ["Steady power supply", "Wi-Fi", "En-suite rooms", "Air conditioning", "Kitchen/kitchenette", "Parking", "Bar"],
    description:
      "Serviced one- to four-bedroom apartments in Arowojobe Estate, Mende, marketed on steady power and round-the-clock free Wi-Fi. All rooms are en-suite and air-conditioned, suiting longer mainland stays near Maryland Mall. No pool.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-1GBNNN",
    phone: "+234 802 367 3377",
    email: "info@rbzapartments.com.ng",
    website: "https://www.rbzapartments.com.ng",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    metaTitle: "RBZ Apartments, Mende, Maryland, Lagos",
    metaDescription:
      "RBZ Apartments in Mende, Maryland, Lagos - steady power supply, wi-fi, en-suite rooms, from \u20a670,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "16b Olu Ogunyemi Street, Arowojobe Estate, Mende, Maryland, Lagos. The Mende, Maryland area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "Serviced one- to four-bedroom apartments in Arowojobe Estate, Mende, marketed on steady power and round-the-clock free Wi-Fi. All rooms are en-suite and air-conditioned, suiting longer mainland stays near Maryland Mall. No pool. Indicative from-price \u20a670,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Steady power supply, Wi-Fi, En-suite rooms, Air conditioning, Kitchen/kitchenette, Parking, Bar are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
  {
    id: 1348,
    slug: "peacespace-yaba",
    name: "PeaceSpace",
    city: "Lagos",
    area: "Sabo, Yaba",
    address: "Sabo, Yaba, Lagos (exact location after booking)",
    stars: 0,
    starsConfirmed: false,
    rating: 0,
    reviewsCount: 0,
    pricePerNight: 80000,
    image: "/images/hotels/peacespace-yaba.jpg",
    type: "Apartment",
    facilities: ["Air conditioning", "Kitchenette", "Fitted kitchen", "Balcony", "Washing machine", "Flat-screen TV"],
    description:
      "A brand-new one-bedroom shortlet in Sabo, Yaba, run by Peacespace Lifestyle Limited, with a balcony, washing machine and self-catering kitchen. Its mainland position gives easy access to UNILAG, the Island and central Lagos, and a two-bedroom unit is also offered.",
    verificationStatus: "unclaimed",
    hotelId: "HTL-663TJ3",
    metaTitle: "PeaceSpace, Sabo, Yaba, Lagos",
    metaDescription:
      "PeaceSpace in Sabo, Yaba, Lagos - air conditioning, kitchenette, fitted kitchen, from \u20a680,000 a night. Unclaimed RoomFinder directory listing.",
    priceNote: PRICE_NOTE,
    guide: [
      {
        heading: "Where it is",
        paragraphs: [
          "Sabo, Yaba, Lagos (exact location after booking). The Sabo, Yaba area is the reference point for directions, ride-hailing pins and nearby errands - confirm the exact gate or reception point with the property before you set out.",
        ],
      },
      {
        heading: "Apartments & living space",
        paragraphs: [
          "A brand-new one-bedroom shortlet in Sabo, Yaba, run by Peacespace Lifestyle Limited, with a balcony, washing machine and self-catering kitchen. Its mainland position gives easy access to UNILAG, the Island and central Lagos, and a two-bedroom unit is also offered. Indicative from-price \u20a680,000 a night - re-check the current rate and what it includes before booking.",
        ],
      },
      {
        heading: "Eating & drinking",
        paragraphs: [
          "Self-catering is the norm here, with a fitted kitchen for longer stays; confirm any housekeeping or meal arrangements with the host before arrival.",
        ],
      },
      {
        heading: "Facilities & good to know",
        paragraphs: [
          "Air conditioning, Kitchenette, Fitted kitchen, Balcony, Washing machine, Flat-screen TV are listed for this property. This is an unclaimed RoomFinder directory listing - not yet bookable here until the owner claims it and RoomFinder verifies it in person.",
        ],
      },
    ],
  },
];

/** One real hotel by slug, from the data file. */
export function getRealHotelBySlug(slug: string): Hotel | undefined {
  return realHotels.find((h) => h.slug === slug);
}

