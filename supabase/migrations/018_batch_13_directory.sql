-- RoomFinder migration 018 — batch 13 directory listings.
-- Run AFTER migrations 001-017, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-13 properties (16 Dec 2026, thirteenth batch
--   under the daily rule: 15 hotels + 10 apartments, ids 1274-1298 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007-017 still need manual runs too — the Supabase
-- properties table still holds only the 35 batch-1+2 rows as of
-- 16 Dec 2026, because the apply-migrations GitHub workflow is not yet
-- in the repo (PAT lacks the workflow scope) and its SUPABASE_DB_URL
-- secret is not yet set.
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
  'mayhill-hotel-lekki', 'Mayhill Hotel', 'Boutique', 'Lagos',
  'Osapa London, Lekki', '12 Muritalu Eletu Way, Lekki Phase II, Eti-Osa, Lagos', 0, false,
  0, 0, 130000, '/images/hotels/mayhill-hotel-lekki.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Rooftop bar/lounge', 'Wi-Fi', 'Breakfast', 'Smoking lounge'],
  'A polished Lekki Phase II hotel off the Osapa London axis with an outdoor pool, a round-the-clock restaurant and a rooftop bar — a comfortable base for the Chevron–Ajah corridor.',
  'unclaimed', 'HTL-E2N975'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-art-hotel-lagos-oniru', 'The Art Hotel Lagos', 'Luxury', 'Lagos',
  'Oniru, Victoria Island', 'Plot 13A, Block III, Yesufu Abiodun Oniru Way, Victoria Island, Lagos', 0, false,
  0, 0, 372900, '/images/hotels/the-art-hotel-lagos-oniru.jpg',
  ARRAY['Restaurant', 'Rooftop bar', 'Swimming pool', 'Gym', 'Meeting rooms', 'Art gallery', 'Wi-Fi', '24-hour room service'],
  'An art-led luxury hotel in Oniru where Nigerian artwork runs through the public spaces, with a rooftop terrace, pool and destination restaurant near Victoria Island''s business district.',
  'unclaimed', 'HTL-4KQDD3'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-lounge-inn-ikorodu', 'DE'' Lounge Inn', 'Boutique', 'Lagos',
  'Ikorodu', '25 Segun Oduniyi Drive, Lagoon View Estate, Ikorodu, Lagos', 0, false,
  0, 0, 40000, '/images/hotels/de-lounge-inn-ikorodu.jpg',
  ARRAY['Swimming pool', 'Rooftop bar', 'Restaurant', 'Wi-Fi', 'Secure parking', 'Room service', 'Event space'],
  'A lagoon-view boutique inn in Ikorodu''s Lagoon View Estate, with a pool, rooftop dining and Jacuzzi suites — one of the smarter stays on the Ikorodu corridor.',
  'unclaimed', 'HTL-6T0UC1'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sabara-hotel-and-suites-ikotun', 'Sabara Hotel & Suites', 'Budget', 'Lagos',
  'Ikotun', '10 Taiwo Akinsulire Street, off Governor Road, Ikotun, Lagos', 0, false,
  0, 0, 12000, '/images/hotels/sabara-hotel-and-suites-ikotun.jpg',
  ARRAY['Free breakfast', 'Wi-Fi', 'Parking', 'Housekeeping', '24-hour security', 'Air conditioning'],
  'A straightforward budget hotel off Governor Road in Ikotun with breakfast included and honest published tariffs — handy for the Ikotun–Egbe axis. No pool.',
  'unclaimed', 'HTL-1IWIJ2'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'atican-beach-resort-okun-ajah', 'Atican Beach Resort & Hotel', 'Boutique', 'Lagos',
  'Okun-Ajah, Ajah', 'Abraham Adesanya Road, Okun-Ajah, Lekki, Lagos', 0, false,
  0, 0, 55000, '/images/hotels/atican-beach-resort-okun-ajah.jpg',
  ARRAY['Beach access', 'Restaurant', 'Event spaces', 'Horse riding', 'Bonfires', '24-hour security'],
  'A beach resort at Okun-Ajah past Abraham Adesanya, with ocean-view dining, event tents and beach activities for day trips and overnight escapes. Pool access unconfirmed.',
  'unclaimed', 'HTL-5M80DH'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-domain-lagos-victoria-island', 'The Domain Lagos', 'Boutique', 'Lagos',
  'Victoria Island', '2B Waziri Ibrahim Crescent, Victoria Island, Lagos', 0, false,
  0, 0, 64900, '/images/hotels/the-domain-lagos-victoria-island.jpg',
  ARRAY['Restaurant', 'Spa', 'Swimming pool', 'Gym', 'Parking', '24-hour room service', 'Breakfast'],
  'A Victoria Island boutique property mixing hotel rooms with apartment-style stays, with a pool, gym and spa off the Adeola Odeku corridor.',
  'unclaimed', 'HTL-G3ON7Y'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'tangerin-hotel-lekki-phase-1', 'Tangerin Hotel', 'Budget', 'Lagos',
  'Lekki Phase 1', '10A Osaro Isokpan Street, Lekki Phase 1, Lagos', 0, false,
  0, 0, 22000, '/images/hotels/tangerin-hotel-lekki-phase-1.jpg',
  ARRAY['Restaurant', 'Bar', 'Spa/massage', 'Laundry', 'Parking', 'Wi-Fi', 'Breakfast', '24-hour front desk'],
  'A small, affordable Lekki Phase 1 hotel on a quiet residential street, with a restaurant-bar and spa services — a budget base inside Phase 1. No pool.',
  'unclaimed', 'HTL-GXCCD2'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'new-travellers-lodge-suites-iyana-ipaja', 'New Travellers Lodge & Suites', 'Budget', 'Lagos',
  'Iyana-Ipaja', '161 Abeokuta Expressway, Araromi Bus Stop, Iyana-Ipaja, Lagos', 0, false,
  0, 0, 13200, '/images/hotels/new-travellers-lodge-suites-iyana-ipaja.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Parking', 'Laundry', 'Housekeeping', 'Room service', 'Air conditioning'],
  'A long-running expressway lodge at Iyana-Ipaja for travellers on the Abeokuta corridor, with simple rooms, a restaurant-bar and on-site parking. Pool reports conflict, so none is listed.',
  'unclaimed', 'HTL-KSXIBW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'dee-quite-resort-epe', 'Dee-Quite Resort', 'Budget', 'Lagos',
  'Epe', '6/14 Odenla Road, off Aladeshoyin Road, Epe, Lagos', 0, false,
  0, 0, 9200, '/images/hotels/dee-quite-resort-epe.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Gym', 'Hair salon', 'Conference facilities', 'Laundry'],
  'A quiet, affordable resort in Epe town with a restaurant, bar and small conference space — a practical stop for Epe and the Lekki–Epe corridor. Pool unconfirmed.',
  'unclaimed', 'HTL-KJ12L2'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'kelin-court-hotel-surulere', 'Kelin Court Hotel', 'Budget', 'Lagos',
  'Surulere', 'House 13, Ogun Street, off Mercy Eneli Street, Masha, Surulere, Lagos', 0, false,
  0, 0, 40500, '/images/hotels/kelin-court-hotel-surulere.jpg',
  ARRAY['Restaurant', 'Bar', 'Wi-Fi', 'Parking', 'Laundry', 'Business centre', 'Room service', '24-hour power'],
  'A neat Surulere hotel near Masha Roundabout with published all-in tariffs, a restaurant-bar and business facilities. Pool unconfirmed.',
  'unclaimed', 'HTL-42Y8N8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'h53-suites-ikeja-gra', 'H53 Suites', 'Boutique', 'Lagos',
  'Ikeja GRA', '53 Sir Michael Otedola Crescent, off Joel Ogunnaike Street, Ikeja GRA, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/h53-suites-ikeja-gra.jpg',
  ARRAY['Restaurant', 'Swimming pool', 'Pool bar', 'Lounge', 'Conference room', 'Wi-Fi', 'Parking', 'Breakfast', 'Gym', 'Airport pickup'],
  'A classy Ikeja GRA hotel with a pool and bush bar on a quiet crescent off Joel Ogunnaike — well placed for Allen Avenue and the airport.',
  'unclaimed', 'HTL-AEZKLO'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'paradise-hotel-and-garden-ogba', 'Paradise Hotel & Garden', 'Budget', 'Lagos',
  'Ogba, Ikeja', 'Plot 6/8 Alimi Ogunyemi Street, College Road, Ogba, Lagos', 0, false,
  0, 0, 18000, '/images/hotels/paradise-hotel-and-garden-ogba.jpg',
  ARRAY['Swimming pool', 'Gym', 'Garden bar', 'Restaurant', 'Wi-Fi', 'Parking', 'Event spaces', '24-hour security'],
  'A garden hotel on College Road, Ogba, with a pool, gym and outdoor bar — a relaxed mainland base near Omole and Agege. Not Paradise Magodo or Paradise Beach.',
  'unclaimed', 'HTL-S2JXM6'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'our-home-suites-allen-ikeja', 'Our Home Suites', 'Boutique', 'Lagos',
  'Allen Avenue, Ikeja', '70E Allen Avenue, Ikeja, Lagos', 0, false,
  0, 0, 45540, '/images/hotels/our-home-suites-allen-ikeja.jpg',
  ARRAY['Breakfast', 'Wi-Fi', '24-hour power', 'Parking', 'Restaurant', 'Bar', 'Laundry', 'Airport shuttle', 'Concierge', 'Event facilities'],
  'A 45-room Allen Avenue hotel opposite the Nikky Africana axis, with breakfast, shuttle services and event space in the heart of Ikeja''s commercial strip. Pool unconfirmed.',
  'unclaimed', 'HTL-ZRA7HL'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'dublina-suites-festac', 'Dublina Suites', 'Budget', 'Lagos',
  'Festac Town', '4th Avenue, G Close, Festac Town, Lagos', 0, false,
  0, 0, 30000, '/images/hotels/dublina-suites-festac.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar/VIP lounge', 'Breakfast', 'Parking', 'Wi-Fi', 'Laundry', 'Room service'],
  'A Festac Town hotel on 4th Avenue with an outdoor pool and VIP lounge — a solid base for Amuwo-Odofin and the Festac–Mile 2 corridor.',
  'unclaimed', 'HTL-LATO54'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'suncity-hotels-surulere', 'Suncity Hotels', 'Budget', 'Lagos',
  'Surulere', '44 Karimu Street, off Itire Road, Surulere, Lagos', 0, false,
  0, 0, 28000, '/images/hotels/suncity-hotels-surulere.jpg',
  ARRAY['Restaurant', 'Bar', 'Room service', 'Breakfast', 'Parking', 'Wi-Fi', 'Laundry', 'Event hall'],
  'A Surulere hotel off Itire Road towards Ojuelegba, with a restaurant-bar and event hall for local functions. Pool reports conflict, so none is listed.',
  'unclaimed', 'HTL-EQIM36'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'soothening-apartments-gbagada', 'Soothening Apartments', 'Apartment', 'Lagos',
  'Gbagada', 'Pedro, Gbagada, Lagos', 0, false,
  0, 0, 55000, '/images/hotels/soothening-apartments-gbagada.jpg',
  ARRAY['24-hour power', 'Wi-Fi', 'Fitted kitchen', 'Netflix/Smart TV', 'Washing machine', 'Housekeeping', 'Parking', '24-hour security'],
  'Serviced studio and one-bedroom apartments in Pedro, Gbagada, with 24/7 power, fitted kitchens and housekeeping — a calm mainland base near the Third Mainland Bridge. No pool.',
  'unclaimed', 'HTL-53HBOH'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'oxygen-condo-lekki-phase-1', 'Oxygen Condo', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Periwinkle Estate, off Freedom Way, Lekki Phase 1, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/oxygen-condo-lekki-phase-1.jpg',
  ARRAY['Swimming pool', 'Gym', '24-hour power', '24-hour security', 'Wi-Fi', 'Netflix/DStv', 'Housekeeping', 'Elevator', 'Parking', 'Fitted kitchen'],
  'Two-bedroom short-let condos inside Periwinkle Estate off Freedom Way, with pool, gym and housekeeping. Units are let by individual hosts, so rates vary by unit.',
  'unclaimed', 'HTL-HLQI3N'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'eagle-heights-apartments-oniru', 'Eagle Heights Apartments', 'Apartment', 'Lagos',
  'Oniru, Victoria Island', '20 Jakande Crescent, Oniru Estate, Victoria Island, Lagos', 0, false,
  0, 0, 240000, '/images/hotels/eagle-heights-apartments-oniru.jpg',
  ARRAY['Swimming pool', 'Gym', '24-hour power', 'Security/CCTV', 'Fibre internet', 'Netflix/DStv', 'Fitted kitchen', 'Housekeeping', 'Parking', 'Elevators'],
  'A premium Oniru apartment tower with pool, gym and fibre internet, let as short-stay units by individual hosts near Victoria Island and Lekki Phase 1.',
  'unclaimed', 'HTL-0ZFE0P'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'citadel-views-estate-sangotedo', 'Citadel Views Estate', 'Apartment', 'Lagos',
  'Sangotedo, Ajah', 'Citadel Views Estate, Sangotedo, Ajah, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/citadel-views-estate-sangotedo.jpg',
  ARRAY['Swimming pools', 'Gym', '24-hour power', 'Security', 'Wi-Fi', 'Netflix', 'Housekeeping', 'Football pitch', 'Tennis court', 'Parking', 'Fitted kitchen'],
  'Short-let duplexes inside the Citadel Views estate at Sangotedo, with estate pools, sports facilities and 24/7 power. Host-let units; developer sales contacts are not reservations.',
  'unclaimed', 'HTL-L84MN5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'mijl-residence-villas-ikate', 'MIJL Residence & Villas', 'Apartment', 'Lagos',
  'Ikate, Lekki', 'Behind Romay Garden, Salem Bus Stop, Lekki–Epe Expressway, Ikate, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/mijl-residence-villas-ikate.jpg',
  ARRAY['Swimming pool', 'Gym', '24-hour power', '24-hour security', 'Housekeeping', 'Wi-Fi', 'Smart TV', 'Elevator', 'Fitted kitchen', 'Washing machine', 'Parking'],
  'Terraced villas and apartments at Ikate by Salem Bus Stop, with pool, gym and housekeeping on the Lekki expressway corridor. Host-let; rates vary by unit size.',
  'unclaimed', 'HTL-M7WKEQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'novabase-apartments-lekki-phase-1', 'Novabase Apartments', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Plot 17, Olobunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos', 0, false,
  0, 0, 85000, '/images/hotels/novabase-apartments-lekki-phase-1.jpg',
  ARRAY['24-hour power', 'Wi-Fi', 'DStv/Netflix', 'Smart TV', 'Parking', 'Laundry'],
  'One- and two-bedroom serviced apartments off Admiralty Way in Lekki Phase 1, with 24-hour power and laundry. A pool claim from one unit listing is unconfirmed and not listed.',
  'unclaimed', 'HTL-SLJ2KN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'camberwall-advantage-2-ikate', 'Camberwall Advantage 2', 'Apartment', 'Lagos',
  'Ikate, Lekki', 'Gbangbala Street, Ikate, Lekki, Lagos', 0, false,
  0, 0, 130000, '/images/hotels/camberwall-advantage-2-ikate.jpg',
  ARRAY['Swimming pool', 'Snooker', 'Balconies', 'Elevator', 'Wi-Fi', 'DStv/Smart TV', 'Housekeeping', '24-hour power', 'Secured estate'],
  'Two-bedroom short-lets in the Camberwall Advantage 2 block on Gbangbala Street, Ikate, with a pool and snooker in a secured estate. Host-let units.',
  'unclaimed', 'HTL-Q30CW4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'residence-22-ikorodu', 'Residence 22', 'Apartment', 'Lagos',
  'Ikorodu', '22 Afolabi Ekiyoyo Avenue, Sholebo Estate, off Igbogbo Road, Ikorodu, Lagos', 0, false,
  0, 0, 180000, '/images/hotels/residence-22-ikorodu.jpg',
  ARRAY['Wi-Fi', 'Snooker', 'Table tennis', 'Secured estate', '24-hour power', 'Daily cleaning', 'Fitted kitchen'],
  'A three-bedroom duplex short-let in Sholebo Estate, Ikorodu, with games, daily cleaning and 24/7 power — suited to family and group stays. No pool.',
  'unclaimed', 'HTL-8TAW8R'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'abode-havens-apartment-mende-maryland', 'Abode Havens Luxurious Apartment', 'Apartment', 'Lagos',
  'Mende, Maryland', '3 Olabisi Close, Mende, Maryland, Lagos', 0, false,
  0, 0, 100000, '/images/hotels/abode-havens-apartment-mende-maryland.jpg',
  ARRAY['Fitted kitchen', 'Wi-Fi', 'Workspace', 'Air conditioning', 'TV', 'Parking', 'Living/dining area'],
  'A one-bedroom serviced apartment in Mende, Maryland, with a fitted kitchen and workspace — handy for Ikeja, Maryland and the airport road. No pool.',
  'unclaimed', 'HTL-5N8T86'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'triple-joy-apartments-magodo', 'Triple Joy Apartments', 'Apartment', 'Lagos',
  'Magodo', '15 Adefeyisan Street, Olowora, Magodo, Lagos', 0, false,
  0, 0, 98000, '/images/hotels/triple-joy-apartments-magodo.jpg',
  ARRAY['24-hour power', 'Air conditioning', 'Fibre Wi-Fi', 'Smart TV', 'DStv', 'Fitted kitchen', 'Workspace', 'Parking', 'Security'],
  'One- and two-bedroom serviced apartments in Olowora, Magodo, with fibre Wi-Fi, workspace and 24/7 power. No pool.',
  'unclaimed', 'HTL-MULK17'
)
on conflict (slug) do nothing;
