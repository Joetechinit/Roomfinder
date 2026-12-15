-- RoomFinder migration 014 — batch 10 directory listings.
-- Run AFTER migrations 001-013, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-10 properties (13 Dec 2026, tenth batch under
--   the daily rule: 15 hotels + 10 apartments, ids 1199-1223 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007 (batch 3) through 013 (batch 9) still need
--   manual runs too — the Supabase properties table still holds only
--   the 35 batch-1+2 rows as of 13 Dec 2026, because the
--   apply-migrations GitHub workflow is not yet in the repo (PAT lacks
--   the workflow scope) and its SUPABASE_DB_URL secret is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- No confirmed star rating in this batch (stars_confirmed false).
-- Minimum-stay/terms flags: Bluewater Sapphire Tower floor listing
-- carries a 3-night minimum; BOF Residences weekend/festive rates,
-- cleaning fee, caution deposit and minimum stays; Adunola Villa
-- promo rate with 2-night minimum; Metropolis caution fee.
-- Images: 12 official photos + 13 unique generated stand-ins, all
-- hosted in-repo at /images/hotels/<slug>.jpg. Replace stand-ins
-- (and the small IcEmpire Ogba photo) with real photos at claim time.
-- No new remotePatterns hosts (cap 50, currently 39).

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-cordis-hotel-ikeja', 'The Cordis Hotel Ikeja', 'Luxury', 'Lagos',
  'Alausa, Ikeja', '12 Ashabi Cole Street, off Agidingbi Road, Alausa, Ikeja, Lagos', 4, false,
  0, 0, 140000, '/images/hotels/the-cordis-hotel-ikeja.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Gym', 'Spa', 'Indoor swimming pool', 'Room service', 'Airport shuttle', 'Free Wi-Fi', 'Concierge'],
  'A polished hotel in Alausa, Ikeja, minutes from the Lagos State Secretariat and Ikeja City Mall. With fine dining, a bar, gym, spa and a small indoor pool, it is aimed squarely at business travellers who want an upmarket mainland stay.',
  'unclaimed', 'HTL-KKSQ25'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ringruby-hotel-united-estate-sangotedo', 'RingRuby Hotel, United Estate', 'Boutique', 'Lagos',
  'Sangotedo, Ajah', 'United Estate, 21 Mopo Road, Sangotedo, Ajah, Lagos', 0, false,
  0, 0, 47187, '/images/hotels/ringruby-hotel-united-estate-sangotedo.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Co-workspace', 'Breakfast', 'Free Wi-Fi', 'Free parking', 'Laundry', '24-hour power'],
  'A small 15-room hotel inside United Estate, Sangotedo, a short drive from Novare Lekki Mall and Lufasi Nature Park. Rooms include breakfast, smart TV and a workstation, with a restaurant, bar and co-workspace on site — a practical, quieter base for the Sangotedo–Ajah corridor. Distinct from the RingRuby branches in Ikeja GRA and Value County Estate — never merged.',
  'unclaimed', 'HTL-VEMH2E'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ringruby-hotel-oduduwa-way-ikeja-gra', 'RingRuby Hotel, Oduduwa Way', 'Boutique', 'Lagos',
  'Ikeja GRA', '7 Sade Onigbajo Close, off Oduduwa Way, Ikeja GRA, Lagos 100001', 0, false,
  0, 0, 75375, '/images/hotels/ringruby-hotel-oduduwa-way-ikeja-gra.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Gym', 'Breakfast', 'Free Wi-Fi', 'Free parking', 'Air conditioning'],
  'A boutique hotel on a quiet close off Oduduwa Way in Ikeja GRA, part of the Five Clover group. Rooms include breakfast, Wi-Fi and workstations, making it a comfortable base for GRA business stays near Allen Avenue and Ikeja City Mall. Distinct from the RingRuby branches in Sangotedo — never merged.',
  'unclaimed', 'HTL-ACDZ5H'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'somerset-suites-surulere', 'Somerset Suites', 'Budget', 'Lagos',
  'Surulere', '47 Ayinde Giwa Street, by James Robertson Road, off Alhaji Masha Road, Surulere, Lagos', 3, false,
  0, 0, 37625, '/images/hotels/somerset-suites-surulere.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Free Wi-Fi', 'Air conditioning', 'Laundry', 'Breakfast in bed'],
  'A small budget hotel on Ayinde Giwa Street in Surulere, near James Robertson Road and Alhaji Masha Road. Rooms come with Wi-Fi, cable TV and air conditioning, with a restaurant and bar on site — a practical mainland base at modest rates. Not Somerset Suites and Apartments in Ikoyi — a different property, never merged.',
  'unclaimed', 'HTL-6B1CA3'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'five-clover-inn-abijo-gra', 'Five Clover Inn, Abijo GRA', 'Budget', 'Lagos',
  'Abijo, Lekki–Epe Expressway', 'Five Clover Inn, Abijo GRA, Lekki–Epe Expressway, behind Rain Oil Filling Station, Lekki 105101, Lagos', 0, false,
  0, 0, 20000, '/images/hotels/five-clover-inn-abijo-gra.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Co-workspace', 'Conference facilities', 'Breakfast', 'Free Wi-Fi', 'Free parking', 'Laundry', '24-hour power'],
  'A 25-room budget inn inside Abijo GRA just off the Lekki–Epe Expressway, behind Rain Oil Filling Station. Power, Wi-Fi, parking and on-site food and drink suit travellers on the Lekki–Epe corridor who want to avoid Lekki Phase 1 prices, with Novare Lekki and Sangotedo close by. Distinct from Five Clover Hotel Monastery, Sangotedo — never merged.',
  'unclaimed', 'HTL-2OMIAG'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ivy-hotel-epe', 'Ivy Hotel Epe', 'Boutique', 'Lagos',
  'Poka/Noforija, Epe', '6 Jagunmolu Street, behind Poka, Noforija, Epe, Lagos', 3, false,
  0, 0, 40000, '/images/hotels/ivy-hotel-epe.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Spa', 'Nightlife'],
  'A modern hotel behind Poka Market in the Noforija side of Epe, with rooms from standard to an apartment suite. On-site dining, bars, a spa and nightlife make it a self-contained stop for Epe town and the Lekki–Epe corridor — one of the few Epe properties with a published naira tariff and its own website. Distinct from the Ivy hotels in Ikeja — never merged.',
  'unclaimed', 'HTL-HE8AC8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'timeless-beach-resort-okun-ajah', 'Timeless Beach Resort & Hotel', 'Luxury', 'Lagos',
  'Okun-Ajah, Ajah', 'Mopo-Akinlade Road, Okun-Ajah, Eti-Osa, Lagos', 3, false,
  0, 0, 85000, '/images/hotels/timeless-beach-resort-okun-ajah.jpg',
  ARRAY['Beachfront', 'Swimming pool', 'Restaurant', 'Bar/Lounge', 'Cinema', 'Quad biking', 'Horse riding', 'Salon', 'Mini-mart'],
  'A beachfront resort on Mopo-Akinlade Road, Okun-Ajah, combining hotel rooms with a pool, restaurant and beach activities from horse riding to quad biking. It suits staycations and group beach days on the Ajah–Abraham Adesanya axis; gate and entry fees for day visitors are charged separately from room rates. Distinct from Paradise Beach Resort, Okun-Ajah — never merged.',
  'unclaimed', 'HTL-17JVAD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ellyxville-hotel-lekki-phase-1', 'Ellyxville Hotel', 'Boutique', 'Lagos',
  'Lekki Phase 1', '8 Africa Lane, off Admiralty Way, Lekki Phase 1, Lagos', 3, false,
  0, 0, 60000, '/images/hotels/ellyxville-hotel-lekki-phase-1.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Swimming pool', 'Free Wi-Fi', 'Free parking', 'Laundry', 'Room service'],
  'A small hotel on Africa Lane off Admiralty Way in Lekki Phase 1, with a restaurant, bar and poolside area. Rooms run from standard to a presidential suite, all with Wi-Fi and flat-screen TV — a calm, central base for Lekki Phase 1, Victoria Island and Ikoyi.',
  'unclaimed', 'HTL-4CD56P'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ambience-hotel-and-resort-magodo', 'Ambience Hotel and Resort', 'Boutique', 'Lagos',
  'Magodo Phase II GRA', '23 Adekunle Banjo Street, Magodo Phase II GRA, Lagos', 3, false,
  0, 0, 61000, '/images/hotels/ambience-hotel-and-resort-magodo.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Breakfast', 'Room service', 'Free Wi-Fi', 'Free parking', 'Laundry', 'Car hire', '24-hour front desk', '24-hour power'],
  'A quiet hotel inside Magodo Phase II GRA on Adekunle Banjo Street, with rooms from Classic up to a Presidential Suite. A restaurant, bar, parking and round-the-clock power and front desk suit stays in this calm residential estate near the CMD Road corridor. Distinct from Best Western Plus Ambience Hotel, Ikeja — never merged.',
  'unclaimed', 'HTL-2HT2PB'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hadmof-hotel-and-suites-ikeja', 'Hadmof Hotel and Suites', 'Boutique', 'Lagos',
  'Ikeja (Alausa side)', '8 Kafi Street, Ikeja, Lagos 101233', 0, false,
  0, 0, 60000, '/images/hotels/hadmof-hotel-and-suites-ikeja.jpg',
  ARRAY['Outdoor swimming pool', 'Gym', 'Garden', 'Hot tub', 'Restaurant', 'Bar/Lounge', 'Free parking', 'Free Wi-Fi'],
  'A 27-room hotel on Kafi Street in Ikeja with an outdoor pool, fitness centre and garden. With a bar, restaurant and free parking, it suits business and leisure guests who want resort-style facilities on the mainland, close to Alausa and Allen Avenue. Distinct from Hadmof Inn, Yaba/Ijegun — never merged.',
  'unclaimed', 'HTL-QY3IZS'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'villa-maxili-hotel-egbeda', 'Villa Maxili Hotel & Apartments', 'Boutique', 'Lagos',
  'Egbeda, Alimosho', '91 Isiba Oluwo Street, off Orelope Street, Egbeda 100269, Lagos', 4, false,
  0, 0, 29500, '/images/hotels/villa-maxili-hotel-egbeda.jpg',
  ARRAY['Restaurant', 'Sports bar', 'VIP lounge', 'Karaoke lounge', 'Event hall', 'Conference facilities', 'Breakfast', 'Free Wi-Fi'],
  'A boutique hotel-and-apartments property in the heart of Egbeda with a sports bar, VIP lounge and event spaces across two wings. Room categories run from Economy to a Presidential Suite, suiting both short stays and small events on the Egbeda–Ikotun axis.',
  'unclaimed', 'HTL-W5VJR7'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'formula-2-hotel-ajao-estate', 'Formula 2 Hotel & Suites', 'Budget', 'Lagos',
  'Ajao Estate, Oshodi-Isolo', '9 Oredola Olojo Street, Ajao Estate, Lagos', 3, false,
  0, 0, 35000, '/images/hotels/formula-2-hotel-ajao-estate.jpg',
  ARRAY['Restaurant', 'Rooftop bar', 'Gym', 'Breakfast', 'Free Wi-Fi', 'Free parking', 'Airport shuttle'],
  'A 36-room budget hotel in a quiet part of Ajao Estate, about seven minutes from Murtala Muhammed International Airport, with a rooftop bar and fitness centre. It is built for early and late flight stopovers, with airport pickup assistance and included breakfast.',
  'unclaimed', 'HTL-RM6DTQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'place2be-hotel-iyana-ipaja', 'Place2be Hotel', 'Budget', 'Lagos',
  'Iyana-Ipaja, Alimosho', '1/3 Kokumo Street, Mosalasi Bus Stop, Iyana Ipaja Road, Alimosho, Lagos', 2, false,
  0, 0, 20350, '/images/hotels/place2be-hotel-iyana-ipaja.jpg',
  ARRAY['Swimming pool', 'Pool bar', 'Restaurant', 'Lounge', 'Gym', 'Spa', 'Club', 'Banquet hall', 'Snooker', 'Breakfast', 'Free Wi-Fi'],
  'A 20-room hotel at Moshalashi roundabout, Iyana-Ipaja, with a pool, gym, club and banquet hall — unusually full facilities for the area. It is handy for the NYSC camp and the Ipaja–Ayobo corridor at budget rates. Distinct from 2Be Hotels Suites & Events, Agbado — never merged.',
  'unclaimed', 'HTL-G9IDKF'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'royal-terrace-hotel-and-towers-isolo', 'Royal Terrace Hotel and Towers', 'Budget', 'Lagos',
  'Oke-Afa, Isolo', '3 & 4 Bestford Avenue, Prince Charles Ezeagwu Close, Oke-Afa Bus Stop, Isolo, Lagos', 0, false,
  0, 0, 25000, '/images/hotels/royal-terrace-hotel-and-towers-isolo.jpg',
  ARRAY['Outdoor swimming pool', 'Restaurant', 'Bar/Lounge', 'Event hall', 'Breakfast', 'Room service', 'Free Wi-Fi', 'Free parking', 'Car rental'],
  'A 36-room hotel with a pool and event hall at Oke-Afa, Isolo, within reach of the Synagogue Church and the Isolo industrial area. A solid mid-range option on the Oshodi–Isolo axis for events and business stays.',
  'unclaimed', 'HTL-HD9CZY'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'cynergy-suites-apapa', 'Cynergy Suites', 'Budget', 'Lagos',
  'Apapa Quays', '2A Liverpool Road, Apapa, Lagos', 3, false,
  0, 0, 14700, '/images/hotels/cynergy-suites-apapa.jpg',
  ARRAY['Outdoor swimming pool', 'Restaurant', 'Bar/Lounge', 'Free Wi-Fi', 'Free parking', '24-hour security'],
  'A long-running budget suite hotel on Liverpool Road in Apapa Quays, aimed at port and maritime business travellers, with an outdoor pool, restaurant and bar. It is a practical, low-cost base for the Apapa ports — Liverpool Road traffic is part of the deal. Distinct from Cynergy Suites Royale, Ajah — never merged.',
  'unclaimed', 'HTL-P6DAWN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-metropolis-lekki', 'The Metropolis Lekki', 'Apartment', 'Lagos',
  'Lekki Phase 1', '8 Abayomi Shonuga Crescent, Lekki Phase 1, Lagos 106104', 0, false,
  0, 0, 260000, '/images/hotels/the-metropolis-lekki.jpg',
  ARRAY['Outdoor swimming pool', 'Gym', 'Restaurant', 'Bar/Lounge', 'Room service', 'Daily housekeeping', '24-hour front desk', 'Free Wi-Fi', 'Free parking', 'Elevator'],
  'A small serviced-apartment property on Abayomi Shonuga Crescent in Lekki Phase 1, with just seven rooms, an on-site restaurant and bar, an outdoor pool and a gym. It suits guests who want hotel-style servicing — daily housekeeping, room service, 24-hour front desk — in a residential Phase 1 street, minutes from Admiralty Way''s restaurants and the Lekki-Ikoyi Link Bridge. Distinct from Metro Apartments, Victoria Island — never merged.',
  'unclaimed', 'HTL-2E1YID'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'icempire-signature-ogba', 'IcEmpire Signature, Ogba', 'Apartment', 'Lagos',
  'Ogba, Ikeja', '1a/B Icempire Close, Harmony Estate, off College Road, Ogba, Ikeja, Lagos', 0, false,
  0, 0, 100000, '/images/hotels/icempire-signature-ogba.jpg',
  ARRAY['Swimming pool', 'Gym', 'Rooftop garden', 'Recording studio'],
  'A serviced-apartment property inside Harmony Estate off College Road, Ogba, offering one- and two-bedroom units with a swimming pool, gym, rooftop garden and even a recording studio on site. It gives mainland guests a self-catering base within reach of Ikeja, Agege and the airport corridor, with leisure facilities more typical of Island properties. Distinct from IcEmpire Signature, Ifako-Ijaiye — never merged.',
  'unclaimed', 'HTL-GZID4V'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'pcg-homes-oniru', 'PCG Homes', 'Apartment', 'Lagos',
  'Oniru, Victoria Island', 'Oniru, Victoria Island, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/pcg-homes-oniru.jpg',
  ARRAY['Rooftop lounge', 'Snooker', 'Fitted kitchen', 'Free Wi-Fi', 'Netflix', 'Laundry service', 'Free parking', '24-hour power', '24-hour security'],
  'A small branded short-let operator running one- and two-bedroom apartments in Oniru, the residential pocket between Victoria Island and Lekki Phase 1, aimed at business stays. Units offer sea views in some cases, a rooftop games lounge and full backup power, with VI''s offices and Lekki''s restaurants both a short drive away.',
  'unclaimed', 'HTL-6QAK4P'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bluewater-sapphire-tower-oniru', 'Bluewater Sapphire Tower', 'Apartment', 'Lagos',
  'Oniru, Victoria Island', 'Remi Olowude Street, Oniru, Victoria Island, Lagos', 0, false,
  0, 0, 125000, '/images/hotels/bluewater-sapphire-tower-oniru.jpg',
  ARRAY['Swimming pool', 'Gym', 'Elevator', 'Fitted kitchen', 'Free Wi-Fi', 'Free parking', '24-hour power', '24-hour security'],
  'A 17-storey residential tower on Remi Olowude Street in Oniru, the first phase of the Bluewater Lagos development, where individual one- to three-bedroom residences are let short-term. Residents and guests share a pool, gym and round-the-clock power, with Victoria Island''s business district on one side and Lekki Phase 1 on the other. Distinct from Sapphire Residences by Crystal — never merged.',
  'unclaimed', 'HTL-28P5Y5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'erere-homes-ajah', 'Erere Homes', 'Apartment', 'Lagos',
  'Ajah (Royal Gardens Estate)', 'D157 Aromire Crescent, Royal Gardens Estate, Ajah, Lagos', 0, false,
  0, 0, 100000, '/images/hotels/erere-homes-ajah.jpg',
  ARRAY['Swimming pool', 'Car hire', 'Airport shuttle', '24-hour power', '24-hour security', 'CCTV'],
  'A branded short-let operator inside Royal Gardens Estate, Ajah, running studio to five-bedroom apartments with round-the-clock power and security and a pool. Optional car hire and airport transfers make it a practical base for the Lekki-Ajah corridor, Sangotedo and the beaches further east.',
  'unclaimed', 'HTL-0I9M45'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bof-residences-akoka-yaba', 'BOF Residences', 'Apartment', 'Lagos',
  'Akoka, Yaba', '8 Ayinke Street, Akoka, Yaba, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/bof-residences-akoka-yaba.jpg',
  ARRAY['Solar power backup', 'Free Wi-Fi', 'Gated compound', '24-hour security', 'Secure parking', 'Airport shuttle'],
  'A pair of private two-bedroom apartments in a gated Akoka compound, a short walk from the University of Lagos main gate. Both are booked whole, with en-suite bedrooms, a sitting room and kitchen, solar backup and round-the-clock security — well suited to visiting parents, academic trips and small families wanting Yaba access without a hotel.',
  'unclaimed', 'HTL-TLFKMA'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'tobby-royal-suites-opebi-ikeja', 'Tobby Royal Suites', 'Apartment', 'Lagos',
  'Opebi, Ikeja', '22 Sule Abuka Street, off Opebi Road, Opebi, Ikeja, Lagos', 0, false,
  0, 0, 40000, '/images/hotels/tobby-royal-suites-opebi-ikeja.jpg',
  ARRAY['Fitted kitchen', 'Meals on order', 'Event hall', 'Recording studio', 'Free Wi-Fi', 'Netflix', 'Secure parking', 'Airport shuttle', '24-hour power'],
  'Self-catering suites and two-bedroom apartments on a quiet Opebi street off Opebi Road, each with a fitted kitchen, aimed at guests who want apartment space with hotel-style support. Meals on order, guarded parking and even a small events hall are on site, with Allen Avenue and Ikeja''s business district minutes away.',
  'unclaimed', 'HTL-LSPEN5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'milestone-boutique-apartments-omole-ikeja', 'Milestone Boutique Apartments', 'Apartment', 'Lagos',
  'Omole Phase 1, Ikeja', 'Adeyemo Akapo Street, Omole Phase 1, Ikeja, Lagos', 0, false,
  0, 0, 85000, '/images/hotels/milestone-boutique-apartments-omole-ikeja.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Fitted kitchen', 'Free Wi-Fi', 'Free parking', 'Cleaning service', '24-hour front desk', '24-hour power', 'Airport shuttle'],
  'Boutique serviced apartments in Omole Phase 1, the gated estate between Ikeja and Ojodu/Berger, ranging from studios to two-bedrooms with kitchens, fast internet and round-the-clock power and front desk. It is a practical base for Ikeja business stays and mainland family visits away from the Island premium.',
  'unclaimed', 'HTL-HZNJ78'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-milton-apartments-oregun-ikeja', 'The Milton Apartments', 'Apartment', 'Lagos',
  'Oregun, Ikeja', 'Juli Estate, off Kudirat Abiola Way, Oregun, Ikeja, Lagos', 0, false,
  0, 0, 45000, '/images/hotels/the-milton-apartments-oregun-ikeja.jpg',
  ARRAY['Fitted kitchen', 'Washing machine', 'Free Wi-Fi', 'Netflix', 'Garden', 'House cleaning', 'Secure parking', '24-hour power', '24-hour security'],
  'Serviced apartments inside gated Juli Estate, Oregun, with equipped kitchens, laundry facilities, streaming TVs and guarded parking. It is an affordable Ikeja option for longer, self-catering stays, close to the Kudirat Abiola Way offices and the Allen/Opebi corridor.',
  'unclaimed', 'HTL-H7RNDN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'adunola-villa-surulere', 'Adunola Villa Serviced Apartment', 'Apartment', 'Lagos',
  'Surulere (Bode Thomas/Akerele axis)', 'Bode Thomas/Akerele axis, Surulere, Lagos', 0, false,
  0, 0, 65000, '/images/hotels/adunola-villa-surulere.jpg',
  ARRAY['Kitchenette', 'Breakfast', 'Cleaning service', 'Free Wi-Fi', 'Free parking', '24-hour front desk', '24-hour power'],
  'A serviced one-bedroom apartment on the Bode Thomas/Akerele axis of Surulere, near the National Stadium side of the mainland, with a furnished lounge, kitchenette, cleaning and 24-hour power. It is simple, secure short-let living for guests whose business is in Surulere, Yaba or the Apapa-Oshodi corridor.',
  'unclaimed', 'HTL-92MIL6'
)
on conflict (slug) do nothing;
