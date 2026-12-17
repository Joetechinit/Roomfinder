-- RoomFinder migration 019 — batch 14 directory listings.
-- Run AFTER migrations 001-018, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-14 properties (17 Dec 2026, fourteenth batch
--   under the daily rule: 15 hotels + 10 apartments, ids 1299-1323 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007-018 still need manual runs too — the Supabase
-- properties table still holds only the 35 batch-1+2 rows as of
-- 17 Dec 2026, because the apply-migrations GitHub workflow is not yet
-- in the repo (PAT lacks the workflow scope) and its SUPABASE_DB_URL
-- secret is not yet set. The prepared event-halls batch 2 draft also
-- used number 019 locally; it must be renumbered 020 before pushing.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- No confirmed star rating in this batch (stars_confirmed false).
-- Images: 9 official photos + 16 unique generated stand-ins, all
-- hosted in-repo at /images/hotels/<slug>.jpg. Replace stand-ins
-- with real photos at claim time. No new remotePatterns hosts.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'oakspring-hotel-luxury-suites-gbagada', 'Oakspring Hotel & Luxury Suites', 'Boutique', 'Lagos',
  'Gbagada Phase 2', '5 Sunday Ogunyade Street, Gbagada Phase 2, Lagos', 0, false,
  0, 0, 55385, '/images/hotels/oakspring-hotel-luxury-suites-gbagada.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Fitness facilities', 'Wi-Fi', 'Meeting space', 'Air conditioning'],
  'A mid-size Gbagada hotel off the Phase 2 streets, handy for mainland business around Anthony, Maryland and the Third Mainland Bridge approach, with on-site dining and a bar for evenings in. No pool is listed.',
  'unclaimed', 'HTL-FVZDSY'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'golden-wolly-hotel-egbeda', 'Golden Wolly Hotel and Sport Bar', 'Budget', 'Lagos',
  'Egbeda', 'Orelope Street, Egbeda, Lagos', 0, false,
  0, 0, 15400, '/images/hotels/golden-wolly-hotel-egbeda.jpg',
  ARRAY['Restaurant', 'Sport bar', 'Parking', 'Room service', '24-hour front desk'],
  'A small budget hotel with a sports bar on Orelope Street in Egbeda, serving the Akowonjo–Idimu corridor with simple rooms at mainland prices. A pool claim from one listing looked templated and is not listed.',
  'unclaimed', 'HTL-LCUCEX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'white-royal-lodge-idimu', 'White Royal Lodge, Bar & Suites', 'Budget', 'Lagos',
  'Idimu', 'Igando Road, Idimu, Lagos', 0, false,
  0, 0, 44000, '/images/hotels/white-royal-lodge-idimu.jpg',
  ARRAY['Bar/lounge', 'Restaurant', 'Parking', 'Room service', 'Laundry', '24-hour front desk'],
  'A lodge-style hotel on Igando Road in Idimu with suite-format rooms and a lounge bar, a practical overnight base for the Egbeda–Igando–Ikotun side of Alimosho. No pool is listed.',
  'unclaimed', 'HTL-5Y68R6'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  '38-hotels-and-suites-surulere', '38 Hotels & Suites', 'Boutique', 'Lagos',
  'Surulere (Masha)', '18 Calabar Street, off Adisa Bashua Street, off Adelabu Street, Masha, Surulere, Lagos', 0, false,
  0, 0, 67000, '/images/hotels/38-hotels-and-suites-surulere.jpg',
  ARRAY['Restaurant', 'Bars', 'Air conditioning', 'Flat-screen TV', 'Parking', 'Wi-Fi'],
  'A relaxed Surulere hotel tucked off Adelabu Street in Masha, with a restaurant and two bars that make it as much a local hangout as a place to sleep. No pool.',
  'unclaimed', 'HTL-PHZ2AQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'nakoyinks-global-hotel-surulere', 'Nakoyinks Global Hotel & Suites', 'Boutique', 'Lagos',
  'Surulere (Akerele/Shitta)', '3 Akinyemi Way, off Fujah Street, off Randle Avenue, Shitta, Surulere, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/nakoyinks-global-hotel-surulere.jpg',
  ARRAY['24-hour power', 'Wi-Fi', '24-hour security', 'Air conditioning'],
  'A newer Surulere hotel off Randle Avenue near Shitta, pitching round-the-clock power and Wi-Fi for mainland stays close to Bode Thomas and the stadium axis. No pool or restaurant is listed.',
  'unclaimed', 'HTL-PMLWG9'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'apno-hotel-and-suites-awoyaya', 'Apno Hotel & Suites', 'Boutique', 'Lagos',
  'Awoyaya, Ibeju-Lekki', 'Prince Biose Francis Close, Abule Parapo, via Km 35 Lekki–Epe Expressway, Awoyaya, Ibeju-Lekki, Lagos', 0, false,
  0, 0, 70000, '/images/hotels/apno-hotel-and-suites-awoyaya.jpg',
  ARRAY['Restaurant', 'Bar', 'Breakfast', 'Parking', 'Gym', 'Wi-Fi', 'Air conditioning'],
  'A hotel just off the Lekki–Epe Expressway at Awoyaya, well placed for Lakowe, the free-trade-zone corridor and events along the Ibeju-Lekki axis, with breakfast bundled into its room rates. A pool report is unconfirmed and not listed.',
  'unclaimed', 'HTL-PCG2P8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'oakland-suites-allen-ikeja', 'Oakland Suites', 'Budget', 'Lagos',
  'Allen, Ikeja', '31 Ogundana Street, off Allen Avenue, Ikeja, Lagos', 0, false,
  0, 0, 19800, '/images/hotels/oakland-suites-allen-ikeja.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Wi-Fi', 'Air conditioning', 'DStv', 'Breakfast', 'Parking', '24-hour front desk'],
  'A small, older Allen Avenue hotel on Ogundana Street offering basic rooms with breakfast at budget rates, a short walk from Allen''s restaurants and offices. No pool.',
  'unclaimed', 'HTL-8FTZA5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'oasis-hotel-and-suites-ajao-estate', 'Oasis Hotel and Suites', 'Boutique', 'Lagos',
  'Ajao Estate', '19 Banana Close, Ajao Estate, Lagos', 0, false,
  0, 0, 45000, '/images/hotels/oasis-hotel-and-suites-ajao-estate.jpg',
  ARRAY['Restaurant', 'Bar', 'Air conditioning', 'TV', 'Wi-Fi'],
  'A tidy Ajao Estate hotel on Banana Close, minutes from the airport road and Oshodi–Isolo business districts, with a clear five-tier room ladder from standard to executive. No pool is listed.',
  'unclaimed', 'HTL-F9VY6D'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'garden-top-hotel-festac', 'Garden Top Hotel Festac', 'Luxury', 'Lagos',
  'Festac Town', 'Plot 2014 Festac Access Road, Amuwo Odofin Estate, Lagos', 0, false,
  0, 0, 48000, '/images/hotels/garden-top-hotel-festac.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Pool bar', 'Sky lounge', 'Room service', 'Wi-Fi', 'Parking', 'Event spaces'],
  'A large, professionally managed Festac hotel on the access road into Amuwo Odofin, with a pool deck, sky lounge and event space alongside its rooms — a practical base for Festac, Satellite Town and the Lagos–Badagry corridor.',
  'unclaimed', 'HTL-1Z51C4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'paris-suites-hotel-festac', 'Paris Suites Hotel', 'Budget', 'Lagos',
  'Festac Town', 'Plot 1007, B Close, 421 Road, 6th Avenue, Festac Town, Lagos', 0, false,
  0, 0, 25000, '/images/hotels/paris-suites-hotel-festac.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Wi-Fi', 'Breakfast', 'Parking', 'Air conditioning', '24-hour front desk'],
  'A mid-priced suites hotel tucked into a close off 421 Road in the Festac Extension, with a pool and restaurant on site and categories running up to a two-bedroom apartment-style unit.',
  'unclaimed', 'HTL-MZX7Q9'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sparklyn-hotels-and-suites-lekki', 'Sparklyn Hotels & Suites', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'Block 111, Plot 6 Oladimeji Alo Street, off Freedom Way, Lekki Phase 1, Lagos', 0, false,
  0, 0, 80000, '/images/hotels/sparklyn-hotels-and-suites-lekki.jpg',
  ARRAY['Restaurant', 'Gym', 'Outdoor bar/lounge', 'Meeting facilities', 'Shuttle service', 'Wi-Fi', 'Parking'],
  'A small boutique hotel off Freedom Way, the Lagos arm of a two-property Nigerian group, with dining, a gym and an outdoor bar on site — well suited to Lekki Phase 1 business stays. No pool is listed.',
  'unclaimed', 'HTL-Q4X5N9'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'homegate-resort-lekki', 'Homegate Resort', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'Plot 6 Babafemi Osoba Crescent, off Admiralty Road, Lekki Phase 1, Lagos', 0, false,
  0, 0, 73750, '/images/hotels/homegate-resort-lekki.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Gym', 'Spa', 'Laundry', 'Parking', 'Garden', '24-hour reception', 'Wi-Fi'],
  'A long-running Lekki Phase 1 resort hotel on a quiet crescent off Admiralty Road, with studio-style rooms, a pool and spa facilities, hosting corporate trainings and events alongside overnight guests.',
  'unclaimed', 'HTL-DL4REG'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-montrose-hotel-lekki', 'The Montrose Hotel Lekki', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'Plot 5, Aliu Animashaun Avenue, off Provident Street, Lekki Phase 1, Lagos', 0, false,
  0, 0, 70000, '/images/hotels/the-montrose-hotel-lekki.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Meeting rooms', '24-hour room service', 'Wi-Fi', 'Gift shop'],
  'A boutique hotel on Aliu Animashaun Avenue in Lekki Phase 1, oriented to business guests with meeting rooms and round-the-clock room service. A pool report is single-source and not listed.',
  'unclaimed', 'HTL-92MEBA'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ai-royal-hotel-and-suites-aga-ikorodu', 'Ai-Royal Hotel & Suites', 'Budget', 'Lagos',
  'Ikorodu (Aga)', '36 Shamsideen Jaiyesimi Street, Aga, Ikorodu, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/ai-royal-hotel-and-suites-aga-ikorodu.jpg',
  ARRAY['Swimming pool', 'Gym', 'Bar/lounge', 'Breakfast', 'Parking', 'Room service', 'Banquet hall', 'Wi-Fi'],
  'A colourful mid-range hotel in the Aga area of Ikorodu with a pool, gym and event hall — the Aga branch of a two-branch Ikorodu operator.',
  'unclaimed', 'HTL-LBC9ZY'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'podium-empire-ikota-lekki', 'Podium Empire Guesthouse & Lounge', 'Boutique', 'Lagos',
  'Ikota, Lekki', '19, Road 11, Ikota Villa Estate, Lekki, Lagos', 0, false,
  0, 0, 30000, '/images/hotels/podium-empire-ikota-lekki.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Live entertainment', 'Wi-Fi', 'Airport shuttle', 'Room service', 'Concierge', '24-hour security', 'Backup power'],
  'A 12-room Afrocentric guesthouse and lounge inside Ikota Villa Estate, with named rooms, several places to eat and drink, and live entertainment on site. Light sleepers should ask for a room away from the lounge. No pool.',
  'unclaimed', 'HTL-RZL8LU'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'emcel-apartments-ikate', 'Emcel Apartments', 'Apartment', 'Lagos',
  'Ikate, Lekki', '1 Akinyemi Omoyeni Street, Ikate Elegushi, Lekki, Lagos', 0, false,
  0, 0, 130000, '/images/hotels/emcel-apartments-ikate.jpg',
  ARRAY['Swimming pool', 'Gym', 'Snooker', 'Wi-Fi', 'Netflix/Smart TV', '24-hour power', '24-hour security', 'Parking', 'Housekeeping', 'Fitted kitchen', 'Washing machine'],
  'A serviced apartment block near Chisco in Ikate offering one- and two-bedroom units with pool, gym and snooker facilities — a practical base for Lekki Phase 1 and VI trips, with housekeeping and round-the-clock power and security. Host-let units; rates vary by lister.',
  'unclaimed', 'HTL-RTH514'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'cappuccino-apartment-siaca-royalle-ikate', 'Cappuccino Apartment by Siaca Royalle', 'Apartment', 'Lagos',
  'Ikate, Lekki', 'Palm Spring Road, Ikate, Lekki, Lagos', 0, false,
  0, 0, 160000, '/images/hotels/cappuccino-apartment-siaca-royalle-ikate.jpg',
  ARRAY['Secured estate', '24-hour power', 'Wi-Fi', 'Netflix/DStv', 'Smart TV', 'Soccer table', 'En-suite rooms', 'Housekeeping', 'Fitted kitchen', 'Washing machine', 'Parking'],
  'A three-bedroom serviced apartment on Palm Spring Road in Ikate, run by Siaca Royalle, with en-suite rooms, a soccer table and housekeeping — suited to small groups wanting a gated-estate base between Lekki Phase 1 and Elegushi. No pool.',
  'unclaimed', 'HTL-ZSTSL3'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hendrison-stays-victoria-island', 'Hendrison Stays', 'Apartment', 'Lagos',
  'Victoria Island', 'Tiamiyu Savage Street, Victoria Island, Lagos', 0, false,
  0, 0, 275000, '/images/hotels/hendrison-stays-victoria-island.jpg',
  ARRAY['Air conditioning', 'Wi-Fi', 'Fitted kitchen', 'Washer/dryer', 'TV', 'Elevator', 'Parking', 'Gym', 'Doorman'],
  'A fifth-floor two-bedroom apartment on Tiamiyu Savage Street in Victoria Island with city and distant ocean views, run by Hendrison Stays — a quiet, professionally managed base for business trips and small groups in the VI corporate district. No pool for this unit.',
  'unclaimed', 'HTL-PTGE6S'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sae-apartments-victoria-island', 'SAE Apartments', 'Apartment', 'Lagos',
  'Victoria Island', 'Victoria Island, Lagos', 0, false,
  0, 0, 220000, '/images/hotels/sae-apartments-victoria-island.jpg',
  ARRAY['Secured estate', '24-hour power', 'Fibre internet', 'Netflix', 'Housekeeping', 'Parking', 'Fitted kitchen', 'Washing machine', 'Workstations', 'En-suite rooms'],
  'A two-bedroom serviced apartment in Victoria Island operated by SAE Apartments, with fibre internet, workstations and housekeeping, aimed at corporate and extended stays in the VI business district. No pool is listed.',
  'unclaimed', 'HTL-LHSEHF'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'erith-apartments-and-suites-opebi-ikeja', 'Erith Apartments and Suites', 'Apartment', 'Lagos',
  'Opebi, Ikeja', '5 Aderoju Adewuyi Street, off Salvation Road, Opebi, Ikeja, Lagos', 0, false,
  0, 0, 100000, '/images/hotels/erith-apartments-and-suites-opebi-ikeja.jpg',
  ARRAY['Air conditioning', 'TV', 'Refrigerator', 'Sitting area', 'Restaurant', 'Bar', 'Gym', 'Wi-Fi', 'Fitted kitchen', 'Parking'],
  'A long-running aparthotel on the Awuse Estate side of Opebi, close to Allen Avenue, offering studio and room-and-parlour units for guests who want apartment space with hotel services such as a restaurant, bar and gym. No pool is listed.',
  'unclaimed', 'HTL-0Q9F83'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'apartment-royale-hotel-and-suite-opebi-ikeja', 'Apartment Royale Hotel & Suite', 'Apartment', 'Lagos',
  'Opebi, Ikeja', 'Wole Ogunjimi Street, off Agbaoku Street, Opebi, Ikeja, Lagos', 0, false,
  0, 0, 180000, '/images/hotels/apartment-royale-hotel-and-suite-opebi-ikeja.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Wi-Fi', '24-hour reception', '24-hour room service', 'Games room', 'Fitted kitchen', 'Elevator', 'Parking', 'Event facilities'],
  'A large aparthotel off Agbaoku Street with one- to three-bedroom apartments and a presidential suite, positioned for Allen Avenue and Opebi stays, with a pool, gym, restaurant and round-the-clock reception and room service.',
  'unclaimed', 'HTL-QWIDUZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'dinero-apartments-surulere', 'Dinero Apartments', 'Apartment', 'Lagos',
  'Lawanson, Surulere', '48 Olatilewa Street, Lawanson, Surulere, Lagos', 0, false,
  0, 0, 80000, '/images/hotels/dinero-apartments-surulere.jpg',
  ARRAY['24-hour power', 'Wi-Fi', 'Smart TV', 'Fitted kitchen', 'Air conditioning', 'Washing machine', 'Parking', 'Security'],
  'A Surulere serviced-apartment operator running several named one- and two-bedroom units from one Lawanson address, aimed at short stays and small meetings, with round-the-clock power and Wi-Fi. No pool. Host-let style named units; rates vary by unit.',
  'unclaimed', 'HTL-F1Z1JY'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'cloud-9-apartments-gbagada', 'Cloud 9 Apartments', 'Apartment', 'Lagos',
  'Millennium Estate, Gbagada', 'Millennium Estate, Gbagada, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/cloud-9-apartments-gbagada.jpg',
  ARRAY['Secured estate', 'Starlink Wi-Fi', '24-hour power', '24-hour security', 'En-suite rooms', 'Parking', 'Fitted kitchen', 'Washing machine', 'Smart TV', 'Netflix'],
  'A single three-bedroom short-let inside Millennium Estate, Gbagada, marketed to business and leisure guests wanting estate security, fast Starlink internet and backup power within easy reach of Maryland Mall and the airport road. No pool. Host-let single unit, minimum two nights.',
  'unclaimed', 'HTL-VUUL0T'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'perfect360-snohs-shortlets-sangotedo', 'Perfect360 Snoh''s Shortlets', 'Apartment', 'Lagos',
  'Sangotedo, Ajah', 'Olive Park Estate, 19 Kayode Oni Animasaun Street, Sangotedo, Lagos', 0, false,
  0, 0, 29999, '/images/hotels/perfect360-snohs-shortlets-sangotedo.jpg',
  ARRAY['Secured estate', '24-hour power', 'CCTV/security', 'Parking', 'Bar/kitchen', 'Fitted kitchen', 'DStv/Netflix', 'Wi-Fi', 'Laundry'],
  'Newly built short-let units inside Olive Park Estate in Sangotedo, a short drive from the expressway, aimed at guests who want a self-contained base on the Ajah axis with round-the-clock power, Wi-Fi and on-site food and drink. No pool. Per-unit pricing varies by unit size.',
  'unclaimed', 'HTL-C7D9KP'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'deluxebyova-sangotedo', 'DeluxebyOVA', 'Apartment', 'Lagos',
  'Sangotedo, Ajah', 'Vintage Estate, Sangotedo, Ajah, Lagos', 0, false,
  0, 0, 100000, '/images/hotels/deluxebyova-sangotedo.jpg',
  ARRAY['En-suite rooms', 'Wi-Fi', 'Smart TV', 'Fitted kitchen', '24-hour power', 'Secured estate', 'Private chef on request'],
  'A one-bedroom serviced unit in Vintage Estate, a short drive from Novare Mall, set up for staycations and short work trips on the Sangotedo axis, with a fitted kitchen and an optional private chef. No pool is listed for this branch.',
  'unclaimed', 'HTL-B1H7SN'
)
on conflict (slug) do nothing;
