-- RoomFinder migration 009 — batch 5 directory listings.
-- Run AFTER migrations 001, 002, 003, 004, 005, 006, 007 and 008, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 22 batch-5 properties (8 Dec 2026, fifth batch under the
--   daily rule: 14 hotels + 8 apartments, ids 1079-1100 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- Why 22, not 25: three candidates were held back — Presken Hotel Ikoyi
--   (the only naira figure is a lagosmove booking-search snapshot, the same
--   pattern batch 4 rejected for God's Touch Apartments Signature);
--   Caldera Suite (official site only, no independent second source found);
--   Kevron Suites and Apartments (DUPLICATE of batch-4 row 72, already
--   listed as kevron-suites-and-apartments — a researcher error, caught at
--   assembly). See docs/lagos-batch-5-research.md. All three are recorded
--   in the registry as held-back, not rejected, and may join a later batch
--   once their blocker is cleared. NOTE: migrations 007 (batch 3) and 008
--   (batch 4) still need manual runs too — the Supabase properties table
--   still holds only the 35 batch-1+2 rows as of 8 Dec 2026, because the
--   apply-migrations GitHub workflow is not yet in the repo (PAT lacks the
--   workflow scope) and its SUPABASE_DB_URL secret is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- Star ratings marked false are unconfirmed or disputed and the site
-- never displays them. Properties without a usable official photo use a
-- unique generated stand-in image hosted in-repo at
-- /images/hotels/<slug>.jpg (The Nordic Hotel Lagos, GrandBee Suites,
-- Citilodge Hotel, Villa Maria Hotel, ibis Lagos Lekki, Crystal Court
-- Lekki, Haute ApartHotel, The Breeze Apartment, Ikeja Airport View
-- Apartments, Avinell X Cantagali Apartment, Keffi Suite); the other 11
-- use downloaded official photos hosted in-repo at the same path
-- (Main Avenue Residence, Emerald Harbour Apartments, 7th Rest
-- Apartments, the five Presken branch photos, Westside Beach Resort &
-- Hotel, Lekki Waterside Hotel, Blue Apple Hotel, Carlson Hotel).
-- Replace stand-ins with real photos at claim time.
--
-- IMAGES NOTE (8 Dec 2026): Next.js caps images.remotePatterns at 50
-- entries and the list stands at 39. NO new hosts were added in this
-- batch — every photo is hosted in-repo, so the build cannot fail on
-- the cap again. The Presken brand photos (Airport Road, White House,
-- Freedom Way) are generic brand photos, not branch-specific; the Alade
-- branch photo is the branch's own gallery image but only 400x300.
-- Citilodge Hotel's official photo URL was header-verified but the site
-- returns an HTML page to file downloads and no Wayback capture exists,
-- so it uses a generated stand-in. Large downloads were compressed to
-- max 1600 px wide before staging (Freedom Way was 7.1 MB).

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-nordic-hotel-lagos', 'The Nordic Hotel Lagos', 'Boutique', 'Lagos',
  'Victoria Island', '258 Kofo Abayomi Street, Victoria Island, Lagos', 4, false,
  0, 0, 498000, '/images/hotels/the-nordic-hotel-lagos.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Bar', 'Conference rooms', 'Laundry service'],
  'A Scandinavian-styled boutique hotel in the middle of Victoria Island, bringing pale, calm, minimalist design to one of the city''s busiest business districts. Its 61 rooms and suites are bright and simply furnished, with big windows looking out over the pool, and three suites named for literary figures. Downstairs, the Rye restaurant, the green-tiled outdoor pool and a small gym give it the feel of a quiet retreat rather than a big city hotel.',
  'unclaimed', 'HTL-NRD1C7'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'grandbee-suites', 'GrandBee Suites', 'Boutique', 'Lagos',
  'Ikeja GRA', '31A Joel Ogunnaike Street, Ikeja GRA, Ikeja, Lagos', 3, false,
  0, 0, 95000, '/images/hotels/grandbee-suites.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Gym', 'Spa', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Room service', 'Laundry service'],
  'A 39-room boutique stay on a quiet street in Ikeja GRA, about fifteen minutes from both airports. Rooms are air-conditioned with minibars and fireplaces in some, and the property pairs a pool and spa with a conference hall and board room, so it works as well for a business trip as for a weekend break. Ikeja City Mall and the Ikeja Golf Course are both a short drive away.',
  'unclaimed', 'HTL-GRB337'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'citilodge-hotel', 'Citilodge Hotel', 'Budget', 'Lagos',
  'Lekki Phase 1', '1 Goshen Estate Road, Lekki Phase 1, Lagos', 4, false,
  0, 0, 60000, '/images/hotels/citilodge-hotel.jpg',
  ARRAY['Swimming pool', 'Gym', 'Bar', 'Free Wi-Fi'],
  'A 45-room budget-friendly hotel on a quiet estate road in Lekki Phase 1, with straightforward rooms, a pool terrace and a rooftop bar. Breakfast for one is bundled into the room rate, the power stays on around the clock, and the rates sit well below most of its Lekki neighbours. A practical base for business trips and short stays near Admiralty Way.',
  'unclaimed', 'HTL-CTL0D6'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-alade', 'Presken Hotels @Alade', 'Boutique', 'Lagos',
  'Ikeja', '17 Alade Avenue, off Obafemi Awolowo Way, Ikeja, Lagos', 3, true,
  0, 0, 60000, '/images/hotels/presken-hotels-alade.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking'],
  'One of the Presken group''s Ikeja branches, just off Obafemi Awolowo Way, a compact business-and-leisure stop with a pool, a gym and a restaurant under one roof. Rooms are air-conditioned with private bathrooms, and family rooms are available for guests travelling with children. The most affordable of the Presken branches in this batch, starting at ₦60,000 a night.',
  'unclaimed', 'HTL-PAL4D3'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-international-airport-road', 'Presken Hotels @International Airport Road', 'Boutique', 'Lagos',
  'Ajao Estate', '50 International Airport Road, Ajao Estate, Ikeja, Lagos', 3, true,
  0, 0, 93500, '/images/hotels/presken-hotels-international-airport-road.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Room service', 'Gym'],
  'The Presken branch built for flyers, on International Airport Road in Ajao Estate about eight minutes'' drive from Murtala Muhammed International Airport. A compact 23-room hotel with an outdoor pool, a restaurant and two bars, aimed at travellers who want to sleep close to the airport without paying airport-hotel prices.',
  'unclaimed', 'HTL-PKAP27'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-white-house', 'Presken Hotels @White House', 'Boutique', 'Lagos',
  'Lekki Phase 1', '19 Michael Olawale-Cole Drive, Lekki Phase 1, Lagos', 3, false,
  0, 0, 85000, '/images/hotels/presken-hotels-white-house.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Parking', 'Room service', 'Laundry service'],
  'A small, calm Presken branch on a quiet street in Lekki Phase 1, around twenty rooms, leaning on its pool, its restaurant and its terrace rather than size. A few minutes from Admiralty Way''s restaurants and the Upbeat Recreation Centre, with rates that undercut most of the bigger Lekki hotels nearby.',
  'unclaimed', 'HTL-PKWH18'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-freedom-way', 'Presken Hotels @Freedom Way', 'Boutique', 'Lagos',
  'Lekki Phase 1', '200 Freedom Way, Lekki Phase 1, Lagos', 3, false,
  0, 0, 72000, '/images/hotels/presken-hotels-freedom-way.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Room service', 'Laundry service'],
  'The second Presken branch in Lekki Phase 1, on Freedom Way a short walk from the area''s restaurants and lounges. A business-friendly stop with a restaurant covering African, seafood and international cooking, a bar, an outdoor pool and meeting rooms, with rates starting lower than its sister branch at the White House.',
  'unclaimed', 'HTL-PKFW55'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'villa-maria-hotel', 'Villa Maria Hotel', 'Boutique', 'Lagos',
  'Lekki Phase 1', '3 John Chuks Nnadi Drive, off African Lane, off Admiralty Way, Lekki Phase 1, Lagos', 3, true,
  0, 0, 69575, '/images/hotels/villa-maria-hotel.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Room service'],
  'An 18-room boutique hotel tucked off African Lane in Lekki Phase 1, a small, accessible stay with a pool, a rooftop terrace and a conference space. It keeps a low profile online with no website of its own, but is listed across the booking platforms at a mid-range price, with free parking, free Wi-Fi and a 24-hour front desk.',
  'unclaimed', 'HTL-VM8R1A'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'westside-beach-resort-hotel', 'Westside Beach Resort & Hotel', 'Boutique', 'Lagos',
  'Okun Ajah', '34 Mopo Akindele Road, Okun Ajah, by Coaster Road, Lekki, Lagos', 0, false,
  0, 0, 85000, '/images/hotels/westside-beach-resort-hotel.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms'],
  'A beachfront resort and hotel on the Okun Ajah stretch of Lekki, pairing a private beach with six room categories, a pool, a rooftop bar and an event centre, so it works as a weekend escape, a family day out and a wedding venue in one place. Rooms come with king-size beds, smart TVs and complimentary breakfast, with horse rides on the sand, cabanas by the pool and a kids'' playground.',
  'unclaimed', 'HTL-WS1D3B'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lekki-waterside-hotel', 'Lekki Waterside Hotel', 'Boutique', 'Lagos',
  'Lekki Phase 1', '2B Wole Olateju Crescent, Lekki Phase 1, Lagos', 3, false,
  0, 0, 50600, '/images/hotels/lekki-waterside-hotel.jpg',
  ARRAY['Restaurant', 'Room service', 'Conference rooms', 'Parking'],
  'A small boutique hotel on Wole Olateju Crescent in Lekki Phase 1 that describes itself as a home away from home, with Ankara-fabric interior details and staff who pay attention to the small things. A restaurant, round-the-clock room service, a conference room and free parking, with rooms on the Lekki–Ikoyi Link Bridge side recommended for the night view.',
  'unclaimed', 'HTL-LW7T2R'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'blue-apple-hotel', 'Blue Apple Hotel', 'Boutique', 'Lagos',
  'Awoyaya', '4 Alh. Raheem Ifayabale Street, opposite Mayfair Garden Estate, Awoyaya, Ibeju-Lekki, Lagos', 3, true,
  0, 0, 60000, '/images/hotels/blue-apple-hotel.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Room service', 'Laundry service'],
  'A 51-room boutique hotel in Awoyaya, on the Ibeju-Lekki side of the peninsula, built for travellers heading to Eleko Beach, Lakowe Golf Club or the Lekki Free Trade Zone rather than the Phase 1 strip. Rooms are modern and simply priced from ₦60,000 with taxes included, with a pool, an in-house restaurant and bar, free parking, fast Wi-Fi and a front desk that answers on WhatsApp within minutes.',
  'unclaimed', 'HTL-BAP3L2'
)
on conflict (slug) do nothing;
insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ibis-lagos-lekki', 'ibis Lagos Lekki', 'Budget', 'Lagos',
  'Lekki Phase 1', 'Plot 3, Block 94, The Providence Street, Lekki Phase 1, Lagos', 3, true,
  0, 0, 128000, '/images/hotels/ibis-lagos-lekki.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Bar', 'Conference rooms', 'Room service'],
  'The newest ibis in Lagos, opened in 2026 on Providence Street in Lekki Phase 1, bringing the brand''s familiar budget formula — compact modern rooms, a pool, a restaurant and a bar — to the Lekki strip. It positions itself as a social hub as much as a place to sleep, with lively entertainment spaces for networking alongside the usual business facilities.',
  'unclaimed', 'HTL-IBL3K1'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'crystal-court-lekki', 'Crystal Court Lekki', 'Boutique', 'Lagos',
  'Lekki Phase 1', '39 Shakiru Anjorin Street, off Admiralty Road, Lekki Phase 1, Lagos', 3, true,
  0, 0, 100000, '/images/hotels/crystal-court-lekki.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Gym', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Laundry service'],
  'A 23-room hotel-apartment hybrid on Shakiru Anjorin Street in Lekki Phase 1 that calls itself a home away from home, mixing hotel rooms with one-, two- and three-bedroom apartments and a three-bedroom duplex. Rooms are dressed up with Persian rugs, flat-screen TVs and ornate bedside lamps, with a conference room, a mini convenience shop, an on-site ATM and a parking garage.',
  'unclaimed', 'HTL-CRY5T1'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'carlson-hotel', 'Carlson Hotel', 'Boutique', 'Lagos',
  'Ikoyi', '13 Royal Palm Drive, Osborne Foreshore Phase II, Ikoyi, Lagos', 3, false,
  0, 0, 56925, '/images/hotels/carlson-hotel.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Spa', 'Gym', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Room service', 'Laundry service'],
  'A 22-room boutique hotel in a glass-fronted modern building on Royal Palm Drive in Osborne Foreshore, a block from the Lagos Lagoon. Carlson sells itself on calm and wellness — a spa, a gym and pool access bundled into the stay — with a restaurant serving African dishes with a modern twist and a bar for the evening. Opened in 2019 and renovated in 2024.',
  'unclaimed', 'HTL-CARL88'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'main-avenue-residence', 'Main Avenue Residence', 'Apartment', 'Lagos',
  'Ajao Estate', '5 Seriki Abass Crescent, Ajao Estate, Oshodi-Isolo, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/main-avenue-residence.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking'],
  'A serviced apartment residence in Ajao Estate, a short drive from the airport, offering two- and three-bedroom flats from ₦150,000 a night. Built around shared leisure spaces — a pool lounge, a gym, a café and a wine bar — it suits travellers who want apartment space with hotel-style facilities close to the airport road.',
  'unclaimed', 'HTL-MA1N4V'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'emerald-harbour-apartments', 'Emerald Harbour Apartments', 'Apartment', 'Lagos',
  'Lekki', 'Lakowe Lakes Golf & Country Estate, Lekki–Epe Expressway corridor, Lekki, Lagos', 0, false,
  0, 0, 250000, '/images/hotels/emerald-harbour-apartments.jpg',
  ARRAY['Bar'],
  'Short-stay apartments inside the Lakowe Lakes Golf & Country Estate on the Lekki–Epe Expressway corridor, from ₦250,000 a night in a resort setting built around a golf course and lakes. A quiet, green alternative to the busier Lekki Phase 1 shortlets, aimed at guests who want space, fresh air and a slower pace while staying within reach of the Lekki axis.',
  'unclaimed', 'HTL-EMH4RB'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  '7th-rest-apartments', '7th Rest Apartments', 'Apartment', 'Lagos',
  'Egbeda', '2 Akinrele Close, Egbeda (Shasha), Lagos', 0, false,
  0, 0, 150000, '/images/hotels/7th-rest-apartments.jpg',
  ARRAY['Free Wi-Fi', 'Restaurant', 'Bar', 'Laundry service', 'Kitchenette'],
  'A serviced apartment block in Shasha, Egbeda, on the Lagos mainland, with stays from ₦150,000 a night including all fees. A full-service stay — concierge, airport transfers, daily housekeeping, an in-house restaurant and bar — about ten minutes from the airport and twenty from Ikeja GRA.',
  'unclaimed', 'HTL-7RST99'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'haute-aparthotel', 'Haute ApartHotel', 'Apartment', 'Lagos',
  'Ikeja', '9 Alade Avenue, Ikeja, Lagos', 0, false,
  0, 0, 35000, '/images/hotels/haute-aparthotel.jpg',
  ARRAY['Free Wi-Fi', 'Kitchenette', 'Bar', 'Parking', 'Laundry service'],
  'A small apart-hotel on Alade Avenue in Ikeja, mixing hotel rooms with self-catering apartments from ₦35,000 a night. A compact, budget-friendly option less than ten minutes from the airports, with its own lounge and bar, a kitchen in the apartments, and power guaranteed by a large generator.',
  'unclaimed', 'HTL-HAUT32'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-breeze-apartment', 'The Breeze Apartment', 'Apartment', 'Lagos',
  'Ikeja', '26 Alhaji Jimoh Street, Adeniyi Jones, Oba Akran, Ikeja, Lagos', 0, false,
  0, 0, 113850, '/images/hotels/the-breeze-apartment.jpg',
  ARRAY['Free Wi-Fi', 'Kitchenette'],
  'A fully serviced three-bedroom duplex in Adeniyi Jones, Ikeja, starting from ₦113,850 a night. A single self-contained home rather than a block — a duplex with a balcony and a guests-only outdoor lounge — aimed at families and small groups who want a whole apartment with round-the-clock power, housekeeping and security a short drive from the airport.',
  'unclaimed', 'HTL-BRZ4P7'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ikeja-airport-view-apartments', 'Ikeja Airport View Apartments', 'Apartment', 'Lagos',
  'Ikeja', '6 Olaide Tomori Street, off Medical Road, Ikeja, Lagos', 0, false,
  0, 0, 72000, '/images/hotels/ikeja-airport-view-apartments.jpg',
  ARRAY['Bar', 'Conference rooms'],
  'A serviced apartment property off Medical Road in Ikeja, a short distance from Computer Village and the airports, with stays from ₦72,000 a night. Its selling point is the rooftop lounge and bar overlooking Ikeja Train Station and the local airport, plus a small conference centre.',
  'unclaimed', 'HTL-IAV2K8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'avinell-x-cantagali-apartment', 'Avinell X Cantagali Apartment', 'Apartment', 'Lagos',
  'Ikoyi', '36 Turnbull Road, Ikoyi, Lagos', 0, false,
  0, 0, 95000, '/images/hotels/avinell-x-cantagali-apartment.jpg',
  ARRAY['Free Wi-Fi', 'Parking', 'Laundry service'],
  'A fully furnished one-bedroom apartment at 36 Turnbull Road in Ikoyi, let by Avinell X Cantagali, the Lagos operating business of the Avinell Group, at ₦95,000 a night. A straightforward serviced shortlet — steady power, fast Wi-Fi, housekeeping and round-the-clock security — in one of Ikoyi''s quiet residential streets.',
  'unclaimed', 'HTL-AVN3L1'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'keffi-suite', 'Keffi Suite', 'Apartment', 'Lagos',
  'Ikoyi', 'Keffi Suite, off Awolowo Road, Falomo, Ikoyi, Lagos', 0, false,
  0, 0, 175000, '/images/hotels/keffi-suite.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Parking', 'Kitchenette', 'Laundry service'],
  'A serviced apartment operation in Falomo, Ikoyi, just off Awolowo Road, with one-bedroom flats from ₦175,000 a night and two-bedroom units rising considerably higher. One of the better-equipped shortlet options in Ikoyi, with a swimming pool, a rooftop lounge, an elevator and full housekeeping, marketed through a string of independent agents.',
  'unclaimed', 'HTL-KFF1S7'
)
on conflict (slug) do nothing;
