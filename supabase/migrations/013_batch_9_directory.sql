-- RoomFinder migration 013 — batch 9 directory listings.
-- Run AFTER migrations 001, 002, 003, 004, 005, 006, 007, 008, 009, 010,
-- 011 and 012, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-9 properties (12 Dec 2026, ninth batch under
--   the daily rule: 15 hotels + 10 apartments, ids 1174-1198 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007 (batch 3), 008 (batch 4), 009 (batch 5), 010
--   (batch 6), 011 (batch 7) and 012 (batch 8) still need manual runs
--   too — the Supabase properties table still holds only the 35
--   batch-1+2 rows as of 12 Dec 2026, because the apply-migrations
--   GitHub workflow is not yet in the repo (PAT lacks the workflow
--   scope) and its SUPABASE_DB_URL secret is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- No property in this batch has a confirmed star rating
-- (stars_confirmed false everywhere); the site never displays them.
-- Clayhall by SRS carries a 20-night minimum at its quoted rate;
-- Metro Apartments is reported to be transitioning to long-term
-- leasing — both flagged in the research doc.
-- Properties without a usable official photo use a unique generated
-- stand-in image hosted in-repo at /images/hotels/<slug>.jpg (18 of
-- 25); the other 7 use downloaded official photos hosted in-repo at
-- the same path. Replace stand-ins with real photos at claim time.
--
-- IMAGES NOTE (12 Dec 2026): Next.js caps images.remotePatterns at 50
-- entries and the list stands at 39. NO new hosts were added in this
-- batch — every photo is hosted in-repo, so the build cannot fail on
-- the cap again.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-guesthouse-ikoyi', 'The GuestHouse Ikoyi', 'Boutique', 'Lagos',
  'Ikoyi', '3a Ojora Road, Ikoyi, Lagos 101233', 4, false,
  0, 0, 190000, '/images/hotels/the-guesthouse-ikoyi.jpg',
  ARRAY['Free Wi-Fi', 'Laundry service', 'Airport shuttle', 'Air conditioning'],
  'A small mansion-style boutique hotel on Ojora Road in residential Ikoyi, roughly ten minutes from Victoria Island''s business district and close to Ikoyi Golf Club. With only 20 rooms, laundry and an airport shuttle, it suits travellers who want a quiet island base rather than a large branded hotel. Sources disagree sharply on the rate — the official tariff sits far above aggregator prices — so confirm the current price with the hotel.',
  'unclaimed', 'HTL-JKD5Y8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'esporta-suites-ikeja-gra', 'Esporta Suites Ikeja GRA', 'Boutique', 'Lagos',
  'Ikeja GRA', '15 Adekunle Fajuyi Way, Ikeja GRA, Lagos 101233', 3, false,
  0, 0, 64800, '/images/hotels/esporta-suites-ikeja-gra.jpg',
  ARRAY['Outdoor swimming pool', 'Restaurant', 'Bar/Lounge', 'Complimentary breakfast', 'Free Wi-Fi', 'Free parking', 'Room service', 'Laundry', '24-hour front desk'],
  'A colourful all-suite hotel on Adekunle Fajuyi Way in leafy Ikeja GRA, a few minutes from Allen Avenue and Maryland Mall. The pool, open-air bar and included breakfast give it a lively social feel that suits weekend stays and mainland business trips alike. Distinct from Esporta Suites Magodo and Esporta Yaba — separate branches, never merged.',
  'unclaimed', 'HTL-WW2CNQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'watercress-hotels-ikeja', 'Watercress Hotels & Events', 'Luxury', 'Lagos',
  'Ikeja (Allen)', '48 Oritshe Street, off Balogun Street, Allen, Ikeja, Lagos', 4, false,
  0, 0, 160000, '/images/hotels/watercress-hotels-ikeja.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar/Lounge', 'Theatre', 'Event hall', '24-hour room service', 'Free Wi-Fi', 'Free parking'],
  'A large, polished hotel off Balogun Street in the Allen business district, about 15 minutes from the airport and close to Ikeja City Mall and Computer Village. Pool, gym, theatre and event spaces make it as much a functions venue as a place to sleep.',
  'unclaimed', 'HTL-0R3KDP'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'pearl-wood-hotels-ikeja', 'Pearl Wood Hotels Ikeja', 'Budget', 'Lagos',
  'Ikeja (Airport Road)', '38 Akanni Showunmi Street, off Beesam main gate, Airport Road, Ikeja, Lagos', 3, false,
  0, 0, 40000, '/images/hotels/pearl-wood-hotels-ikeja.jpg',
  ARRAY['Rooftop lounge', 'Restaurant', 'Complimentary breakfast', 'Free Wi-Fi', '24-hour front desk', 'Snooker'],
  'A compact airport-road hotel off the Beesam gate, marketed as five minutes from Murtala Muhammed International Airport. A rooftop lounge, snooker and included breakfast make it a practical transit or short business stop rather than a resort stay. Not Pearlwort Hotel & Suites in Alausa — a different property, never merged.',
  'unclaimed', 'HTL-2PJLUD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'temple-cottage-hotel-victoria-island', 'Temple Cottage Hotel', 'Boutique', 'Lagos',
  'Victoria Island', '323a Akin Ogunlewe Street, off Ligali Ayorinde Road, Victoria Island, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/temple-cottage-hotel-victoria-island.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Room service', 'Breakfast', 'Laundry', 'Free Wi-Fi', 'Air conditioning'],
  'A small, quiet hotel on Akin Ogunlewe Street off Ligali Ayorinde, in the calmer residential pocket of Victoria Island near the Law School area. Its restaurant, bar and garden-compound feel suit business travellers who want VI access without a big-hotel atmosphere.',
  'unclaimed', 'HTL-7UZXCN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-snug-yaba', 'The Snug', 'Boutique', 'Lagos',
  'Yaba (Sabo)', '30 Commercial Avenue, behind First Bank, Sabo, Yaba, Lagos 101245', 2, false,
  0, 0, 30000, '/images/hotels/the-snug-yaba.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Meeting rooms', 'Room service', 'Free Wi-Fi', 'Air conditioning'],
  'A cosy boutique hotel on Commercial Avenue in Sabo, a short walk from the E-Centre and well placed for Yaba''s tech offices, UNILAG and Yabatech. Its restaurant, bar and meeting rooms make it a handy mainland base for work trips and campus visits.',
  'unclaimed', 'HTL-763VID'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'opera-classic-suite-festac', 'Opera Classic Suite', 'Budget', 'Lagos',
  'Festac Town (Amuwo-Odofin)', '102 Festac Link Road, by Raji Rasaki Junction, Amuwo-Odofin, Festac Town, Lagos', 2, false,
  0, 0, 25000, '/images/hotels/opera-classic-suite-festac.jpg',
  ARRAY['Bar/Lounge', 'Event hall', 'Laundry', 'Room service', 'Free Wi-Fi', 'Free breakfast', 'Free parking', 'Air conditioning'],
  'A straightforward budget hotel on Festac Link Road by Raji Rasaki Junction, serving Festac Town, Amuwo-Odofin and the Mile 2 corridor. An event hall, bar and included breakfast make it a practical stop for family visits and local functions.',
  'unclaimed', 'HTL-AJFPV1'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'grand-churchill-luxury-hotel-surulere', 'Grand Churchill Luxury Hotel', 'Boutique', 'Lagos',
  'Surulere', '26 Modupe Johnson Crescent, Surulere, Lagos', 3, false,
  0, 0, 60000, '/images/hotels/grand-churchill-luxury-hotel-surulere.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Spa', 'Free breakfast', 'Free Wi-Fi', 'Free parking', 'Air conditioning'],
  'A mid-range hotel on Modupe Johnson Crescent, a few minutes from Teslim Balogun Stadium, the National Stadium and Leisure Mall. It suits event-goers and mainland business travellers who want Surulere''s restaurants and Bode Thomas nightlife close by.',
  'unclaimed', 'HTL-ZS81TM'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-cromwell-courtyard-hotel-ikeja-gra', 'The Cromwell Courtyard Hotel', 'Boutique', 'Lagos',
  'Ikeja GRA', '29 Sobo Arobiodu Street, Ikeja GRA, Lagos 101233', 3, false,
  0, 0, 63000, '/images/hotels/the-cromwell-courtyard-hotel-ikeja-gra.jpg',
  ARRAY['Outdoor swimming pool', 'Gym', 'Restaurant', 'Bar/Lounge', 'Event hall', 'Sauna', 'Laundry', 'Room service', 'Free Wi-Fi', 'Free parking'],
  'A 40-room boutique hotel on quiet, leafy Sobo Arobiodu Street in Ikeja GRA, minutes from Allen Avenue, Computer Village and the Sheraton. Its courtyard pool, cocktail bar and small gym give it a calmer feel than the airport-road hotels.',
  'unclaimed', 'HTL-MJ9OXH'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-prince-hotel-and-suites-ikorodu', 'De Prince Hotel & Suites', 'Budget', 'Lagos',
  'Ikorodu (Adamo)', '24 Olabode Olubile Street, off Araro Road, Adamo Bus Stop, Ikorodu, Lagos 104211', 0, false,
  0, 0, 30000, '/images/hotels/de-prince-hotel-and-suites-ikorodu.jpg',
  ARRAY['Swimming pool', 'Rooftop bar', 'Sports bar', 'Restaurant', 'Event hall', 'Free Wi-Fi', 'Free parking'],
  'A city hotel in Adamo, Ikorodu, built as much for celebrations as for overnight stays, with a multipurpose hall, pool and rooftop and sports bars. It serves families and event guests across the fast-growing Ikorodu corridor at clear, published rack rates. Distinct from De Prince Guest House in Ikoyi — never merged.',
  'unclaimed', 'HTL-M4C779'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'karma-hotel-apapa', 'Karma Hotel', 'Budget', 'Lagos',
  'Apapa', '17 Burma Road, Apapa, Lagos', 3, false,
  0, 0, 45000, '/images/hotels/karma-hotel-apapa.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Gym', 'Spa', 'Supermarket', 'Laundry', 'Free Wi-Fi', 'Free parking', 'Air conditioning', 'Complimentary breakfast'],
  'A long-running Apapa hotel on Burma Road near the ports, with an on-site restaurant, supermarket, gym and spa under one roof. It is a practical base for shipping, clearing and port-related business, with Victoria Island across the water.',
  'unclaimed', 'HTL-K338I9'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'five-clover-hotel-monastery-sangotedo', 'Five Clover Hotel, Monastery', 'Budget', 'Lagos',
  'Sangotedo, Ajah', '10 Monastery Road, by Novare Mall, Eti-Osa, Sangotedo, Lagos', 0, false,
  0, 0, 42400, '/images/hotels/five-clover-hotel-monastery-sangotedo.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Co-workspace', 'Conference room', 'Complimentary breakfast', 'Free Wi-Fi', 'Free parking', 'Laundry', 'Daily housekeeping'],
  'A 24-room hotel on Monastery Road beside Novare Mall (Shoprite Sangotedo), handy for the Lekki–Epe Expressway, Lufasi Nature Park and Abraham Adesanya. A restaurant, outdoor bar and co-workspace suit both business stays and family weekends on the Ajah corridor. Distinct from Five Clover Inn Abijo and Five Clover Ilupeju — never merged.',
  'unclaimed', 'HTL-GELSSY'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'diamond-hotel-anthony-maryland', 'Diamond Hotel', 'Budget', 'Lagos',
  'Anthony Village / Maryland', '5 Okunfolami Street, Anthony Village, Lagos 105102', 0, false,
  0, 0, 35000, '/images/hotels/diamond-hotel-anthony-maryland.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Free breakfast', 'Free Wi-Fi', 'Free parking', 'Air conditioning'],
  'A modest, warmly decorated hotel on Okunfolami Street in Anthony Village, between Maryland Mall and Ikeja. Free breakfast, parking and 24-hour power make it a sensible, good-value mainland stop for airport and Ikeja business. Distinct from Diamond Pool Hotel & Suites, Bucknor and Diamond Hotel & Suites, Alimosho — never merged.',
  'unclaimed', 'HTL-Z9HRLN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'city-nest-hotel-ajah', 'City Nest Hotel', 'Budget', 'Lagos',
  'Ajah (Thomas Estate)', '2 Ayinke Daniels Drive, Thomas Estate, Ajah, Lagos 106104', 0, false,
  0, 0, 22800, '/images/hotels/city-nest-hotel-ajah.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Free Wi-Fi', 'Free parking', 'Air conditioning'],
  'A small boutique-style hotel inside Thomas Estate, Ajah, close to the Lekki–Epe Expressway and Abraham Adesanya. Simple rooms, a bar and lounge and round-the-clock security suit budget stays on the Ajah–Sangotedo corridor. Distinct from The Nest Hotel, Ikeja GRA — never merged.',
  'unclaimed', 'HTL-IBLX00'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hillsbay-hotels-abraham-adesanya-ajah', 'Hillsbay Hotels', 'Boutique', 'Lagos',
  'Ajah (Abraham Adesanya)', 'KM 23 Lekki–Epe Expressway, Abraham Adesanya Roundabout, Ajah, Lagos 106104', 3, false,
  0, 0, 81000, '/images/hotels/hillsbay-hotels-abraham-adesanya-ajah.jpg',
  ARRAY['Swimming pool', 'Pool bar', 'Restaurant', 'Bar/Lounge', 'Spa', 'Event spaces', 'Free breakfast', 'Free Wi-Fi', 'Free parking', 'Room service', 'Laundry', '24-hour front desk'],
  'A well-known expressway hotel right at Abraham Adesanya Roundabout, with a pool bar, garden event space and spa. Its size and function facilities make it a landmark for weddings and parties as well as a convenient Ajah–Sangotedo overnight stop.',
  'unclaimed', 'HTL-IHRZJI'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'clayhall-by-srs-ikoyi', 'Clayhall by SRS', 'Apartment', 'Lagos',
  'Ikoyi', '5A Temple Road, Ikoyi, Lagos', 0, false,
  0, 0, 1000000, '/images/hotels/clayhall-by-srs-ikoyi.jpg',
  ARRAY['Butler service', 'Room service', 'Free breakfast', 'Gym', 'Swimming pool', '24-hour contact centre'],
  'A small, high-end serviced residence in Ikoyi run by the SRS Collection, with just five three-bedroom suites, dedicated butler service and a 24-hour contact centre. It is aimed at long, private stays rather than single nights — the quoted ₦1,000,000 nightly rate carries a 20-night minimum — with Ikoyi''s quiet residential streets, the Ikoyi Club and easy links to Victoria Island and Lekki via the link bridge.',
  'unclaimed', 'HTL-K7B0MX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'metro-apartments-victoria-island', 'Metro Apartments', 'Apartment', 'Lagos',
  'Victoria Island', '1 Oju Olobun Close, Victoria Island, Lagos 106104', 0, false,
  0, 0, 442750, '/images/hotels/metro-apartments-victoria-island.jpg',
  ARRAY['Fitted kitchen', 'Staff quarter', 'Free parking'],
  'A serviced-apartment block of twenty three-bedroom units over five floors on Oju Olobun Close, in the quieter residential pocket of Victoria Island near the Falomo/Ikoyi edge. Each unit comes with a staff quarter, a fitted kitchen and two parking spaces, suiting corporate and family stays that want apartment space close to VI''s offices. Note: the property is reported to be transitioning toward long-term executive leasing — confirm nightly stays are still offered.',
  'unclaimed', 'HTL-3TYRAK'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'cityview-penthouse-lekki-phase-1', 'CityView Penthouse', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Freedom Way, close to Admiralty Way, Lekki Phase 1, Lagos', 0, false,
  0, 0, 235000, '/images/hotels/cityview-penthouse-lekki-phase-1.jpg',
  ARRAY['Swimming pool', 'Snooker', 'Table tennis', 'PS5', 'Elevator', 'Gated estate', 'Free Wi-Fi', 'Full kitchen', 'Housekeeping', 'Chef on demand', 'Free parking'],
  'A three-bedroom penthouse apartment off Freedom Way in Lekki Phase 1, set up for groups of up to six with a pool, snooker and table-tennis games area and a PS5. Admiralty Way''s restaurants, bars and shopping are minutes away, and the Lekki-Ikoyi Link Bridge keeps Ikoyi and Victoria Island within an easy drive. Quoted from ₦235,000 a night with a two-night minimum; agent prices vary.',
  'unclaimed', 'HTL-4VVBUH'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'fulham-serviced-apartments-ikoyi', 'Fulham Serviced Apartments', 'Apartment', 'Lagos',
  'Ikoyi (Bourdillon)', 'Patrick''s Court, 36a Bourdillon Road, Ikoyi, Lagos', 0, false,
  0, 0, 200000, '/images/hotels/fulham-serviced-apartments-ikoyi.jpg',
  ARRAY['Swimming pool', 'Gym', 'Elevator', 'Full kitchen', 'Washing machine', 'Estate security'],
  'A one-bedroom serviced apartment in Patrick''s Court on Bourdillon Road, Ikoyi''s best-known residential avenue, sleeping two and available from a single night. Guests get estate security, a pool and gym in the building, putting Ikoyi Club, the Awolowo Road shops and Victoria Island all within a short drive.',
  'unclaimed', 'HTL-A3LTLP'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'somerset-suites-and-apartments-ikoyi', 'Somerset Suites and Apartments', 'Apartment', 'Lagos',
  'Ikoyi (Osborne Foreshore Estate)', 'Osborne Foreshore Estate, No 14 Udi Street, Osborne Road, Ikoyi, Lagos', 0, false,
  0, 0, 145475, '/images/hotels/somerset-suites-and-apartments-ikoyi.jpg',
  ARRAY['Free Wi-Fi', 'Air conditioning', 'Equipped kitchen'],
  'Serviced suites and apartments inside Osborne Foreshore Estate, the gated waterfront estate off Osborne Road in Ikoyi, close to the Third Mainland Bridge approach and the Ikoyi–Victoria Island corridor. It suits guests who want a quiet, secured estate base with self-catering facilities rather than a full-service hotel. Not Somerset Suites in Surulere — a different hotel, never merged.',
  'unclaimed', 'HTL-T29NFL'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'mex-apartment-ikoyi', 'Mex Apartment', 'Apartment', 'Lagos',
  'Ikoyi', 'Queens Court, 1 Shoreline Drive, off Onikoyi Road, Ikoyi, Lagos 101233', 0, false,
  0, 0, 265650, '/images/hotels/mex-apartment-ikoyi.jpg',
  ARRAY['Free Wi-Fi'],
  'A serviced apartment in Queens Court on Shoreline Drive, off Onikoyi Road in the quieter, leafier part of Ikoyi near the lagoon shore. It offers a residential, self-catering base within easy reach of Ikoyi Club, Awolowo Road and the Victoria Island business district.',
  'unclaimed', 'HTL-HK6ROH'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'blue-bell-suites-lekki', 'Blue Bell Suites', 'Apartment', 'Lagos',
  'Lekki / Eti-Osa', 'Eti-Osa, Lekki, Lagos', 0, false,
  0, 0, 240350, '/images/hotels/blue-bell-suites-lekki.jpg',
  ARRAY['Room service', 'Free Wi-Fi', 'Air conditioning'],
  'A serviced-suites property in the Lekki/Eti-Osa corridor offering apartment-style stays with in-room entertainment, air conditioning and round-the-clock room service. The location keeps guests close to the Lekki Phase 1 and Ikate restaurant and nightlife strip while staying in a more residential setting. Street address is disputed between sources and needs operator confirmation.',
  'unclaimed', 'HTL-Q39V4S'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'greatlance-apartments-surulere', 'GreatLance Apartments', 'Apartment', 'Lagos',
  'Surulere', '59 Abina Street, Surulere, Lagos 101241', 0, false,
  0, 0, 101200, '/images/hotels/greatlance-apartments-surulere.jpg',
  ARRAY['Free Wi-Fi'],
  'Serviced apartments on Abina Street in Surulere, a mainland neighbourhood known for its cinemas, the National Stadium area and easy access to both Yaba and the Island via the bridges. The property is pitched at guests who want a quiet residential base with reliable power and internet away from the Island premium.',
  'unclaimed', 'HTL-NBPYQ5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'icempire-signature-ifako-ijaiye', 'IcEmpire Signature', 'Apartment', 'Lagos',
  'Ifako-Ijaiye / Abule Egba', '212 Olaniyi Street, Ifako-Ijaiye, Lagos 100215', 0, false,
  0, 0, 100000, '/images/hotels/icempire-signature-ifako-ijaiye.jpg',
  ARRAY['Gym', 'Swimming pool', 'Equipped kitchen', 'Free parking', '24-hour security'],
  'A serviced-apartment property on Olaniyi Street in the Ifako-Ijaiye/Abule Egba corridor, with named studio to three-bedroom units, en-suite bedrooms and equipped kitchens. It serves the mainland''s north-west — Agege, Ogba and Ikeja are all within reach — with a gym, pool and round-the-clock security on site.',
  'unclaimed', 'HTL-V3X584'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hasb-apartments-mushin', 'HASB Apartments', 'Apartment', 'Lagos',
  'Mushin', '32 Layi Oyekanmi Street, Mushin, Lagos 102215', 0, false,
  0, 0, 48829, '/images/hotels/hasb-apartments-mushin.jpg',
  ARRAY['Free Wi-Fi'],
  'A residential apartment property on Layi Oyekanmi Street in Mushin, one of Lagos mainland''s busiest commercial districts, with quick access to Yaba, Surulere and the Apapa-Oshodi corridor. It is a practical, budget-friendly base for guests whose business is on the mainland rather than the Island.',
  'unclaimed', 'HTL-8ICPDN'
)
on conflict (slug) do nothing;
