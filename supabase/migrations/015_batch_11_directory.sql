-- RoomFinder migration 015 — batch 11 directory listings.
-- Run AFTER migrations 001-014, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-11 properties (14 Dec 2026, eleventh batch under
--   the daily rule: 15 hotels + 10 apartments, ids 1224-1248 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007 (batch 3) through 014 (batch 10) still need
--   manual runs too — the Supabase properties table still holds only
--   the 35 batch-1+2 rows as of 14 Dec 2026, because the
--   apply-migrations GitHub workflow is not yet in the repo (PAT lacks
--   the workflow scope) and its SUPABASE_DB_URL secret is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- No confirmed star rating in this batch (stars_confirmed false).
-- Images: 8 official photos + 17 unique generated stand-ins, all
-- hosted in-repo at /images/hotels/<slug>.jpg. Replace stand-ins
-- with real photos at claim time. No new remotePatterns hosts.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'offshoreroomz-hotel-agege', 'Offshoreroomz Hotel', 'Budget', 'Lagos',
  'Agege', '1 Odumosu Street, off Iju Road, Agege, Lagos', 0, false,
  0, 0, 25000, '/images/hotels/offshoreroomz-hotel-agege.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Air Conditioning', 'Room Service', 'Wireless Internet'],
  'A budget hotel on Odumosu Street off Iju Road in Agege, aimed at value-conscious travellers on Lagos''s north-west mainland. It has an on-site restaurant serving local and continental dishes, plus a bar/lounge and room service.',
  'unclaimed', 'HTL-DM5I8Y'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'dipri-suites-festac', 'Dipri Suites', 'Budget', 'Lagos',
  'Festac Town', 'No 1, 3rd Avenue, U Close, Festac Town, Lagos', 0, false,
  0, 0, 28875, '/images/hotels/dipri-suites-festac.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Air Conditioning', 'Wireless Internet', 'Parking', '24-hour Electricity', 'Car Hire', 'Refrigerator', 'Cable TV', 'Security'],
  'A 24-room suites hotel on 3rd Avenue in Festac Town, serving business and leisure stays in the Amuwo-Odofin area. It offers a restaurant, bar/lounge, parking and 24-hour power.',
  'unclaimed', 'HTL-KTXAEW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'rollykings-hotel-and-suites-badagry', 'Rollykings Hotel and Suites', 'Budget', 'Lagos',
  'Badagry', 'John Olubukola Ajani Close, off Old Badagry Express Way, Badagry, Lagos', 0, false,
  0, 0, 19800, '/images/hotels/rollykings-hotel-and-suites-badagry.jpg',
  ARRAY['Swimming Pool', 'Gym', 'Bar/Restaurant', 'Air Conditioning', 'Wireless Internet', 'Parking', 'Breakfast', 'Cable TV', 'Work Desk'],
  'A hotel and suites property off the Old Badagry Express Way, with a pool, gym and bar/restaurant. Standard rooms include a sitting sofa, cable TV and breakfast options at a pocket-friendly rate.',
  'unclaimed', 'HTL-0USGCD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sun-on-hotel-opebi-ikeja', 'Sun On Hotel', 'Boutique', 'Lagos',
  'Opebi, Ikeja', '93B Opebi Road, Ikeja, Lagos', 3, false,
  0, 0, 22000, '/images/hotels/sun-on-hotel-opebi-ikeja.jpg',
  ARRAY['Restaurant', 'Bar', 'Air Conditioning', 'Wireless Internet', 'Parking', '24-hour Electricity', 'Room Service', 'Laundry', 'Breakfast', 'DSTV', 'Refrigerator', 'Security'],
  'A suite-style hotel at 93B Opebi Road in Ikeja with five room categories from Standard to Royal Suite. It has a restaurant, bar, ample guarded parking and standby power.',
  'unclaimed', 'HTL-B292C9'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'maple-hotel-lekki-phase-1', 'Maple Hotel', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'Plot 8, Fatai Idowu Arobieke Street, off Admiralty Road, Lekki Phase 1, Lagos', 3, false,
  0, 0, 90000, '/images/hotels/maple-hotel-lekki-phase-1.jpg',
  ARRAY['Restaurant', 'Bush Bar/Bar/Lounge', 'Conference Room', 'Gym', 'Air Conditioning', 'Wireless Internet', 'Parking', '24-hour Electricity', 'Room Service', 'Laundry', 'Continental Breakfast', 'Security', 'Safe Deposit Box'],
  'A boutique hotel off Admiralty Road in Lekki Phase 1, also known as Maple Cottage, in a quiet residential setting. It has a restaurant, bush bar, conference room and gym.',
  'unclaimed', 'HTL-HHWL6W'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'angel-hotel-victoria-island', 'Angel Hotel', 'Luxury', 'Lagos',
  'Victoria Island', 'Plot 836 Adetokunbo Ademola Street, Victoria Island, Lagos', 5, false,
  0, 0, 120000, '/images/hotels/angel-hotel-victoria-island.jpg',
  ARRAY['Restaurant', '24-hour Bar', 'Outdoor Swimming Pool', 'Garden Lounge', 'Room Service', 'Wireless Internet', 'Parking'],
  'A bespoke luxury hotel in the heart of Victoria Island, surrounded by greenery on Adetokunbo Ademola Street. It centres on its continental restaurant and 24-hour bar, with poolside dining and a quiet garden lounge inside the business district.',
  'unclaimed', 'HTL-HGXBK5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'aso-rock-hotel-ikotun', 'Aso Rock Hotel', 'Budget', 'Lagos',
  'Ikotun', '37 Abaranje Road, Ikotun, Alimosho, Lagos', 3, false,
  0, 0, 40000, '/images/hotels/aso-rock-hotel-ikotun.jpg',
  ARRAY['Restaurant', 'Bar', 'Nightclub', 'Lounge', 'Outdoor Swimming Pool', 'Laundry', '24-hour Security'],
  'A long-standing Ikotun hotel on Abaranje Road known locally as much for its nightlife as its rooms. Guests get a pool, lounge and nightclub on site, making it a social base for the Alimosho and Ijegun axis rather than a quiet retreat.',
  'unclaimed', 'HTL-HYMGHZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'excellence-hotel-ogba', 'Excellence Hotel and Conference Centre', 'Boutique', 'Lagos',
  'Ogba-Aguda, Ikeja', 'Ijaiye/Isheri Road, Ogba-Aguda, Ikeja, Lagos', 3, false,
  0, 0, 81000, '/images/hotels/excellence-hotel-ogba.jpg',
  ARRAY['Swimming Pool', 'Fitness Centre/Gym', 'Restaurant', 'Conference/Meeting Rooms', 'Business Cafe', 'Car Hire', 'Car Wash', 'Air Conditioning'],
  'A hotel and conference centre on landscaped grounds in Ogba-Aguda, long used for workshops and events on the Ikeja mainland. Rooms have private balconies, and the pool, gym and meeting spaces make it as much a venue as a place to sleep.',
  'unclaimed', 'HTL-O1EJFM'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'greenbelt-hotel-and-suites-agege', 'Greenbelt Hotel and Suites', 'Budget', 'Lagos',
  'Agege', '5 Mathew Street, off Ogba Road, Agege, Lagos', 0, false,
  0, 0, 33000, '/images/hotels/greenbelt-hotel-and-suites-agege.jpg',
  ARRAY['Restaurant', 'Outdoor Lounge & Bar', 'Breakfast', 'Wireless Internet', 'Secure Parking', '24-hour Room Service', 'Snooker'],
  'A modern Agege hotel off Ogba Road for business and leisure travellers on the Agege-Ogba axis. Rooms come with air conditioning, smart TV, fridge, complimentary Wi-Fi and daily breakfast, with a restaurant and outdoor bar on site.',
  'unclaimed', 'HTL-WWWZTM'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sheriffyt-royale-hotel-ikorodu', 'Sheriffyt Royale Hotel and Suites', 'Budget', 'Lagos',
  'Odogunyan, Ikorodu', 'No. 95/97 Shagamu Road, Odogunyan, beside LASPOTECH, Ikorodu, Lagos', 3, false,
  0, 0, 25000, '/images/hotels/sheriffyt-royale-hotel-ikorodu.jpg',
  ARRAY['Restaurant', 'Bars', 'Wireless Internet', 'Laundry', '24-hour Electricity', 'Banquet/Mini Halls', 'Poolside Event Space'],
  'An Ikorodu hotel and events property beside the polytechnic at Odogunyan on the Shagamu Road corridor. It combines suites with a restaurant, bars and hireable halls, suiting visitors with business in Odogunyan rather than central Lagos.',
  'unclaimed', 'HTL-NDALXV'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'boss-hotels-suites-oshodi-isolo', 'BOSS Hotels & Suites', 'Budget', 'Lagos',
  'Oshodi-Isolo', '14/18 Oseni Agoro Street, Oshodi-Isolo, Lagos', 0, false,
  0, 0, 15000, '/images/hotels/boss-hotels-suites-oshodi-isolo.jpg',
  ARRAY['Rooftop Swimming Pool', 'Restaurant', 'Bar/Lounges', 'Fitness Centre', 'Conference/Event Space', 'Wireless Internet', '24-hour Room Service', '24-hour Front Desk', 'Airport Transfer', 'Laundry'],
  'A lively mainland hotel in Oshodi-Isolo, positioned by its own site as about 15 minutes from Murtala Muhammed International Airport. It leans into nightlife as much as lodging, with three lounges, weekly entertainment and a rooftop pool above the rooms.',
  'unclaimed', 'HTL-JI0V2D'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'brighams-suites-festac', 'Brighams Suites', 'Boutique', 'Lagos',
  'Festac Town', 'Plot 854, 1st Avenue, A1 Close, Festac Town, Lagos', 3, false,
  0, 0, 44000, '/images/hotels/brighams-suites-festac.jpg',
  ARRAY['Swimming Pool', 'Restaurant', 'Bar', 'Fitness Centre/Gym', 'Parking', 'Wireless Internet', 'Laundry', 'Business Centre', 'Event/Terrace Space'],
  'A suites-style hotel on 1st Avenue in Festac Town, a short walk from the avenue''s shops and eateries. Rooms run from Royale up to a penthouse, with a pool, restaurant and bar on site.',
  'unclaimed', 'HTL-7XJVJ4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hilton-euphoria-hotel-egbeda', 'Hilton Euphoria Hotel', 'Luxury', 'Lagos',
  'Egbeda (Gowon Estate)', 'Plot 18, 21 Road, Gowon Estate, Egbeda, Lagos', 3, false,
  0, 0, 56925, '/images/hotels/hilton-euphoria-hotel-egbeda.jpg',
  ARRAY['Swimming Pool', 'Rooftop Bar', 'Restaurant', 'Fitness Gym', 'Conference Rooms', 'Night Club', 'Wireless Internet', 'Parking', '24-hour Front Desk', 'Laundry'],
  'A newer, polished hotel in Gowon Estate, Egbeda, opened in 2024 according to its own story page, with a pool, rooftop bar and nightclub. It is one of the most full-service options on this side of Alimosho.',
  'unclaimed', 'HTL-72ZRQI'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'kingscelia-hotel-suites-yaba', 'KingsCelia Hotel & Suites', 'Boutique', 'Lagos',
  'Yaba (Jibowu)', 'No. 8 Jibowu Street, Yaba, Lagos', 3, false,
  0, 0, 40000, '/images/hotels/kingscelia-hotel-suites-yaba.jpg',
  ARRAY['Rooftop Swimming Pool and Terrace', 'Restaurant', 'Bar', 'VIP Lounge', 'Event Hall', 'Snooker Room', 'Secure Gated Parking', '24-hour Reception', 'Wireless Internet', 'Air Conditioning'],
  'A gated boutique hotel on Jibowu Street, minutes from Yaba''s commercial and university districts, built around a lit poolside courtyard. Four room categories run from Standard to a two-room Super Executive Suite.',
  'unclaimed', 'HTL-KKN9JQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'class-suites-ogudu-ojota', 'Class Suites Ogudu', 'Budget', 'Lagos',
  'Ogudu / Ojota', '36 Buari Street, off Ogudu Road, Ogudu, Lagos', 0, false,
  0, 0, 22800, '/images/hotels/class-suites-ogudu-ojota.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Meeting Rooms', 'Wireless Internet', 'Breakfast', 'Parking', 'Air Conditioning', '24-hour Front Desk', 'Laundry'],
  'A small, quiet Class Suites branch on Buari Street off Ogudu Road, on the Ojota side of Kosofe, with about 15 rooms. It suits travellers who want a calm mainland base near Ikeja and Maryland without Ikeja prices.',
  'unclaimed', 'HTL-PUJWKJ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'nimbus-nook-apartments-ikeja-gra', 'Nimbus Nook Apartments', 'Apartment', 'Lagos',
  'Ikeja GRA', '13b Ladoke Akintola Road, GRA, Ikeja, Lagos', 0, false,
  0, 0, 170000, '/images/hotels/nimbus-nook-apartments-ikeja-gra.jpg',
  ARRAY['Swimming pool', 'Fitness studio', 'Outdoor bar/lounge', '24/7 power', 'Wi-Fi', 'Netflix', 'Secure parking', 'Gated compound', 'Fitted kitchen', 'Housekeeping'],
  'Three named two-bedroom serviced apartments in Ikeja GRA, each sleeping four, arranged around a pool and fitness studio. It is a polished mainland base for airport trips, government and corporate visits, and family stays that need more room than a hotel.',
  'unclaimed', 'HTL-VP5MJF'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'pearls-end-apartments-oniru', 'Pearls End Apartments', 'Apartment', 'Lagos',
  'Oniru, Victoria Island', 'Plot 9, Modupe Odunlami Street, Oniru, Lagos', 0, false,
  0, 0, 60000, '/images/hotels/pearls-end-apartments-oniru.jpg',
  ARRAY['Swimming pool', 'Gym', '24/7 power', 'Wi-Fi', 'Netflix', 'DStv', 'Equipped kitchen', 'Washing machine', 'Daily cleaning', 'Security', 'Workspace'],
  'Themed studio to three-bedroom serviced suites in Oniru, between Victoria Island offices and Lekki Phase 1. Pool, gym, daily cleaning and workspace facilities make it suitable for business stays and longer Island visits.',
  'unclaimed', 'HTL-GGTYY0'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'tw-residence-surulere', 'T.W Residence', 'Apartment', 'Lagos',
  'Iponri, Surulere', 'Olaleye Estate, Iponri, Surulere, Lagos', 0, false,
  0, 0, 230000, '/images/hotels/tw-residence-surulere.jpg',
  ARRAY['24-hour solar power', 'Gated estate', 'Wi-Fi', 'Equipped kitchen', 'Washer', 'Smart TV', 'Parking', 'En-suite bedrooms'],
  'Two identical three-bedroom apartments in Olaleye Estate, Iponri, each sleeping up to six with en-suite bedrooms. Solar power, a full kitchen and gated-estate setting suit families and groups wanting Surulere access with apartment space.',
  'unclaimed', 'HTL-2IUHIG'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'debras-suites-badagry', 'Debra''s Suites', 'Apartment', 'Lagos',
  'Ajara-Topa, Badagry', 'Ajara-Topa, Badagry, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/debras-suites-badagry.jpg',
  ARRAY['Backup power', 'Wi-Fi', 'Air conditioning', 'Equipped kitchen', 'Hot water', 'Flat-screen TV', 'Gated compound', '24/7 security', 'Parking'],
  'Four serviced units in Badagry - two studios and two two-bedroom retreats - managed through BookTala. Kitchens, backup power and gated security make it a practical base for Badagry heritage visits and family stays in the far west of Lagos.',
  'unclaimed', 'HTL-27PLT4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'citiscape-apartment-opebi-ikeja', 'Citiscape Apartment', 'Apartment', 'Lagos',
  'Opebi, Ikeja', '3 A&B Folorunsho Kuku Street, Opebi, Ikeja, Lagos', 0, false,
  0, 0, 90000, '/images/hotels/citiscape-apartment-opebi-ikeja.jpg',
  ARRAY['Swimming pool', 'Equipped kitchen', 'Wi-Fi', 'Housekeeping', 'Smart TV', 'Netflix', 'Secure parking', '24/7 security', 'CCTV', 'Keycard access', 'Balcony or rooftop terrace on some units'],
  'A serviced-apartment property in Opebi with furnished units, equipped kitchens, a pool and housekeeping. It suits Ikeja business stays wanting apartment space near Allen Avenue and the GRA.',
  'unclaimed', 'HTL-9SJQBV'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'diolux-serviced-apartments-sangotedo', 'Diolux Serviced Apartments', 'Apartment', 'Lagos',
  'Sangotedo, Ajah', 'Cedar County Estate, Thera Peace Zone, Sangotedo, Ajah, Lagos', 0, false,
  0, 0, 85000, '/images/hotels/diolux-serviced-apartments-sangotedo.jpg',
  ARRAY['Furnished apartment', 'Smart TV', 'Wi-Fi', 'Equipped kitchen', 'Private balcony', 'Gated estate', 'Parking', 'Inverter and generator backup'],
  'Two-bedroom serviced apartments in Cedar County Estate, Sangotedo, near the Novare Mall side of the Lekki-Ajah corridor. A self-catering option for Sangotedo, Ajah and Abraham Adesanya stays, with power limits guests should understand before booking.',
  'unclaimed', 'HTL-XXP91A'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'cozy-court-apartments-ogba-ikeja', 'Cozy Court Apartments', 'Apartment', 'Lagos',
  'Ogba, Ikeja', '12 Adekoya Estate, off College Road, Ogba, Ikeja, Lagos', 0, false,
  0, 0, 75000, '/images/hotels/cozy-court-apartments-ogba-ikeja.jpg',
  ARRAY['Outdoor yard', 'Outdoor snooker', 'Smart TV', 'DStv', 'Netflix', 'PS5', 'Fitted kitchen', 'Air conditioning', 'CCTV', 'Washing machine', 'Water heater', 'Solar inverter backup', 'Parking'],
  'A two-bedroom shortlet in Adekoya Estate off College Road, Ogba, with an outdoor yard, snooker and PS5. It is a relaxed mainland base for Ogba, Ikeja and Agege-side stays.',
  'unclaimed', 'HTL-TZC4M8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-residences-festac', 'The Residences @ Festac', 'Apartment', 'Lagos',
  'Festac, Amuwo-Odofin', 'The Residences, Festival Mall compound, Festac, Amuwo-Odofin, Lagos', 0, false,
  0, 0, 60000, '/images/hotels/the-residences-festac.jpg',
  ARRAY['Wi-Fi', 'Security', 'Elevator', 'Parking', 'Equipped kitchen on some units', 'Air conditioning on some units'],
  'Residential apartment towers in the Festival Mall compound at Festac, where individual one- and two-bedroom units are let short-term by different agents. Mall and hotel facilities sit in the same compound, but this is a separate residential building from Festival Hotel.',
  'unclaimed', 'HTL-XT4CXS'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'osborne-foreshore-estate-ikoyi', 'Osborne Foreshore Estate', 'Apartment', 'Lagos',
  'Osborne, Ikoyi', 'Osborne Foreshore Estate, Osborne Road, Ikoyi, Lagos', 0, false,
  0, 0, 110000, '/images/hotels/osborne-foreshore-estate-ikoyi.jpg',
  ARRAY['Estate security', 'CCTV', 'Parking', 'Wi-Fi on serviced units', 'Fitted kitchen on serviced units', 'Washing machine on serviced units', 'Housekeeping on serviced units'],
  'Gated lagoon-side estates on Osborne Road, Ikoyi, where furnished one- to three-bedroom apartments in several schemes are let short-term. A quiet Ikoyi base near the Third Mainland Bridge approach, with quality and price varying by unit and operator.',
  'unclaimed', 'HTL-8L9RBG'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  '1004-estate-victoria-island', '1004 Estate', 'Apartment', 'Lagos',
  'Victoria Island', '1004 Housing Estate, Ozumba Mbadiwe, Victoria Island, Lagos', 0, false,
  0, 0, 135000, '/images/hotels/1004-estate-victoria-island.jpg',
  ARRAY['Estate swimming pools', 'Lawn tennis court', 'Basketball court', 'Gated estate', '24/7 security', 'Parking'],
  'A large former federal housing estate on the Ozumba Mbadiwe waterfront in Victoria Island, with over a thousand flats and many individually let short-let units. Estate pools and courts plus a central VI location are the draw; unit standard varies by landlord.',
  'unclaimed', 'HTL-PVFTTI'
)
on conflict (slug) do nothing;
