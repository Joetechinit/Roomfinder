-- RoomFinder migration 012 — batch 8 directory listings.
-- Run AFTER migrations 001, 002, 003, 004, 005, 006, 007, 008, 009, 010
-- and 011, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-8 properties (11 Dec 2026, eighth batch under the
--   daily rule: 15 hotels + 10 apartments, ids 1149-1173 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007 (batch 3), 008 (batch 4), 009 (batch 5), 010
--   (batch 6) and 011 (batch 7) still need manual runs too — the Supabase
--   properties table still holds only the 35 batch-1+2 rows as of
--   11 Dec 2026, because the apply-migrations GitHub workflow is not yet
--   in the repo (PAT lacks the workflow scope) and its SUPABASE_DB_URL
--   secret is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- Only Best Western Plus Ambience has a confirmed star rating
-- (stars_confirmed true); every other star figure is aggregator-reported
-- or disputed and the site never displays it. Properties without a
-- usable official photo use a unique generated stand-in image hosted
-- in-repo at /images/hotels/<slug>.jpg (Villa Toscana, Nigus House,
-- The Muse by LVG, The Bryan Residence, La Vintage Apartelle,
-- Vivee Aura, LV-21, Sunny Service Apartment); the other 17 use
-- downloaded official photos hosted in-repo at the same path.
-- Replace stand-ins with real photos at claim time.
--
-- IMAGES NOTE (11 Dec 2026): Next.js caps images.remotePatterns at 50
-- entries and the list stands at 39. NO new hosts were added in this
-- batch — every photo is hosted in-repo, so the build cannot fail on
-- the cap again.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'caritas-inn-igbobi', 'Caritas Inn Igbobi', 'Budget', 'Lagos',
  'Yaba (Igbobi)', 'Igbobi College Road, WAEC Bus Stop, beside First Bank, Yaba, Lagos 101245', 0, false,
  0, 0, 40000, '/images/hotels/caritas-inn-igbobi.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Gym', 'Free Wi-Fi', 'Free parking', 'Air conditioning', 'Elevator', 'Complimentary breakfast'],
  'A practical mainland base on Igbobi College Road by WAEC Bus Stop, a few minutes from Yaba College of Technology and the University of Lagos. Tejuosho Market, Herbert Macaulay Way eateries and the National Theatre are a short drive away, suiting campus visits and mainland business. This is a separate branch from Caritas Inn Yaba on Herbert Macaulay Way — the two are never merged.',
  'unclaimed', 'HTL-4JGSSZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'best-western-plus-ambience-hotel-ikeja', 'Best Western Plus Ambience Hotel Ikeja', 'Luxury', 'Lagos',
  'Ikeja GRA', '12 Allen Avenue, Ikeja GRA, Lagos', 4, true,
  0, 0, 294000, '/images/hotels/best-western-plus-ambience-hotel-ikeja.jpg',
  ARRAY['Outdoor swimming pool', 'Spa', 'Gym', 'Restaurant', 'Bar/Lounge', 'Event spaces', 'Business centre', 'Room service', 'Free Wi-Fi'],
  'An upper-midscale international-brand hotel on Allen Avenue in Ikeja GRA, a short drive from Murtala Muhammed International Airport and Ikeja City Mall. A pool, spa, gym and five event spaces suit corporate travellers and conferences as much as leisure stays, with Allen Avenue''s banks and restaurants on the doorstep. Sources disagree on the rate — the official naira tariff sits well above aggregator dollar rates — so confirm the current price with the hotel.',
  'unclaimed', 'HTL-0IN1N4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'serena-hotel-and-suites-surulere', 'Serena Hotel & Suites', 'Budget', 'Lagos',
  'Surulere (Ijesha)', '48 Asoge Street, off Cele Bus Stop, by Okota/Itire Link Bridge, Ijesha Road, Surulere, Lagos', 3, false,
  0, 0, 35000, '/images/hotels/serena-hotel-and-suites-surulere.jpg',
  ARRAY['Restaurant', 'Room service', 'Breakfast', 'Free Wi-Fi', 'Free parking', 'Laundry', 'Airport pick-up', 'Spa'],
  'A medium-scale hotel near Cele Bus Stop on the Oshodi–Mile 2 side of Surulere, well placed for Apapa, Mile 2 and the airport road. Teslim Balogun Stadium is a short drive away, and room service, laundry and airport pick-up make it a straightforward, pocket-friendly mainland stay.',
  'unclaimed', 'HTL-NVJ5WJ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'suru-express-plus-ikorodu', 'Suru Express Plus Ikorodu', 'Budget', 'Lagos',
  'Ikorodu (Ogolonto)', '1 Omologede Street, off Oba Sekunmade Road, Ogolonto, Ikorodu, Lagos 100211', 0, false,
  0, 0, 27500, '/images/hotels/suru-express-plus-ikorodu.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Gym', 'Breakfast included', 'Free Wi-Fi', 'Free parking', 'Air conditioning', '24-hour room service', 'Car hire'],
  'One of Ikorodu''s larger hotels, this 92-room budget property sits off Oba Sekunmade Road in Ogolonto, on the fast-growing edge of the metropolis. It serves business travellers and families visiting Ikorodu, with the town centre a short drive away. Distinct from Suru Express Plus GRA Ikeja and from BeeSprings Surulere — separate properties, never merged.',
  'unclaimed', 'HTL-ETQWSD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'providha-hotel-and-suites-ikeja', 'Providha Hotel & Suites', 'Luxury', 'Lagos',
  'Ikeja', '795 Mobolaji Bank Anthony Way, Ikeja, Lagos 100271', 0, false,
  0, 0, 105000, '/images/hotels/providha-hotel-and-suites-ikeja.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Cafeteria', 'Arcade', 'Conference facilities', 'Room service', 'Free Wi-Fi', 'Free parking', 'Air conditioning'],
  'A hotel-and-suites inside Providha Fun City on Mobolaji Bank Anthony Way, roughly a 13-minute drive from Murtala Muhammed International Airport. Guests get more than a room: two eateries, a pool, an arcade and family play facilities all sit within the same Ikeja destination.',
  'unclaimed', 'HTL-WQSLJN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'villa-toscana-hotel-lagos', 'Villa Toscana Hotel Lagos', 'Boutique', 'Lagos',
  'Oniru, Victoria Island Extension', '22 Oba Yussuf Way, Oniru, Victoria Extension, Maroko, Lagos 101003', 4, false,
  0, 0, 80500, '/images/hotels/villa-toscana-hotel-lagos.jpg',
  ARRAY['Restaurant', 'Rooftop bar/lounge', 'Event centre', 'Complimentary breakfast', 'Free parking', 'Free Wi-Fi', 'Air conditioning', 'Room service'],
  'A relaxed, modestly priced hotel on Oba Yussuf Way in Oniru, between Victoria Island and Lekki Phase 1, with a rooftop bar looking toward the Atlantic. Rooms, suites and apartments plus an event centre make it a practical base near Oniru and Landmark beaches, The Palms and Nike Art Gallery.',
  'unclaimed', 'HTL-KS54X1'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'gta-hotel-amore-ikeja', 'GTA Hotel Amore', 'Luxury', 'Lagos',
  'Ikeja', '3 Amore Street, off Toyin Street, Allen, Ikeja, Lagos 101233', 0, false,
  0, 0, 164450, '/images/hotels/gta-hotel-amore-ikeja.jpg',
  ARRAY['Rooftop infinity pool', 'Gym', 'Spa', 'Rooftop terrace', 'Restaurant', 'Rooftop bar', 'Room service', 'Conference facilities', '24-hour front desk', 'Laundry', 'Free Wi-Fi', 'Parking'],
  'A 62-room luxury hotel on Amore Street in Ikeja, with studio rooms and suites aimed at business and leisure guests. Its main leisure features are a rooftop infinity pool, terrace, gym and spa, while conference and banquet spaces suit meetings and events. GTA Hotel Amore and GTA Hotel Ikeja are the same property; it is separate from its sister properties God''s Touch Apartments RFK and God''s Touch Apartments Signature in Ikeja GRA.',
  'unclaimed', 'HTL-Y4NZVE'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-colossus-lagos-opebi', 'The Colossus Lagos', 'Boutique', 'Lagos',
  'Opebi, Ikeja', '4/5 Sheraton-Opebi Link Road, Opebi, Ikeja, Lagos', 4, false,
  0, 0, 120750, '/images/hotels/the-colossus-lagos-opebi.jpg',
  ARRAY['Rooftop swimming pool', 'Gym', 'Spa', 'Restaurant', 'Free Wi-Fi', 'Free parking', '24-hour room service', 'Laundry', 'Conference facilities'],
  'A four-star boutique hotel in Opebi, Ikeja, offering standard and executive rooms alongside a broad range of suites. A rooftop pool, gym, spa, dining and meeting facilities make it suitable for both business trips and leisure stays on the mainland.',
  'unclaimed', 'HTL-7T4PP4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'limeridge-signature-hotel-ikeja-gra', 'LimeRidge Signature Hotel', 'Luxury', 'Lagos',
  'Ikeja GRA', '30 Ladoke Akintola Street, GRA Ikeja, Lagos 101233', 0, false,
  0, 0, 145000, '/images/hotels/limeridge-signature-hotel-ikeja-gra.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Event hall', 'Garden', 'Airport pick-up', 'Free Wi-Fi'],
  'A luxury hotel-and-apartment property in the quieter GRA district of Ikeja, with seven categories from Classic rooms to a large family apartment. Guests have a pool, gym, restaurant, garden and a 200-guest event hall, with the airport and Ikeja business districts within driving distance.',
  'unclaimed', 'HTL-VRFSWN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'beni-gold-hotel-ikoyi', 'Beni Gold Hotel, Ikoyi', 'Boutique', 'Lagos',
  'Ikoyi (Parkview Estate)', '9 Agodogba Avenue, Parkview Estate, Ikoyi, Lagos', 0, false,
  0, 0, 100000, '/images/hotels/beni-gold-hotel-ikoyi.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Kitchenette in every room', 'Air conditioning', 'Satellite TV', 'Free Wi-Fi', '24-hour security'],
  'A 72-room hotel tucked inside quiet, secure Parkview Estate in Ikoyi, with kitchenettes in every room suiting longer business and family stays. A pool, gym and a restaurant serving Continental, Asian and local dishes round out a calm estate setting within reach of Victoria Island.',
  'unclaimed', 'HTL-AO3TZV'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'benny-hotel-festac', 'Benny Hotel', 'Budget', 'Lagos',
  'Festac Town', 'Plot 641 1st Avenue, Festac Town, Lagos 102102', 0, false,
  0, 0, 34050, '/images/hotels/benny-hotel-festac.jpg',
  ARRAY['Outdoor pool', 'Gym', 'Restaurant', 'Coffee shop', 'Bar/Lounge', '24-hour room service', 'Complimentary breakfast', 'Business centre', 'Free parking', 'Free Wi-Fi'],
  'A 35-room hotel on 1st Avenue in Festac Town, the quiet residential layout off the Badagry Expressway, within a short drive of Genesis Cinemas and Agboju Market. A pool, gym, restaurant and 24-hour room service give Festac a full-service option well below the Festival Hotel price point. Sources disagree slightly on the rate, so confirm the current price with the hotel.',
  'unclaimed', 'HTL-0M2J1E'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'parkview-astoria-hotel-ikoyi', 'Parkview Astoria Hotel', 'Boutique', 'Lagos',
  'Ikoyi (Parkview Estate)', '18/19 Prince Tayo Adesanya Street, Parkview Estate, Ikoyi, Lagos 101233', 4, false,
  0, 0, 127504, '/images/hotels/parkview-astoria-hotel-ikoyi.jpg',
  ARRAY['Outdoor swimming pool', 'Gym', 'Restaurant', 'Bar/Lounge', 'Pool bar', 'Complimentary breakfast', 'Free Wi-Fi', 'Free parking', 'Meeting hall', 'Billiards', '24-hour room service', 'Airport shuttle'],
  'A boutique hotel inside gated Parkview Estate in Ikoyi, with lagoon-side calm and easy access to Victoria Island and Banana Island. Deluxe, Executive and Diplomatic suites sit alongside a pool, gym, restaurant, bars and meeting spaces aimed at business and leisure guests alike. The from-price is a dated booking snapshot, so confirm the current rate with the hotel.',
  'unclaimed', 'HTL-KFRTR3'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'isglo-hotel-ikoyi', 'Isglo Hotel Ikoyi', 'Luxury', 'Lagos',
  'Ikoyi', '17b Femi Okunnu Street, off Oloto and Glover Road, Ikoyi, Lagos', 4, false,
  0, 0, 154963, '/images/hotels/isglo-hotel-ikoyi.jpg',
  ARRAY['Restaurant', 'Swimming pool', 'Gym', 'Spa', 'Meeting facilities', 'Free Wi-Fi', 'Parking'],
  'A luxury boutique hotel in upscale Ikoyi, close to the lagoon and the Island business districts. Five room grades up to an Executive Suite sit alongside a restaurant, pool, gym, spa services and meeting facilities for business and leisure stays. Sources disagree on the rate, so confirm the current price with the hotel.',
  'unclaimed', 'HTL-OQPD7B'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-baylux-hotel-and-suites-lekki', 'De Baylux Hotel & Suites', 'Luxury', 'Lagos',
  'Lekki (Jakande Estate)', '7B Lekki Beach Road, off Jakande Roundabout, Jakande Estate, Lekki, Lagos 106104', 0, false,
  0, 0, 65000, '/images/hotels/de-baylux-hotel-and-suites-lekki.jpg',
  ARRAY['Swimming pool', 'Spa', 'Gym', 'Rooftop bar', 'Restaurant', 'Complimentary breakfast', 'Free Wi-Fi', 'Football pitch', 'Basketball court', 'Tennis court', 'Conference facilities'],
  'A full-service Lekki hotel near Jakande Roundabout combining rooms and apartments with dining, a pool, spa and gym. Its sports courts and rooftop bar make it as much a leisure and events venue as a place to sleep.',
  'unclaimed', 'HTL-O70Z9M'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'golden-six-hotel-and-restaurant-lekki', 'Golden Six Hotel & Restaurant', 'Boutique', 'Lagos',
  'Lekki Phase 1', 'Plot 2, Block 99, Omorinre Johnson Street, Lekki Phase 1, Lagos 105102', 0, false,
  0, 0, 45000, '/images/hotels/golden-six-hotel-and-restaurant-lekki.jpg',
  ARRAY['Restaurant', 'Lounge', 'Breakfast', 'Free Wi-Fi', 'Smart TV', 'Air conditioning'],
  'A Lekki Phase 1 hotel-restaurant on Omorinre Johnson Street with four room grades from Standard to Deluxe. Published direct naira rates and an on-site restaurant make it an easy mid-range Phase 1 base.',
  'unclaimed', 'HTL-NUAO7R'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'george-residence-lekki', 'George Residence Lekki', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Lekki Phase 1, off Admiralty Way, Lagos', 0, false,
  0, 0, 250000, '/images/hotels/george-residence-lekki.jpg',
  ARRAY['Swimming pool', 'Gym', '24-hour electricity', 'High-speed Wi-Fi', '24-hour security', 'Fully furnished kitchen', 'Housekeeping', 'Secure parking', 'Airport pickup on request'],
  'Serviced apartments in Lekki Phase 1, close to Admiralty Way''s restaurants and nightlife, ranging from studios and one-bedroom units to three-bedroom penthouses, with a minimum stay of one night and reduced monthly and quarterly rates. The Lekki-Ikoyi Link Bridge puts Ikoyi and Victoria Island within easy reach, making it a practical base for first visits, relocations and longer work stays. Run by the George Residence group — separate from its Parkview apartments in Ikoyi, its Banana Island apartments and its TLC hotel in Lekki Phase 1.',
  'unclaimed', 'HTL-OEX2QW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'nigus-house-lekki', 'Nigus House Lekki', 'Apartment', 'Lagos',
  'Lekki Phase 1', '35 Shakiru Anjorin Street, Lekki Phase 1, Lagos 106104', 0, false,
  0, 0, 118910, '/images/hotels/nigus-house-lekki.jpg',
  ARRAY['24-hour electricity', 'Free Wi-Fi', '24-hour security', 'Fully equipped kitchen', 'Daily cleaning', 'Landscaped courtyard', 'Air conditioning', 'Cable TV'],
  'A serviced-apartment property on Shakiru Anjorin Street in Lekki Phase 1 with one- and two-bedroom units, round-the-clock power and security, unlimited internet, daily cleaning and fully equipped kitchens. A private chef, laundry and airport transfers can be arranged on request, suiting business travellers who want a quiet residential base near Admiralty Way.',
  'unclaimed', 'HTL-0WTSFC'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'domo-by-design-union-lekki', 'DOMO by Design Union', 'Apartment', 'Lagos',
  'Ikate, Lekki', '12/14 Meadow Hall Way, Ikate, Lekki Peninsula II, Lagos 106104', 0, false,
  0, 0, 175000, '/images/hotels/domo-by-design-union-lekki.jpg',
  ARRAY['Restaurant', 'Spa', 'Sauna', 'Steam room', 'Swimming pool', 'Gym', 'Meeting hall', 'Gardens', 'Breakfast included'],
  'A Design Union urban retreat in Ikate combining serviced apartments with Edó, a Nigerian-Japanese restaurant, and the Ehima Cave Spa. Stays bundle breakfast with pool, gym, sauna and steam access, and weekly and monthly discounts target longer stays. It is about 10 minutes from Admiralty Way, offering Lekki Phase 1 access from a quieter base. Separate from Design Union''s Eden Heights tower.',
  'unclaimed', 'HTL-ZTZEIZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-muse-by-lvg-lekki-phase-1', 'The Muse by LVG', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Plot 12, Block 58b Hunponu-Wusu Road, Lekki Phase 1, Lagos', 0, false,
  0, 0, 126500, '/images/hotels/the-muse-by-lvg-lekki-phase-1.jpg',
  ARRAY['Restaurant', 'Private balcony', 'Fully equipped kitchen', 'Workspace', 'Lounge'],
  'A small, travel-inspired serviced-apartment collection in Lekki Phase 1 mixing nine individual rooms with three large three-bedroom apartments, each with living space, a kitchen, a workspace and its own balcony. The Meraki restaurant anchors the ground floor, and the property also hosts gallery events, giving it a boutique, artsy character.',
  'unclaimed', 'HTL-8X5GNO'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-bryan-residence-lekki-phase-1', 'The Bryan Residence', 'Apartment', 'Lagos',
  'Lekki Phase 1', '42 Olanrewaju Ninalowo Crescent, off Kafayat Abdulrazak Street, Lekki Phase 1, Lagos', 0, false,
  0, 0, 240350, '/images/hotels/the-bryan-residence-lekki-phase-1.jpg',
  ARRAY['Swimming pool', 'Free parking', 'Free Wi-Fi', 'Air conditioning', 'Fully equipped kitchen', '24-hour concierge', 'Housekeeping', 'Meeting spaces'],
  'A premium Lekki Phase 1 residence pitched at short and extended stays, with concierge, housekeeping and secure parking. Suites include kitchens and modern furnishings, and there is space for private events or business meetings, all within easy reach of Admiralty Way dining and the Lekki-Ikoyi Link Bridge.',
  'unclaimed', 'HTL-CMHDA7'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'la-vintage-apartelle-sangotedo', 'La Vintage Apartelle', 'Apartment', 'Lagos',
  'Sangotedo, Ajah', '4 Gbemisola Close, Vintage Estate, Sangotedo, Lekki, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/la-vintage-apartelle-sangotedo.jpg',
  ARRAY['24-hour power', '24-hour security', 'Free Wi-Fi', 'Smart TV', 'Free parking', 'Washing machine', 'Furnished kitchenette', 'Chef on request'],
  'A small serviced apartelle inside the gated Vintage Estate in Sangotedo, a few minutes from Novare Mall, offering a studio and a one-bedroom unit with round-the-clock power and security, fast Wi-Fi, smart TVs and free parking. Longer stays are priced at lower nightly rates, making it a practical home-style base on the Lekki–Ajah axis.',
  'unclaimed', 'HTL-UQBDLP'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'gods-touch-apartments-signature-ikeja-gra', 'God''s Touch Apartments Signature', 'Apartment', 'Lagos',
  'Ikeja GRA', '75 Oduduwa Crescent, GRA Ikeja, Lagos', 0, false,
  0, 0, 98175, '/images/hotels/gods-touch-apartments-signature-ikeja-gra.jpg',
  ARRAY['Swimming pool', 'Pool bar', 'Gym', 'Restaurant', 'Board room', 'Banquet hall', 'Laundry', 'Free parking', 'Free Wi-Fi', 'Fitted kitchen'],
  'An apartment-hotel in the quiet Ikeja GRA, run by GTA Hospitality Group, mixing hotel rooms and studios with self-catering apartments and suites across 41 units. Pool, gym, restaurant and meeting space make it practical for airport and mainland business stays, minutes from Murtala Muhammed International Airport. Separate from the group''s Remi Fani-Kayode branch and from GTA Hotel Amore. The from-price is a dated booking snapshot, so confirm the current rate.',
  'unclaimed', 'HTL-43PPAW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'vivee-aura-service-apartment-ikeja', 'Vivee Aura Service Apartment', 'Apartment', 'Lagos',
  'Orile Oshodi, Ikeja', '10 Eyinogun Street, Orile Oshodi, Ikeja, Lagos 102214', 3, false,
  0, 0, 189750, '/images/hotels/vivee-aura-service-apartment-ikeja.jpg',
  ARRAY['Restaurant', 'Sauna', 'Free parking', 'Terrace', 'Free Wi-Fi'],
  'A small serviced-apartment property on Eyinogun Street in Orile Oshodi, Ikeja, opened in 2025 and a short distance from Murtala Muhammed International Airport. Its listed unit is a three-bedroom apartment with a living room, private bathroom and free Wi-Fi, with a restaurant, sauna and free parking on site.',
  'unclaimed', 'HTL-IVGI15'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lv-21-apartments-ajao-estate', 'LV-21 Apartments', 'Apartment', 'Lagos',
  'Ajao Estate', '21 Adewunmi Abudu Street, off Osolo Way, Ajao Estate, Lagos 100246', 0, false,
  0, 0, 156860, '/images/hotels/lv-21-apartments-ajao-estate.jpg',
  ARRAY['Self check-in', '24-hour power', 'Free Wi-Fi', 'Smart TV', 'Air conditioning', 'Fully equipped kitchen', 'Daily cleaning', 'Secure parking', 'Work desk'],
  'Modern one-bedroom serviced apartments with living rooms in Ajao Estate, minutes from Lagos airport — a practical base for early flights and short layovers. Units feature smart-lock self check-in, 24/7 power, fast Wi-Fi, a smart TV and a fully equipped kitchen, with a visitor waiting room, daily cleaning and secured parking.',
  'unclaimed', 'HTL-SABOS8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sunny-service-apartment-abule-egba', 'Sunny Service Apartment', 'Apartment', 'Lagos',
  'Abule Egba', '6 Victoria Onipede Close, Abule Egba, Lagos 102213', 0, false,
  0, 0, 126500, '/images/hotels/sunny-service-apartment-abule-egba.jpg',
  ARRAY['Terrace', 'Balcony', 'Free parking', 'Free Wi-Fi', 'Air conditioning', 'Flat-screen TV', 'Dry cleaning', 'Private entrance', 'Equipped kitchen'],
  'A two-bedroom serviced apartment on Victoria Onipede Close in Abule Egba, with a living room, equipped kitchen and two bathrooms. It offers a terrace and balcony, free private parking and free WiFi, plus a private entrance — a self-contained base for small groups on the Lagos mainland.',
  'unclaimed', 'HTL-5PQWKS'
)
on conflict (slug) do nothing;
