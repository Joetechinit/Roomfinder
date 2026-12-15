-- RoomFinder migration 011 — batch 7 directory listings.
-- Run AFTER migrations 001, 002, 003, 004, 005, 006, 007, 008, 009 and 010, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-7 properties (10 Dec 2026, seventh batch under the
--   daily rule: 15 hotels + 10 apartments, ids 1124-1148 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- Why 25, not fewer: the full daily batch verified this round. One candidate,
--   Lifestyle18 (Ikate Elegushi), was struck at assembly — it is already live
--   as lifestyle18-lekki (same address, 50 Gbangbala Street). See
--   docs/lagos-batch-7-research.md. Held-back candidates this round (12 hotels
--   and ~30 apartment leads) are recorded in the research file, not here.
--
-- NOTE: migrations 007 (batch 3), 008 (batch 4), 009 (batch 5) and 010
--   (batch 6) still need manual runs too — the Supabase properties table
--   still holds only the 35 batch-1+2 rows as of 10 Dec 2026, because the
--   apply-migrations GitHub workflow is not yet in the repo (PAT lacks the
--   workflow scope) and its SUPABASE_DB_URL secret is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- Star ratings marked false are unconfirmed or disputed and the site
-- never displays them. Kilo Royal Hotel (row 125) was sealed by LASEPA on
-- 15 Jun 2026 for non-compliance (NAN); it is still listed bookable on
-- Trip.com/Agoda in Dec 2026, so it is listed with the sealing flagged for
-- in-person verification at claim time — see the research doc. Properties
-- without a usable official photo use a unique generated stand-in image
-- hosted in-repo at /images/hotels/<slug>.jpg (Kilo Royal, Presken @Kone
-- Place, The Safron, Suru Express Plus GRA, Caritas Inn Yaba, Vintage
-- Suites, Rosh Beach Resort, Shoregate, Marie's Court, Bluerock
-- Residences VI, Bamgbose, Eddie's Court, Class Apartments, Madiba Court,
-- Noah's Court); the other 10 use downloaded official photos hosted in-repo
-- at the same path (George Residence TLC, Benestar Suites, Vintano, BVK,
-- Golden Tulip Lekki, Airport Golden Tulip, Pishon Havilah, George Residence
-- Banana Island, Haven Lagos, The SafeHouse CIIFA).
-- Replace stand-ins with real photos at claim time.
--
-- IMAGES NOTE (10 Dec 2026): Next.js caps images.remotePatterns at 50
-- entries and the list stands at 39. NO new hosts were added in this
-- batch — every photo is hosted in-repo, so the build cannot fail on
-- the cap again.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'george-residence-tlc', 'George Residence TLC', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'The Providence Street, Lekki Phase 1, Lagos 106104', 3, false,
  0, 0, 90000, '/images/hotels/george-residence-tlc.jpg',
  ARRAY['Restaurant', 'Swimming pool', 'Event centre'],
  'A compact 19-room hotel on The Providence Street in Lekki Phase 1, run by the George Residence group. Breakfast is available as an add-on, and the hotel pairs a restaurant and a pool with an event centre for small gatherings. It is a hotel in its own right — separate from the group''s serviced apartments in Parkview, Ikoyi, and from its Lekki apartments on Admiralty Road.',
  'unclaimed', 'HTL-9T44PJ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'kilo-royal-hotel', 'Kilo Royal Hotel', 'Budget', 'Lagos',
  'Surulere', '16 Adeniyi Adefioye Street, Kilo Bus Stop, Surulere, Lagos 101241', 2, false,
  0, 0, 28000, '/images/hotels/kilo-royal-hotel.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', '24-hour front desk', 'Dry cleaning/Laundry', 'Free self parking', 'Designated smoking areas'],
  'An affordable 53-room hotel on Adeniyi Adefioye Street in Surulere, a short walk from the Kilo bus stop. It keeps things simple — a restaurant, a bar and a round-the-clock front desk, with laundry and free parking for guests. One of the cheapest verified stays on the Lagos mainland.',
  'unclaimed', 'HTL-0TSGX8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-kone-place', 'Presken Hotels @Kone Place', 'Boutique', 'Lagos',
  'Opebi, Ikeja', '23 Sogunle Street, off Mobolaji Bank Anthony Way, Opebi, Ikeja 101233', 0, false,
  0, 0, 54000, '/images/hotels/presken-hotels-kone-place.jpg',
  ARRAY[]::text[],
  'A Presken branch on Sogunle Street in Opebi, just off Mobolaji Bank Anthony Way in Ikeja. Rooms come in Executive, Executive Royal and Supreme Royal categories. Like every Presken branch it is listed on its own, at its own address — separate from the group''s Alade, Airport Road, White House, Freedom Way, Residence, GRA, Ikoyi and Signature branches.',
  'unclaimed', 'HTL-IK28D6'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'benestar-suites', 'Benestar Suites', 'Budget', 'Lagos',
  'Surulere', '34 Tafawa Balewa Crescent, off Adeniran Ogunsanya Street, Surulere, Lagos 101241', 3, false,
  0, 0, 30000, '/images/hotels/benestar-suites.jpg',
  ARRAY['Restaurant', '24-hour bar', 'Terrace', 'Free Wi-Fi', 'Free parking', 'Room service', 'Dry cleaning/Laundry', 'Luggage storage'],
  'A small 12-room suites hotel on Tafawa Balewa Crescent in Surulere, a short walk from Adeniran Ogunsanya Street. A restaurant and a 24-hour bar sit alongside the basics — free Wi-Fi, free parking and room service — at a budget price. Sources disagree on the rate (from ₦30,000 to ₦45,000), so confirm the current price with the hotel.',
  'unclaimed', 'HTL-9EP3GV'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-safron-hotel-ikeja', 'The Safron Hotel Ikeja', 'Luxury', 'Lagos',
  'Ikeja GRA', '57 Joel Ogunnaike Street, GRA Ikeja, Lagos', 0, false,
  0, 0, 105000, '/images/hotels/the-safron-hotel-ikeja.jpg',
  ARRAY['Outdoor pool', 'Gym', 'Full-service spa', '2 restaurants', '2 bars', 'Rooftop terrace', 'Free parking', 'Free Wi-Fi', '24-hour front desk', 'Airport shuttle', 'Banquet hall'],
  'A full-service hotel on Joel Ogunnaike Street in Ikeja GRA, run under the BON Hotels brand. It is one of the better-equipped GRA options, with a pool, spa and gym, two restaurants, two bars and a rooftop terrace, plus an airport shuttle. It opened in May 2021 with 54 rooms. Rates vary widely across sources (from ₦105,000 to around ₦205,000), so confirm the current price before booking.',
  'unclaimed', 'HTL-Y4AYYU'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'suru-express-plus-gra-ikeja', 'Suru Express Plus GRA Ikeja', 'Budget', 'Lagos',
  'Ikeja GRA', '49A Joel Ogunnaike Street, GRA Ikeja, Lagos 100271', 0, false,
  0, 0, 40000, '/images/hotels/suru-express-plus-gra-ikeja.jpg',
  ARRAY['Air-conditioning', 'Fridge', 'Internet', 'Reading table', 'Room service', 'Safes', 'Ironing boards'],
  'The GRA branch of the Suru Express chain, on Joel Ogunnaike Street in Ikeja GRA. A straightforward 32-room hotel aimed at business and airport travellers, with room service and in-room safes and fridges. It is a separate property from Suru Express Surulere (now BeeSprings Hotel) and from Suru Express Plus Ikorodu.',
  'unclaimed', 'HTL-1R0UZC'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'caritas-inn-yaba', 'Caritas Inn, Yaba', 'Budget', 'Lagos',
  'Yaba', '336 Herbert Macaulay Way, Onike, Yaba, Lagos', 3, false,
  0, 0, 52000, '/images/hotels/caritas-inn-yaba.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Free Wi-Fi', 'Concierge', 'Dry cleaning/Laundry', '24-hour front desk', 'Desks', 'Electric kettles', 'Rainfall showers'],
  'A 52-room hotel on Herbert Macaulay Way in Onike, Yaba, part of the Five Clover Hotel Group. It serves the Yaba and Sabo area with a restaurant and bar, concierge and laundry, and rooms fitted with desks and kettles for longer stays.',
  'unclaimed', 'HTL-WYOMH4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'vintano-hotel', 'Vintano Hotel', 'Luxury', 'Lagos',
  'Lekki Phase 1', '5 Kayode Animashaun Street, Lekki Phase 1, Lagos 105102', 4, false,
  0, 0, 198000, '/images/hotels/vintano-hotel.jpg',
  ARRAY['Spa', 'Outdoor pool', 'Rooftop pool', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Free breakfast', 'Free parking', 'Gym', 'Steam room', 'Banquet hall', 'Rooftop lounge', 'Private cinema'],
  'A modern luxury hotel on Kayode Animashaun Street in Lekki Phase 1, opened in 2023. It leans on leisure — a rooftop lounge and pool, a spa, a gym and a private cinema — alongside a restaurant and an executive lounge, with round-the-clock resident services. Star ratings disagree across sources (four or five stars), so none is shown.',
  'unclaimed', 'HTL-RWGQJ2'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'vintage-suites-surulere', 'Vintage Suites', 'Budget', 'Lagos',
  'Surulere', '15C Akinhanmi Street, off Funsho Williams Avenue, by FO Filling Station, Surulere, Lagos 101241', 0, false,
  0, 0, 25000, '/images/hotels/vintage-suites-surulere.jpg',
  ARRAY['24-hour front desk', 'Security gate'],
  'A budget suites hotel on Akinhanmi Street in Surulere, off Funsho Williams Avenue. Small and simple, with a 24-hour front desk and a security gate, aimed at travellers who want a cheap base on the mainland.',
  'unclaimed', 'HTL-BZ4103'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bvk-hotel-suites-surulere', 'BVK Hotel & Suites', 'Budget', 'Lagos',
  'Surulere', '2 Okanlawon Ajayi Street, Surulere, Lagos', 3, false,
  0, 0, 23000, '/images/hotels/bvk-hotel-suites-surulere.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Free Wi-Fi', 'Free self parking', '24-hour front desk', 'Laundry', 'Room service', 'Minibars', 'Safes', 'Desks', 'Rainfall showers'],
  'A 29-room budget hotel in Surulere with a restaurant and bar, free Wi-Fi and parking, and rooms fitted with minibars, safes and rainfall showers. One of the cheapest verified options in this batch.',
  'unclaimed', 'HTL-MLBIJ5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'golden-tulip-lekki', 'Golden Tulip Lekki', 'Boutique', 'Lagos',
  'Lekki Phase 1', '18 Obafemi Anibaba Street, off Admiralty Way, Lekki Phase 1, Lagos 105102', 3, false,
  0, 0, 170000, '/images/hotels/golden-tulip-lekki.jpg',
  ARRAY['Outdoor pool', 'Restaurant', 'Bar', '24-hour front desk', 'Free parking', 'Dry cleaning'],
  'A 32-room hotel on Obafemi Anibaba Street, just off Admiralty Way in Lekki Phase 1, operated by Sunflower Hospitality. It offers a pool, restaurant and bar on a quiet residential street a short walk from the Lekki waterfront. It is a different property from Festival Hotel (formerly Golden Tulip Festac) and from Airport Golden Tulip Hotel. Sources disagree on the rate (from ₦170,000 to ₦260,000 across room categories), so confirm the current price.',
  'unclaimed', 'HTL-RG5HUD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'airport-golden-tulip-hotel', 'Airport Golden Tulip Hotel', 'Boutique', 'Lagos',
  'Ajao Estate', '40–42 Murtala Muhammed International Airport Road, Ajao Estate, Ikeja, Lagos 102214', 3, false,
  0, 0, 80000, '/images/hotels/airport-golden-tulip-hotel.jpg',
  ARRAY['Outdoor pool', 'Spa', 'Fitness centre', 'Restaurant', '2 bars', 'Free buffet breakfast', 'Free Wi-Fi', 'Free parking', 'Room service', 'Airport shuttle', 'Rooftop hall'],
  'A 73-room hotel on the airport road in Ajao Estate, Ikeja, built for stopovers at Murtala Muhammed International Airport. It has a pool, spa and gym, two bars, a free buffet breakfast and a paid airport shuttle, plus a rooftop hall for events. A different property from Golden Tulip Lekki and from Festival Hotel (formerly Golden Tulip Festac).',
  'unclaimed', 'HTL-4D6FNV'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'pishon-havilah-resorts-badagry', 'Pishon Havilah Resorts', 'Luxury', 'Lagos',
  'Badagry', 'Sea Beach, No. 1 Tosum Beach Road, Tosuvi Agonkekanmen, Agonrin, Badagry, Lagos', 0, false,
  0, 0, 60000, '/images/hotels/pishon-havilah-resorts-badagry.jpg',
  ARRAY['Beach access', 'Swimming pool', 'Restaurant', 'Bar & lounge', 'Night club', 'Games', 'Horse rides', 'Beach huts', 'Spa & wellness', 'Fitness centre', 'Banquet hall', 'Airport shuttle', 'Free Wi-Fi', 'Air conditioning', 'Laundry', 'Business centre', 'Elevator', 'Free parking', '24-hour reception', 'Daily housekeeping'],
  'A beach resort on Tosum Beach Road in Badagry, with direct beach access and a full leisure set — pool, spa, fitness centre, night club, horse rides and beach huts — alongside a restaurant, bar and banquet hall. One of two verified Badagry properties in this batch, with 20 rooms across Classic, Deluxe, Executive and Signature categories.',
  'unclaimed', 'HTL-9I2BPJ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'rosh-beach-resort-badagry', 'Rosh Beach Resort', 'Luxury', 'Lagos',
  'Badagry', 'Sakpo, Badagry-Seme Expressway, Badagry, Lagos', 3, false,
  0, 0, 50000, '/images/hotels/rosh-beach-resort-badagry.jpg',
  ARRAY['Private pools', 'Private hot tubs', 'Balconies', 'Free Wi-Fi', 'Beachfront access', 'Coco Bar', 'Board games', 'Nightlife', 'Secure private party spaces', 'Restaurant', 'Bar', '24-hour front desk', 'Free valet parking', 'Luggage storage', 'Free breakfast', 'Game room', 'Boutique', 'Horse riding', 'Nightclub'],
  'A beachfront resort on the Badagry-Seme Expressway, near Suntan Beach, mixing hotel cabins, short-let cabanas and tents. It is built for parties and family getaways — private pools and hot tubs, a Coco Bar, a game room, horse riding and a nightclub — with free breakfast and a 24-hour front desk. Not to be confused with Suntan Beach itself, a public beach rather than a hotel.',
  'unclaimed', 'HTL-OI5HJ7'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'shoregate-hotels', 'Shoregate Hotels', 'Luxury', 'Lagos',
  'Ikeja GRA', '29 Joel Ogunnaike Street, GRA Ikeja, Lagos 101233', 4, false,
  0, 0, 140000, '/images/hotels/shoregate-hotels.jpg',
  ARRAY['Outdoor pool', 'Gym', 'Rooftop patio', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Free parking', '24-hour front desk', '24-hour room service', 'Laundry/Dry cleaning', 'Meeting rooms', 'Business centre', 'Concierge', 'Luggage storage'],
  'A modern 76-room hotel on Joel Ogunnaike Street in Ikeja GRA, a few minutes from the airport. It is a full-service independent hotel — pool, gym, rooftop patio, restaurant and bar, with 24-hour room service and a business centre — and a strong alternative to the big chains on the same street. An older rate of ₦60,000–₦80,000 circulates from 2025; the current booking-calendar rate is used here, so confirm the price.',
  'unclaimed', 'HTL-3MAOT5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'george-residence-banana-island', 'George Residence Banana Island', 'Apartment', 'Lagos',
  'Banana Island', 'Banana Island Road, Ikoyi, Lagos', 0, false,
  0, 0, 250000, '/images/hotels/george-residence-banana-island.jpg',
  ARRAY['Private kitchen', 'High-speed WiFi', 'Backup power', '24-hour security', 'Housekeeping', 'Swimming pool', 'Gym access'],
  'A serviced-apartment block on Banana Island Road offering two- and three-bedroom apartments and penthouse suites of 155–350 square metres, sleeping four to six guests. Named units include Ormonde, Clover, Burdock, Kava, Filbert and Rosewood I and II. It shares an operator with the listed George Residence serviced apartments in Parkview, Ikoyi, but it is a separate building at a separate address, with its own unit set. Minimum stay is one night.',
  'unclaimed', 'HTL-NXBZSZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'maries-court-ikeja-gra', 'Marie''s Court', 'Apartment', 'Lagos',
  'Ikeja GRA', '15/17 Reverend Ogunbiyi Street, Ikeja GRA, Lagos', 0, false,
  0, 0, 30000, '/images/hotels/maries-court-ikeja-gra.jpg',
  ARRAY['24-hour power', 'High-speed internet', 'Smart TV with Netflix', 'Housekeeping', 'Swimming pool', 'Washing machine', 'Secured estate'],
  'A serviced-apartment block in a secured estate in Ikeja GRA, run by Bellisconie Concept, with standard and executive studios and one- and two-bedroom apartments, all fully serviced. The lowest studio rate is used as the from-price; larger units cost more.',
  'unclaimed', 'HTL-9UTBW8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bluerock-residences-victoria-island', 'Bluerock Residences', 'Apartment', 'Lagos',
  'Victoria Island', '64 Kofo Abayomi Street, Victoria Island, Lagos', 0, false,
  0, 0, 480000, '/images/hotels/bluerock-residences-victoria-island.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Lounge', 'Bar', 'Gym', 'Hotel-style reception', 'En-suite bathrooms', 'Free internal parking', 'Laundry', 'Air conditioning'],
  'A serviced-apartment building on Kofo Abayomi Street with luxury suites and penthouses, a restaurant and lounge and bar on site, and a café (Cafe Blu) inside the complex. A separate Bluerock Residences building exists in Lekki Phase 1; only the Victoria Island building is listed here, and the Lekki one is held back because its rates are quoted in dollars only.',
  'unclaimed', 'HTL-SKGK5D'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'haven-lagos-yaba', 'Haven Lagos', 'Apartment', 'Lagos',
  'Yaba', '21 Amusa Street, Abule Ijesha, Yaba, Lagos', 0, false,
  0, 0, 80000, '/images/hotels/haven-lagos-yaba.jpg',
  ARRAY['Restaurant', 'Cocktail bar and shisha lounge', 'Spa', 'Gym', 'Fast Wi-Fi', '24/7 concierge', 'Airport pickup', 'Daily housekeeping'],
  'A boutique stay in Yaba with 12 rooms, every one with a kitchenette, so it reads as apartment-style living with hotel services — a restaurant, cocktail bar and shisha lounge, spa and gym on site. It is listed as an apartment because of the kitchenettes; it describes itself as a boutique hotel.',
  'unclaimed', 'HTL-GCZYEW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'safehouse-ciifa-ikoyi', 'The SafeHouse CIIFA', 'Apartment', 'Lagos',
  'Ikoyi', '4B Onikoyi Lane, Parkview Estate, Ikoyi, Lagos', 0, false,
  0, 0, 45000, '/images/hotels/safehouse-ciifa-ikoyi.jpg',
  ARRAY['Air conditioning', 'WiFi', 'Clean linens', 'En-suite master rooms', 'Three recording studios', 'Meeting room', 'Lawn'],
  'A creative compound in Parkview Estate combining guest rooms with three recording studios, a meeting room and a lawn — a distinctive stay aimed at creatives and small teams rather than a conventional serviced-apartment block. Rooms sleep two to five guests.',
  'unclaimed', 'HTL-56SYTV'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bamgbose-apartments-surulere', 'Bamgbose Apartments', 'Apartment', 'Lagos',
  'Surulere', 'No. 6 Hassan Idowu Street, Surulere, Aguda, Lagos', 0, false,
  0, 0, 101200, '/images/hotels/bamgbose-apartments-surulere.jpg',
  ARRAY['Air conditioning', 'Balcony', 'Free WiFi', 'Parking'],
  'A small apartment block in Aguda, Surulere, with two-bedroom units and private balconies. Five rooms are listed for the property, aimed at travellers who want a quiet residential base on the mainland.',
  'unclaimed', 'HTL-QEMHH8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'eddies-court-chevron', 'Eddie''s Court', 'Apartment', 'Lagos',
  'Chevron', '6a Wale Hammed Street, Chevron Bera Estate, Lekki, Lagos', 0, false,
  0, 0, 75000, '/images/hotels/eddies-court-chevron.jpg',
  ARRAY['24-hour power', 'Air conditioning', 'High-speed WiFi', 'Smart TV', 'Netflix', 'DStv', 'Washing machine', 'Housekeeping', 'Self-check-in', 'Security gate', 'Perimeter fencing', 'Security personnel', 'Parking', 'Fitted kitchen', 'En-suite bedroom with bathtub'],
  'A stylish one-bedroom serviced apartment in Chevron''s Bera Estate with an open-plan living area, a fitted kitchen and an en-suite bedroom with a bathtub, in a gated estate with self-check-in. Power is covered by generator, solar and inverter.',
  'unclaimed', 'HTL-UZER2B'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'class-apartments-opebi-ikeja', 'Class Apartments', 'Apartment', 'Lagos',
  'Opebi, Ikeja', '8 Omodara Street, off Ajanaku Street, off Salvation Road, Opebi, Ikeja, Lagos', 0, false,
  0, 0, 31625, '/images/hotels/class-apartments-opebi-ikeja.jpg',
  ARRAY[]::text[],
  'A premium residential apartment stay in Opebi, Ikeja, a short distance from the airport and Ikeja Train Station. No facilities are confirmed for this property at present, so none are promised here; the listing will be completed when its owner claims it.',
  'unclaimed', 'HTL-YZ91E4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'madiba-court-ikate-elegushi', 'Madiba Court', 'Apartment', 'Lagos',
  'Ikate Elegushi', '68 Kusenla Road, Eti-Osa, Lagos', 0, false,
  0, 0, 63250, '/images/hotels/madiba-court-ikate-elegushi.jpg',
  ARRAY['En-suite bathrooms'],
  'A short-let apartment block in Ikate Elegushi from the same local group as Lifestyle18, with three-bedroom flats and studio rooms, all en-suite. It is a different building at a different address from its sister property, so it is listed on its own.',
  'unclaimed', 'HTL-J7TGHJ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'noahs-court-apartments-lekki-phase-1', 'Noah''s Court Apartments', 'Apartment', 'Lagos',
  'Lekki Phase 1', '5 Tesmot Close, Castle and Temple Drive, Lekki Phase 1, Lagos', 0, false,
  0, 0, 253000, '/images/hotels/noahs-court-apartments-lekki-phase-1.jpg',
  ARRAY['Secure parking', '24-hour security', 'Housekeeping services'],
  'A luxury serviced-apartment block in Lekki Phase 1, described as premier luxury accommodation with secure parking, round-the-clock security and housekeeping. Its verification is thinner than most of this batch — a booking platform plus a review directory — so its details should be re-checked when its owner claims it.',
  'unclaimed', 'HTL-LR23EA'
)
on conflict (slug) do nothing;

