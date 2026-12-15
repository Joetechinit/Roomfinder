-- RoomFinder migration 010 — batch 6 directory listings.
-- Run AFTER migrations 001, 002, 003, 004, 005, 006, 007, 008 and 009, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 23 batch-6 properties (9 Dec 2026, sixth batch under the
--   daily rule: 14 hotels + 9 apartments, ids 1101-1123 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- Why 23, not 25: two candidates were held back — Best Western Plus
--   Ambience Hotel Ikeja (no quoted naira tariff anywhere, only USD/GBP
--   conversions — the same pattern batch 4 rejected for God's Touch
--   Apartments Signature; a com-bookdirect "Ambience Hotel and Suite"
--   ₦110,000 rate could not be confirmed as the same property) and De
--   Grandeur Tower Apartment (the only naira figure is a Feb 2024
--   Nairaland guide — stale; current rates are USD-only and the 9 Dec
--   re-check found no current quoted naira rate). See
--   docs/lagos-batch-6-research.md. Both are recorded in the registry as
--   held-back, not rejected, and may join a later batch once their
--   blocker is cleared. NOTE: migrations 007 (batch 3), 008 (batch 4)
--   and 009 (batch 5) still need manual runs too — the Supabase
--   properties table still holds only the 35 batch-1+2 rows as of 9 Dec
--   2026, because the apply-migrations GitHub workflow is not yet in the
--   repo (PAT lacks the workflow scope) and its SUPABASE_DB_URL secret
--   is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- Star ratings marked false are unconfirmed or disputed and the site
-- never displays them. Lufasi Lodges (₦255,000) and Jara Beach Resort
-- (₦144,000) are PER-PERSON, all-inclusive rates before 15% taxes and
-- charges — stated in their descriptions. Properties without a usable
-- official photo use a unique generated stand-in image hosted in-repo at
-- /images/hotels/<slug>.jpg (all four Presken branches, Royalview,
-- Caravel, Chesney, Glee, Riviera Lekki, Signature Apartments Lagos,
-- Box Residence, Candida's Place, Bridge Apartments, One90 Apartment,
-- MAISON 9 Apartments Surulere, Nest and Haven Apartments, 1506 Luxury
-- Apartments); the other 6 use downloaded official photos hosted in-repo
-- at the same path (Riviera Suites, Lufasi Lodges, Lobster Beach Resort,
-- Villa Monument Hotel, Jara Beach Resort, GidiStays). The Wix CDN
-- images for Lufasi and Jara were downloaded, not hotlinked.
-- Replace stand-ins with real photos at claim time.
--
-- IMAGES NOTE (9 Dec 2026): Next.js caps images.remotePatterns at 50
-- entries and the list stands at 39. NO new hosts were added in this
-- batch — every photo is hosted in-repo, so the build cannot fail on
-- the cap again.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-residence', 'Presken Hotels @Residence', 'Boutique', 'Lagos',
  'Ikeja GRA', '8 Rev. Ogunbiyi Street, Ikeja GRA, Lagos', 3, false,
  0, 0, 90000, '/images/hotels/presken-hotels-residence.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Parking'],
  'A compact Presken branch tucked into a quiet GRA side street, a short drive from the airport and Computer Village. The rooms are straightforward and practical — cool air, a private bathroom and a fridge — with a pool and garden space for downtime between mainland appointments.',
  'unclaimed', 'HTL-PKRS24'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-gra', 'Presken Hotels @GRA', 'Budget', 'Lagos',
  'Ikeja GRA', '6 Remi Fani-Kayode Avenue, Ikeja GRA, Lagos', 3, false,
  0, 0, 60000, '/images/hotels/presken-hotels-gra.jpg',
  ARRAY['Free Wi-Fi', 'Parking'],
  'The most affordable of the Presken GRA branches, sitting on a leafy avenue off Oba Akinjobi Way. It trades frills for location: a clean, air-conditioned room a few minutes from the airport, with parking and Wi-Fi covered.',
  'unclaimed', 'HTL-PKGR41'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotel-ikoyi', 'Presken Hotel Ikoyi', 'Boutique', 'Lagos',
  'Ikoyi', '5 Bose Enenmoh Close, Ikoyi, Lagos', 0, false,
  0, 0, 70000, '/images/hotels/presken-hotel-ikoyi.jpg',
  ARRAY['Swimming pool'],
  'Presken''s Ikoyi outpost, set on a quiet close away from the main drag. It offers the brand''s familiar value formula — spacious, calm rooms with a pool — at island prices well below its big-name neighbours. The from-price is disputed across sources and must be re-checked at claim time.',
  'unclaimed', 'HTL-PKIK77'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'royalview-hotel-and-suites', 'Royalview Hotel and Suites', 'Boutique', 'Lagos',
  'Ajao Estate', '5/7 Adeola Ajayi Crescent, Aviation Estate, Ajao Estate, off International Airport Road, Lagos', 3, false,
  0, 0, 60000, '/images/hotels/royalview-hotel-and-suites.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Parking'],
  'A mid-range hotel tucked behind the Welcome Centre near the airport junction, built around a long outdoor pool and a car park with a view of its gym. The rooms run from a ₦60,000 classic to a presidential suite, and the pitch is simple: royal treatment at mainland prices.',
  'unclaimed', 'HTL-RYVW19'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'riviera-suites-victoria-island', 'Riviera Suites', 'Boutique', 'Lagos',
  'Victoria Island', '20 Elsie Femi Pearse Street, Victoria Island, Lagos', 0, false,
  0, 0, 90000, '/images/hotels/riviera-suites-victoria-island.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Gym', 'Free Wi-Fi'],
  'An aqua-themed boutique hotel in the heart of Victoria Island, with three restaurants under one roof and a pool tucked behind the suites. It pitches itself as a small luxury stay for business and leisure alike, a short walk from the island''s main commercial streets. Distinct from Riviera Hotel & Resorts Lekki — different address, different website, different property.',
  'unclaimed', 'HTL-RVST62'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'caravel-suites', 'Caravel Suites', 'Boutique', 'Lagos',
  'Victoria Island', '210 Muri Okunola Street, Victoria Island, Lagos', 3, false,
  0, 0, 37950, '/images/hotels/caravel-suites.jpg',
  ARRAY['Restaurant', 'Bar'],
  'A purpose-built boutique hotel aimed squarely at Victoria Island''s business crowd — small, quiet and keenly priced for the island. Its terrace looks out over Lagos, and the in-house bar and restaurant cover the basics without fuss.',
  'unclaimed', 'HTL-CRVL08'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lufasi-lodges', 'Lufasi Lodges', 'Luxury', 'Lagos',
  'Sangotedo', 'Lufasi Park, Majek 1st Gate, KM 41, Lekki–Epe Expressway, Sangotedo, Lagos', 0, false,
  0, 0, 255000, '/images/hotels/lufasi-lodges.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Free Wi-Fi'],
  'Nigeria''s first geo-dome glamping retreat, set inside a protected forest on the Lekki–Epe corridor. Six glass-fronted domes sit among the trees, each with its own plunge pool, and the rate covers every meal, drinks and the whole park — a slow, screen-free weekend rather than a hotel stay. Rates are per person, all-inclusive, before 15% taxes and charges.',
  'unclaimed', 'HTL-LUFS53'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lobster-beach-resort', 'Lobster Beach Resort', 'Luxury', 'Lagos',
  'Eleko, Ibeju-Lekki', 'Plot 5, Museyo Beach Road, off Eleko Beach Road, Eleko, Ibeju-Lekki, Lagos', 0, false,
  0, 0, 250000, '/images/hotels/lobster-beach-resort.jpg',
  ARRAY['Swimming pool', 'Spa', 'Restaurant', 'Bar'],
  'A boutique beachfront resort on the Atlantic at Eleko, built around pastel loft apartments with ocean views. Everything runs as an all-inclusive package — meals, beach access and activities included — and it is set up for families as much as couples, with a private stretch of sand instead of a crowded public beach.',
  'unclaimed', 'HTL-LBST26'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'villa-monument-hotel', 'Villa Monument Hotel', 'Boutique', 'Lagos',
  'Victoria Island', '9b Oko Awo Street (off Adetokunbo Ademola), Victoria Island, Lagos', 3, false,
  0, 0, 180000, '/images/hotels/villa-monument-hotel.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi'],
  'A small boutique hotel on a quiet Victoria Island street, where every room is themed after a world landmark — from the Burj Khalifa to the Catalan. It is a corporate favourite for its calm setting and strong generator, with a pool and restaurant on site.',
  'unclaimed', 'HTL-VMNT90'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'jara-beach-resort', 'Jara Beach Resort', 'Luxury', 'Lagos',
  'Eleko, Ibeju-Lekki', 'Museyo Beach, Eleko, Lotu Street, off Lekki Free Trade Zone Road, Ibeju-Lekki, Lagos', 0, false,
  0, 0, 144000, '/images/hotels/jara-beach-resort.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar'],
  'A family-run, all-inclusive beachfront resort on Museyo Beach, with just twenty rooms so it never feels crowded. Days run on meals, drinks, the pool and the sand, and everything is booked direct — the resort takes no bookings through third-party sites at all. Rates are per person, all-inclusive, before taxes.',
  'unclaimed', 'HTL-JARA35'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'chesney-hotel', 'Chesney Hotel', 'Boutique', 'Lagos',
  'Victoria Island', '37 Saka Tinubu Street, Victoria Island, Lagos', 4, false,
  0, 0, 140000, '/images/hotels/chesney-hotel.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi'],
  'An exclusive, corporate-facing hotel in the financial heart of Victoria Island, two minutes from Eko Atlantic City. Fifty rooms, a pool and a round-the-clock gym, and a restaurant run by chefs covering Nigerian, continental and Indian dishes — built for long expatriate and company stays.',
  'unclaimed', 'HTL-CHSN14'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'glee-hotel', 'Glee Hotel', 'Boutique', 'Lagos',
  'Victoria Island', '287b Akin Olugbade Street, Victoria Island, Lagos', 3, false,
  0, 0, 70000, '/images/hotels/glee-hotel.jpg',
  ARRAY['Swimming pool', 'Spa', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking'],
  'A new-build luxury hotel and spa in the centre of Victoria Island, aimed at travellers who want the island''s buzz with a pool, a spa and a rooftop bar to come back to. The rooms are modern and the rates sit in the middle of the island''s range.',
  'unclaimed', 'HTL-GLEE47'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'riviera-hotel-resorts-lekki', 'Riviera Hotel & Resorts Lekki', 'Luxury', 'Lagos',
  'Lekki Phase 1', '18 Kenneth Agbakuru Street, Lekki Phase 1, Lagos', 4, false,
  0, 0, 200000, '/images/hotels/riviera-hotel-resorts-lekki.jpg',
  ARRAY['Swimming pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Free Wi-Fi', 'Parking'],
  'A resort-style hotel on a quiet Lekki Phase 1 street, a short walk from Admiralty Way. It mixes hotel rooms with apartment-style stays, and the draw is space and calm — a pool, a spa and a restaurant — without leaving the Lekki strip. Distinct from Riviera Suites, Victoria Island — different address, different website, different property.',
  'unclaimed', 'HTL-RVLK81'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'presken-hotels-signature', 'Presken Hotels @Signature', 'Boutique', 'Lagos',
  'Ikeja GRA', '9 Rev. Ogunbiyi Street, Ikeja GRA, Lagos', 3, false,
  0, 0, 72000, '/images/hotels/presken-hotels-signature.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking'],
  'The smallest of the Presken GRA branches, with just twelve rooms around a year-round outdoor pool. It feels more like a guesthouse than a hotel — a pool bar, a restaurant serving grilled dishes, and a short hop to the airport.',
  'unclaimed', 'HTL-PKSG66'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'signature-apartments-lagos', 'Signature Apartments Lagos', 'Apartment', 'Lagos',
  'Lekki Phase 1', '2B Esther Adeleke Street, Lekki Phase 1, Lagos', 0, false,
  0, 0, 270000, '/images/hotels/signature-apartments-lagos.jpg',
  ARRAY['Free Wi-Fi', 'Parking', 'Kitchenette'],
  'A serviced-apartment block on a quiet Lekki Phase 1 street, a short drive from the Upbeat Recreation Centre, offering large self-contained flats rather than hotel rooms. The four-bedroom units are the headline offer, with full kitchens, round-the-clock power and housekeeping, aimed at families and longer stays.',
  'unclaimed', 'HTL-SGAL23'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'box-residence', 'Box Residence', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Plot 26B, Oladimeji Alo Street, Off Freedom Road, Lekki Phase 1, Lagos', 0, false,
  0, 0, 38850, '/images/hotels/box-residence.jpg',
  ARRAY['Gym'],
  'A compact serviced-apartment block off Freedom Road in Lekki Phase 1, with units ranging from studios to a five-bedroom flat, pitched at guests who want a home base with hotel-style backup rather than a full hotel. The lowest nightly figure found anywhere in this batch comes from its December booking calendar.',
  'unclaimed', 'HTL-BOXR58'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'candidas-place', 'Candida''s Place', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Plot 21 Osita Onyenwe Close, Off Africa Lane, Lekki Phase 1, Lagos', 0, false,
  0, 0, 36000, '/images/hotels/candidas-place.jpg',
  ARRAY['Air conditioning', 'Kitchenette'],
  'A small self-catering serviced-apartment spot off Africa Lane in Lekki Phase 1, pitched as a quiet home-style stay with two-bedroom flats and a mix of African and European décor. At ₦36,000 a day it is one of the cheapest verified entries in this batch.',
  'unclaimed', 'HTL-CAND79'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'gidistays', 'GidiStays', 'Apartment', 'Lagos',
  'Lekki Phase 1', '19c Iweanya Ugbogoh Crescent, off Bisola Durosinmi Etti Drive, off Chris Madueke Drive, Lekki Phase 1, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/gidistays.jpg',
  ARRAY['Free Wi-Fi', 'Kitchenette'],
  'A design-led shortlet operator with furnished apartments across Ikoyi, Lekki and VGC, run as a single brand with round-the-clock power backup, fast Wi-Fi and a dedicated guest-support team. The Lekki Phase 1 studio at Iweanya Ugbogoh Crescent is the cheapest verified GidiStays entry point in naira.',
  'unclaimed', 'HTL-GIDI12'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bridge-apartments', 'Bridge Apartments', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Block 26, Plot 10, Admiralty Way, Lekki Phase 1, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/bridge-apartments.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Parking', 'Kitchenette'],
  'A community-minded apartment block right on Admiralty Way, with landscaped courtyards, shared lounges and an outdoor pool, and flats that run from studios to two bedrooms. The operator leans into longer, sociable stays — on-site management, shared spaces and a concierge — rather than anonymous nightly rooms.',
  'unclaimed', 'HTL-BRDG44'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'one90-apartment', 'One90 Apartment', 'Apartment', 'Lagos',
  'Surulere', '40 Itolo Street, Surulere, Lagos', 0, false,
  0, 0, 63943, '/images/hotels/one90-apartment.jpg',
  ARRAY['Free Wi-Fi', 'Parking', 'Kitchenette'],
  'A well-reviewed Surulere apartment block with fifty kitchen-equipped units, balconies and daily housekeeping, sitting a short drive from Teslim Balogun Stadium. With a 9.2 guest score from nearly two hundred reviews, it is the strongest-rated mainland entry in this batch and one of the cheapest.',
  'unclaimed', 'HTL-ON9031'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'maison-9-apartments-surulere', 'MAISON 9 Apartments Surulere', 'Apartment', 'Lagos',
  'Surulere', '54 Tafawa Balewa Street, Surulere, Lagos', 0, false,
  0, 0, 57549, '/images/hotels/maison-9-apartments-surulere.jpg',
  ARRAY['Bar', 'Free Wi-Fi', 'Parking'],
  'A small ten-room apartment house on Tafawa Balewa Street in Surulere, a five-minute walk from Teslim Balogun Stadium, with garden views, a terrace and a bar. It is a budget-friendly mainland base with a solid review record and simple, sociable shared spaces.',
  'unclaimed', 'HTL-MS9N95'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'nest-and-haven-apartments', 'Nest and Haven Apartments', 'Apartment', 'Lagos',
  'Surulere', '9a Ladipo Labinjo Street, off Bode Thomas, Surulere, Lagos', 0, false,
  0, 0, 70604, '/images/hotels/nest-and-haven-apartments.jpg',
  ARRAY[]::text[],
  'A small apartment stay off Bode Thomas in Surulere, close to Adeniran Ogunsanya, with a high guest score from a small number of reviews. It is a thin file — address and naira price check out across two independent guides, but almost nothing else about the property is published.',
  'unclaimed', 'HTL-NHVN27'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  '1506-luxury-apartments', '1506 Luxury Apartments', 'Apartment', 'Lagos',
  'Surulere', '33 Ade Onitimirin, Off Natufe Street, Bode Thomas, Surulere, Lagos', 0, false,
  0, 0, 120000, '/images/hotels/1506-luxury-apartments.jpg',
  ARRAY['Free Wi-Fi', 'Parking', 'Kitchenette'],
  'Four furnished two-bedroom serviced flats on a quiet Bode Thomas side street in Surulere, run as a single small operation with an on-site supervisor and a dedicated cleaner per stay. Starlink Wi-Fi, round-the-clock power and security, and a PS5 in the living room pitch it at guests who want a comfortable, well-run home base on the mainland.',
  'unclaimed', 'HTL-1506LX'
)
on conflict (slug) do nothing;
