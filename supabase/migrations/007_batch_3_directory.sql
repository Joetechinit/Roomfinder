-- RoomFinder migration 007 — batch 3 directory listings.
-- Run AFTER migrations 001, 002, 003, 004, 005 and 006, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 23 batch-3 properties (6 Dec 2026, third batch under the
--   daily rule: 15 hotels + 8 apartments, ids 1036-1058 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- Why 23, not 25: two apartment candidates (Novara Apartments, House 4
--   Apartments) were held back — verified only from the operator's own
--   site + brochure, no independent second source found. See
--   docs/lagos-batch-3-research.md. They are recorded in the registry as
--   held-back, not rejected, and may join a later batch if a second
--   source turns up.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- Star ratings marked false are unconfirmed or disputed and the site
-- never displays them. Properties without a verified official photo
-- use a unique generated stand-in image hosted in-repo at
-- /images/hotels/<slug>.jpg (Inagbe, MISAN, Monty Suites, Westwood,
-- 234Lofts) or /images/hotels/the-double-h.webp (The Double H — its
-- official photo, downloaded because the operator's site bot-blocks
-- non-browser fetches); replace with real photos at claim time.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lagos-marriott-hotel-ikeja', 'Lagos Marriott Hotel Ikeja', 'Luxury', 'Lagos',
  'Ikeja GRA', '122 Joel Ogunnaike Street, Ikeja GRA, Lagos', 4, false,
  0, 0, 290000, 'https://cache.marriott.com/content/dam/marriott-renditions/LOSLG/loslg-exterior-9338-hor-wide.jpg',
  ARRAY['Swimming pool', 'Spa', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Room service', 'Business centre', 'Laundry service'],
  'A polished conference hotel in the heart of Ikeja GRA, a short drive from both Lagos airports. Its rooms and suites are modern and calm, with city views, strong Wi-Fi and the option of club-level access to the M Club lounge. Days here revolve around the outdoor pool, the Isade Spa and four restaurants and bars, while seven meeting rooms make it a natural base for conferences and business travel.',
  'unclaimed', 'HTL-K7M2QX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-awolowo-way', 'Presken Hotels @Awolowo Way', 'Boutique', 'Lagos',
  'Allen, Ikeja', '144 Obafemi Awolowo Way, Allen, Ikeja, Lagos', 3, false,
  0, 0, 90500, 'https://preskenhotels.com/images/post/AWOLOWO%20PIC.jpg-1761829143689.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi'],
  'A smart business hotel on Obafemi Awolowo Way in Allen, Ikeja, minutes from Computer Village and the Kalakuta Museum. Its family-sized rooms come with air conditioning, flat-screen TVs and work desks, and the building holds a restaurant, bar and swimming pool under one roof. It suits travellers who want to be in the middle of Ikeja''s commercial streets without paying five-star rates.',
  'unclaimed', 'HTL-P9W4RD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'citiheight-hotel', 'Citiheight Hotel', 'Boutique', 'Lagos',
  'Opebi, Ikeja', '6 Sheraton Link Road, Opebi, Ikeja, Lagos', 4, false,
  0, 0, 85500, 'https://citiheighthotel.com/assets/img/exterior.jpg',
  ARRAY['Swimming pool', 'Gym', 'Spa', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Conference rooms'],
  'A calm, design-led boutique hotel on a quiet street in Opebi, Ikeja, built around the idea of affordable luxury. Its 60 king-bed rooms and suites are bright and contemporary, and the hotel packs a restaurant, lobby bar, outdoor pool, gym and spa into one compact address. It is an easy walk from the shops and restaurants of Ikeja GRA and a short drive from the airport.',
  'unclaimed', 'HTL-C8H3TN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'epe-resort-and-spa', 'Epe Resort and Spa', 'Luxury', 'Lagos',
  'Epe', 'Itoikin Road (Ikorodu–Epe Road), opposite Lagos State Driving Institute, Epe, Lagos', 3, false,
  0, 0, 138000, 'https://eperesort.com/wp-content/uploads/2018/10/Deluxe-Garden-Room-1.jpg',
  ARRAY['Swimming pool', 'Spa', 'Restaurant', 'Bar', 'Parking', 'Conference rooms'],
  'A garden resort on the edge of Lagos in Epe, built for slow weekends rather than city pace: 40 rooms and suites set among lawns, with a spa, pools and a restaurant on site. It suits couples, small retreats and anyone who wants fresh air, a good breakfast and an early night after a day by the water. The drive from central Lagos is the trade-off — plan it as a proper getaway, not a stopover.',
  'unclaimed', 'HTL-E5P7VK'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-dover-hotel-ikeja', 'The Dover Hotel', 'Budget', 'Lagos',
  'Allen / Adeniyi Jones, Ikeja', '14 Aromire Street, off Adeniyi Jones, by Allen Roundabout, Ikeja, Lagos', 3, false,
  0, 0, 90000, 'https://thedoverhotels.com/wp-content/uploads/2023/10/executive-room.jpeg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Conference rooms'],
  'A dependable mid-range hotel off Adeniyi Jones in Ikeja, a short walk from Allen Avenue''s shops and event venues. Its 100-plus rooms run from standard doubles to executive and presidential suites, all air-conditioned with flat-screen TVs, and the hotel adds a restaurant, VIP bar, gym, swimming pool and conference hall. It is a practical pick for short business stays and guests attending events on the Allen axis.',
  'unclaimed', 'HTL-D2V8JM'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-dover-hotel-lekki', 'The Dover Hotel', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'Plot 10, Road 16, Olubunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos', 3, false,
  0, 0, 95000, 'https://thedoverhotels.com/wp-content/uploads/2025/10/rm14-1.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Laundry service', 'Room service'],
  'Set on a quiet residential street in Lekki Phase 1, The Dover Hotel is a boutique stay built around calm and comfort, with its name taken from the dove as a symbol of peace. Rooms are dressed in warm, classic style and the hotel makes much of its memory-foam beds, which it says adjust to the sleeper''s body. With a pool, gym, restaurant and bar on site, it works equally well as a restful weekend base and a comfortable business stop a short drive from the Admiralty Way restaurants and the Lekki–Ikoyi link bridge.',
  'unclaimed', 'HTL-D9L3KF'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'la-campagne-tropicana-beach-resort', 'La Campagne Tropicana Beach Resort', 'Luxury', 'Lagos',
  'Ibeju-Lekki', 'Ikegun, off Lekki–Epe Expressway, Ibeju-Lekki, Lagos', 0, false,
  0, 0, 150000, 'https://lacampagnetropicana.com/asset/img/slider-7.jpg',
  ARRAY['Swimming pool', 'Private beach', 'Restaurant', 'Bar', 'Conference rooms'],
  'Spread across 65 acres of palm-fringed beach, lagoon and mangrove forest at Ikegun, La Campagne Tropicana is Lagos''s best-known African-themed resort, where stays are in named chalets rather than hotel rooms — from ocean-facing duplexes to treehouses with private pools and the famous mud-built Amosan houses. Days here are filled with beach time, lagoon kayaking, horse riding and boat cruises, and the resort is a popular pick for honeymoons, family getaways and corporate retreats that want nature without leaving Lagos State.',
  'unclaimed', 'HTL-L6C8TQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'inagbe-grand-resorts-leisure', 'Inagbe Grand Resorts & Leisure', 'Luxury', 'Lagos',
  'Amuwo-Odofin (Inagbe Island / Snake Island)', 'Inagbe Island, Snake Island, opposite NigerDock, Amuwo-Odofin LGA, Lagos', 0, false,
  0, 0, 75000, '/images/hotels/inagbe-grand-resorts-leisure.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Tennis court', 'Conference rooms'],
  'Reached only by boat, Inagbe Grand Resorts & Leisure sits on its own island between the Lagos Lagoon and the Atlantic Ocean, a short ride from Ikoyi yet a world away from the city''s traffic. The resort''s chalets range from standard rooms to six-bedroom family chalets, set among landscaped grounds with a beach, pools and a long list of outdoor activities. It is a natural choice for weekend escapes, group retreats and celebrations that want privacy, water views and space to spread out.',
  'unclaimed', 'HTL-I4N9GB'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'whispering-palms-resort-badagry', 'Whispering Palms Resort', 'Luxury', 'Lagos',
  'Badagry', 'Iworo Road, off Aradagun Bus Stop, Lagos–Badagry Expressway, Iworo, Badagry, Lagos', 0, false,
  0, 0, 100000, 'https://bookings.whisperingpalmsresort.com/38-large_default/poolside-rooms.jpg',
  ARRAY['Swimming pool', 'Restaurant'],
  'A family-owned resort on the Badagry lagoon, Whispering Palms began in the 1980s as a handful of chalets and has grown into a 122-room retreat wrapped in palm trees and quiet water. Days are slow here: the pool, the waterfront restaurant, boat rides on the lagoon and the resort''s own mini museum and art gallery. Its setting also makes it the most comfortable base for exploring Badagry''s history — the Slave Museum and the Point of No Return are a short trip away.',
  'unclaimed', 'HTL-W3P5HM'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'misan-hotel-lekki', 'MISAN Hotel', 'Boutique', 'Lagos',
  'Lekki Phase 1', '3 Grace Anjous Drive, off Adebayo Doherty Road, Lekki Phase 1, Lagos', 3, false,
  0, 0, 95000, '/images/hotels/misan-hotel-lekki.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Gym', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Business centre', 'Laundry service'],
  'A compact boutique hotel on a quiet Lekki Phase 1 side street, MISAN Hotel offers modern rooms and suites with kitchenettes, a rarity at this size that makes it a comfortable pick for longer stays. An outdoor pool, gym, restaurant and bar cover the essentials, while the location puts guests within walking distance of Oniru Beach and a short drive of the shops and restaurants along Admiralty Way. It is a practical, good-value base for business trips and unhurried Lekki weekends alike.',
  'unclaimed', 'HTL-M8S2XD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'monty-suites-lekki', 'Monty Suites Lekki', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'Plot 16, Adebayo Doherty Road, off Admiralty Way, Lekki Phase 1, Lagos', 3, false,
  0, 0, 158700, '/images/hotels/monty-suites-lekki.jpg',
  ARRAY['Free Wi-Fi', 'Restaurant', 'Bar', 'Parking', 'Conference rooms'],
  'Tucked just off Admiralty Way, Monty Suites Lekki is a compact, modern boutique hotel that suits both short business trips and relaxed weekend stays. Its rooms are bright and simply finished, with queen beds and the kind of steady comforts — reliable Wi-Fi, backup power, a restaurant and bar downstairs — that make a Lekki base easy to live in. The hotel sits in the heart of Lekki Phase 1, so cafés, shops and the Admiralty Way strip are all a short walk or quick ride away.',
  'unclaimed', 'HTL-M6T9YV'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'westwood-hotel-ikoyi', 'The Westwood Hotel Ikoyi', 'Boutique', 'Lagos',
  'Ikoyi', '22 Awolowo Road, Ikoyi, Lagos', 4, false,
  0, 0, 174000, '/images/hotels/westwood-hotel-ikoyi.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Gym', 'Free Wi-Fi', 'Parking', 'Business centre', 'Laundry service'],
  'Standing on Awolowo Road since 1959, the Westwood is one of Ikoyi''s older hotels, set right on the edge of the Lagos Lagoon with a jetty of its own. Its 52 rooms range from standard doubles to suites, and the newer Aqua Vista waterfront restaurant, bar and lounge has made the property a dining and nightlife draw as well as a place to sleep. It suits travellers who want old-Ikoyi character, a lagoon breeze and easy reach of the Motor Boat Club and Ikoyi''s embassy quarter.',
  'unclaimed', 'HTL-W7K4NC'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'leola-hotel', 'L''eola Hotel', 'Boutique', 'Lagos',
  'Maryland, Ikeja', '1 Mogambo Close, Maryland Estate, Ikeja, Lagos', 4, true,
  0, 0, 165000, 'https://leola.ng/wp-content/themes/leola/assets/images/landing-exterior.webp',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Gym', 'Free Wi-Fi', 'Parking', 'Business centre', 'Conference rooms', 'Room service', 'Laundry service'],
  'Set on a calm close inside Maryland Estate, L''eola is a boutique hotel that trades bustle for breathing room while staying minutes from Ikeja''s business heart and the airport. Formerly the Protea Leadway, it now flies the Mantis Collection flag, with warm contemporary interiors, an infinity pool made for slow afternoons and a restaurant that draws locals as well as guests. It is a natural pick for business travellers who want Ikeja without the noise, and for small conferences that need proper meeting space.',
  'unclaimed', 'HTL-L3E6ZB'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lagos-airport-hotel', 'Lagos Airport Hotel', 'Budget', 'Lagos',
  'Ikeja', '111 Obafemi Awolowo Way, Ikeja, Lagos', 3, false,
  0, 0, 70000, 'https://www.lagosairporthotel.com.ng/images/slider-1.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Free Wi-Fi', 'Parking', 'Laundry service'],
  'A Lagos landmark on Obafemi Awolowo Way, the Lagos Airport Hotel has welcomed travellers since the early days of the city''s aviation growth, and its position — minutes from the airport and Ikeja City Mall — is still its strongest card. The hotel pairs a big outdoor pool and several restaurants with straightforward, good-value rooms, making it a practical base for early flights, layovers and mainland business. It is run by Lagos Airport Hotel Ltd, a subsidiary of Odu''a Investment Company.',
  'unclaimed', 'HTL-A9H5FQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-delborough-lagos', 'The Delborough Lagos', 'Luxury', 'Lagos',
  'Victoria Island', 'House 1, Plot 1501, Itirin Court I, off Bishop Aboyade Cole Street, Victoria Island, Lagos', 5, false,
  0, 0, 311541, 'https://thedelborough.com/img/rooms/deluxe%20single.jpg',
  ARRAY['Swimming pool', 'Spa', 'Gym', 'Restaurant', 'Bar', 'Room service', 'Private cinema'],
  'Opened in late 2023 to considerable fanfare, The Delborough is a compact five-storey luxury hotel on a quiet Victoria Island court, built for guests who want privacy, polish and personal service rather than scale. Its 33 rooms and suites run from deluxe singles to the Ambassador Suite, and the house leans into experiences: dinner at DANI Restaurant, cocktails on the rooftop, treatments at the Cecilia Spa, and films in the private POD Cinema. With a luxury chauffeur fleet and round-the-clock service, it pitches itself as Lagos''s most exclusive address.',
  'unclaimed', 'HTL-D4B8RW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-double-h', 'The Double H', 'Apartment', 'Lagos',
  'Eko Atlantic City', 'Eko Pearl Towers, Eko Atlantic City, Victoria Island, Lagos', 0, false,
  0, 0, 40000, '/images/hotels/the-double-h.webp',
  ARRAY['Free Wi-Fi', 'Kitchenette', 'Swimming pool', 'Gym', 'Private cinema'],
  'The Double H is a Lagos short-let brand running six serviced apartments in three of the city''s most sought-after spots: the oceanfront Eko Pearl Towers in Eko Atlantic City, and two gated estates in Lekki. Every unit comes with its own private cinema, a full kitchen and smart-home touches, aimed squarely at travellers who want a home rather than a hotel room. Stays run from a single night to a full year, with a concierge team that handles flights, cars and local experiences.',
  'unclaimed', 'HTL-D2H6KJ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-seasons-21', 'The Seasons 21', 'Apartment', 'Lagos',
  'Lekki Phase 1', '21 Ichie Mike Ejezie Street, Lekki Phase 1, Lagos', 0, false,
  0, 0, 90000, 'https://static.wixstatic.com/media/19c327_10e5984e8f0d40579125fedd0914849e~mv2.webp/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/The%20Seasons-21.webp',
  ARRAY['Swimming pool', 'Spa', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Room service', 'Laundry service'],
  'The Seasons 21 sits on a quiet Lekki Phase 1 street and pairs apartment-style living with hotel-style services: a rooftop bistro beside a lit-up pool, a small spa, a restaurant and a front desk that never closes. Rooms come in four design themes, from warm and earthy to dark and dramatic, each with its own character. It suits travellers who want a calm base that is still minutes from Admiralty Way''s restaurants and nightlife.',
  'unclaimed', 'HTL-S7N3VF'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sigmabase-apartments', 'Sigmabase Apartments', 'Apartment', 'Lagos',
  'Victoria Island', '7/9 Molade Okoya Street, off Ajose Adeogun, Victoria Island, Lagos', 0, false,
  0, 0, 86000, 'https://heristays.com/wp-content/uploads/2024/05/29.png',
  ARRAY['Free Wi-Fi', 'Kitchenette', 'Gym', 'Swimming pool', 'Spa', 'Restaurant', 'Conference rooms', 'Parking'],
  'Sigmabase is Heristays'' Victoria Island address: a serviced apartment building with studios and one-bedroom flats, a gym, a pool, a spa and a restaurant under the same roof. It is built for business travellers who want a proper kitchen and living space a short drive from the island''s banks, offices and embassies. Everything is serviced, from daily power and fast internet to regular cleaning and linen changes.',
  'unclaimed', 'HTL-S9G5MX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'firenze-apartments', 'Firenze Apartments', 'Apartment', 'Lagos',
  'Ikate', '29 Ayinke George Street, Ikate, Lekki, Lagos', 0, false,
  0, 0, 184600, 'https://heristays.com/wp-content/uploads/2024/05/62.png',
  ARRAY['Free Wi-Fi', 'Kitchenette', 'Parking'],
  'Firenze is a quiet, gated apartment block in Ikate, a short walk from the Lekki Spar hypermarket and minutes from the Lekki-Epe Expressway. Its three-bedroom apartments are aimed at families and groups who want space, a real kitchen and reliable power without paying hotel prices for three rooms. Heristays runs the building with regular cleaning, linen refreshes and round-the-clock security.',
  'unclaimed', 'HTL-F2R8TN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'perugia-apartments', 'Perugia Apartments', 'Apartment', 'Lagos',
  'Lekki Phase 1', '4 Patience Olukayode Close, Lekki Phase 1, Lagos', 0, false,
  0, 0, 84000, 'https://heristays.com/wp-content/uploads/2024/05/68.png',
  ARRAY['Free Wi-Fi', 'Kitchenette', 'Parking'],
  'Perugia is a small, serviced apartment building tucked into a quiet close in Lekki Phase 1, run by Heristays. Its one- and two-bedroom flats are furnished for comfortable longer stays, with full kitchens, fast internet and round-the-clock power. The location keeps guests close to Admiralty Way''s restaurants and nightlife while the close itself stays residential and calm.',
  'unclaimed', 'HTL-P6Q3ZD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lekki-footprint-apartments', 'Lekki Footprint Apartments', 'Apartment', 'Lagos',
  'Lekki Phase 1', '21 Awudu Ekpekha Street, off Admiralty Way, Lekki Phase 1, Lagos', 0, false,
  0, 0, 85000, 'https://heristays.com/wp-content/uploads/2022/04/bedroom.jpg',
  ARRAY['Free Wi-Fi', 'Kitchenette', 'Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Parking', 'Laundry service'],
  'Lekki Footprint is one of the larger serviced apartment blocks in Lekki Phase 1, with around 80 furnished one- and two-bedroom flats behind a gated, access-controlled entrance off Admiralty Way. It is a practical choice for frequent travellers: solid value, reliable power and internet, and a central spot within walking distance of the area''s restaurants, galleries and shops. A pool, gym and restaurant round out a stay that feels closer to a small hotel than a rented flat.',
  'unclaimed', 'HTL-F8K4WP'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sujimoto-residences', 'Sujimoto Residences', 'Apartment', 'Lagos',
  'Ikoyi', '23 MacDonald Road, Old Ikoyi, Lagos', 0, false,
  0, 0, 150000, 'https://sujimotonig.com/wp-content/uploads/2024/07/FUP_8562-1024x728-1.jpg',
  ARRAY['Swimming pool', 'Gym', 'Private chef', 'Concierge'],
  'Sujimoto Residences is the short-let arm of one of Lagos''s best-known luxury developers, set on MacDonald Road in Old Ikoyi. Its one-, two- and three-bedroom apartments run to 300 square metres for the three-bed, with marble floors, Italian fittings and floor-to-ceiling windows, plus a stationed private chef, a concierge team and a gym and pool. It pitches itself as five-star hotel service with the space of a home, at a fraction of the price of a comparable hotel suite.',
  'unclaimed', 'HTL-S3J7HB'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  '234lofts-resort', '234Lofts Resort', 'Apartment', 'Lagos',
  'Ikate', 'Oba Elegushi Beach Road, Ikate, Lekki, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/234lofts-resort.jpg',
  ARRAY['Swimming pool', 'Gym', 'Free Wi-Fi', 'Restaurant', 'Spa'],
  '234Lofts is a small beachfront resort in Ikate made up of twelve one-bedroom lofts, each with a living area downstairs, a bedroom upstairs and a private balcony facing the pool or the ocean. The nightly rate includes breakfast for two and access to the pool and gym, and the resort stays open round the clock with direct beach access. It is built for couples and small groups who want a weekend by the water without leaving the city.',
  'unclaimed', 'HTL-L9T2QV'
)
on conflict (slug) do nothing;
