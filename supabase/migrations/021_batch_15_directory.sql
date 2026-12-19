-- RoomFinder migration 021 - batch 15 directory listings.
-- Run AFTER migrations 001-020, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-15 properties (researched 19 Dec 2026, fifteenth
--   batch under the daily rule: 15 hotels + 10 apartments, ids 1324-1348
--   in data/real-hotels.ts) as "unclaimed" directory listings - visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007-020 still need manual runs too - the Supabase
-- properties table still holds only the 35 batch-1+2 rows as of
-- 19 Dec 2026, because the apply-migrations GitHub workflow is not yet
-- in the repo (PAT lacks the workflow scope) and its SUPABASE_DB_URL
-- secret is not yet set. The prepared event-halls batch 3 draft also
-- used number 021 locally; whichever lands second must renumber.
--
-- Prices are indicative "from" prices - the site labels them that way.
-- No confirmed star rating in this batch (stars_confirmed false).
-- Images: 5 official photos + 20 unique generated stand-ins, all
-- hosted in-repo at /images/hotels/<slug>.jpg. Replace stand-ins
-- with real photos at claim time. No new remotePatterns hosts.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'royal-kakas-suites-and-hotel', 'Royal Kakas Suites and Hotel', 'Boutique', 'Lagos',
  'Satellite Town', 'No 25 Community Road, Satellite Town, Lagos', 0, false,
  0, 0, 50000, '/images/hotels/royal-kakas-suites-and-hotel.jpg',
  ARRAY['Swimming pool', 'Pool bar', 'VIP bar', 'Lounge', 'Restaurant'],
  'A suites hotel on Community Road in Satellite Town, the planned residential district on the Lagos-Badagry Expressway side of Amuwo-Odofin, handy for Festac Town and the Mile 2 corridor. Rooms run from Classic to Executive categories, with a pool bar, VIP bar and lounge for guests who want to unwind without leaving the property.',
  'unclaimed', 'HTL-W76U8K'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-ahi-residence', 'The AHI Residence', 'Boutique', 'Lagos',
  'Yaba (Jibowu)', '19 Lawal Street, off Oweh Street, Jibowu, Yaba, Lagos', 0, false,
  0, 0, 35437, '/images/hotels/the-ahi-residence.jpg',
  ARRAY['Restaurant', 'Breakfast', 'TV lounge', 'Wi-Fi', 'Internet cafe', 'Air conditioning', 'Parking', 'Room service', 'Concierge', '24-hour power'],
  'An 18-room, alcohol-free, non-smoking residence on Lawal Street in Jibowu, a quiet residential pocket of Yaba a short walk from Yaba College of Technology and the WAEC office. It is pitched at professionals and academic visitors, with a restaurant serving Nigerian and continental dishes and complimentary breakfast.',
  'unclaimed', 'HTL-LNX4K3'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-dreams-hotel-sangotedo', 'De Dreams Hotel & Apartments', 'Boutique', 'Lagos',
  'Sangotedo, Ajah', 'Plot 1 Idowu Dabiri Street, beside Blenco Supermarket, Sangotedo, Ajah, Lagos', 0, false,
  0, 0, 55000, '/images/hotels/de-dreams-hotel-sangotedo.jpg',
  ARRAY['Outdoor pool', 'Restaurant', 'Bar', 'Spa', 'Event spaces', 'Parking', 'Wi-Fi', 'Air conditioning', 'Breakfast'],
  'A Sangotedo base just off the Lekki-Epe Expressway beside Blenco Supermarket, handy for Ajah, Abraham Adesanya and the Novare Mall side of the corridor without paying Lekki Phase 1 rates. Rooms run from superior rooms up to studio and one-bedroom apartments, with a pool, spa and dining on site for evenings in.',
  'unclaimed', 'HTL-59HU6L'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'jaftel-hotels-and-suites-ikorodu', 'Jaftel Hotels & Suites', 'Budget', 'Lagos',
  'Odogunyan, Ikorodu', '35/37 Tinubu Estate Road, Odogunyan Bus Stop, off Odo-Nla, Ikorodu, Lagos', 0, false,
  0, 0, 10500, '/images/hotels/jaftel-hotels-and-suites-ikorodu.jpg',
  ARRAY['Swimming pool', 'Gym', 'Bar', 'Restaurant', 'Event hall', 'Nightclub', 'Wi-Fi', 'Breakfast', 'Parking', '24-hour power'],
  'A large budget hotel on Tinubu Estate Road in Odogunyan, Ikorodu, near the Sagamu Road corridor and the polytechnic side of town. Pool, gym, bar and event facilities serve Odogunyan and greater Ikorodu guests who want facilities without central-Lagos prices.',
  'unclaimed', 'HTL-YRO3TX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'first-colony-creek-hotel-ketu', 'First Colony Creek Hotel', 'Boutique', 'Lagos',
  'Ikosi Ketu', '13 Alhaji Yekini Aromolate Street, Shangisha, Ikosi Ketu, Lagos', 0, false,
  0, 0, 18975, '/images/hotels/first-colony-creek-hotel-ketu.jpg',
  ARRAY['Swimming pool', 'Rooftop bar', 'Lounge', 'Gym', 'Conference room', 'Wi-Fi', 'Breakfast', 'Parking', 'Airport shuttle', '24-hour power'],
  'A 26-room business hotel in Shangisha, Ikosi Ketu, close to Ogudu, Ojota and Maryland routes. Its pool, rooftop bar and conference room suit Ketu-Ikeja work trips that need more than a basic lodge.',
  'unclaimed', 'HTL-HO5O4G'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'african-garden-lodge', 'African Garden Lodge', 'Boutique', 'Lagos',
  'Omole Phase 1, Ikeja', '418 Omofade Crescent, off Lateef Jakande Road, Omole Phase 1, Lagos', 0, false,
  0, 0, 40000, '/images/hotels/african-garden-lodge.jpg',
  ARRAY['Garden', 'Restaurant', 'Bar', 'Wi-Fi', 'Air conditioning', 'Parking'],
  'A small, African-art-themed lodge tucked inside the gated, residential streets of Omole Phase 1, off Lateef Jakande Road between Ikeja and the airport. Its garden, bars and restaurant make it a calm mainland base for guests who prefer character over a big business hotel, well placed for Ikeja GRA, Maryland and Third Mainland Bridge trips to the Island. No pool is listed.',
  'unclaimed', 'HTL-BA1GMZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'aquatic-suites-and-lounge', 'Aquatic Suites and Lounge', 'Budget', 'Lagos',
  'Surulere', 'Oscar Abu Crescent / Yomi Oshikoya Close, Budget House, Surulere, Lagos', 0, false,
  0, 0, 17000, '/images/hotels/aquatic-suites-and-lounge.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Bar', 'Wi-Fi', 'Parking', 'Air conditioning', 'Breakfast'],
  'A budget suites-and-lounge property off the Adeniran Ogunsanya axis of Surulere, a short drive from Teslim Balogun Stadium and the National Stadium district. It works as an affordable mainland base for stadium events, family visits in Aguda and Bode Thomas, and trips across to Yaba and Ojuelegba, with a pool, restaurant and bar on site.',
  'unclaimed', 'HTL-2U9F3F'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'delsam-hotel', 'Delsam Hotel', 'Budget', 'Lagos',
  'Odogunyan, Ikorodu', '2 Prince Adeneye Adeowo Street, Odogunyan, Ikorodu, Lagos', 0, false,
  0, 0, 13000, '/images/hotels/delsam-hotel.jpg',
  ARRAY['Restaurant', 'Bar', 'Parking', 'Air conditioning', 'Breakfast', 'Laundry'],
  'A budget hotel in Odogunyan, on the northern side of Ikorodu off the Shagamu Road corridor, handy for the polytechnic, Odogunyan bus stop and family or work visits in that end of town. It offers simple air-conditioned rooms with a restaurant, bar and on-site parking at one of the lower price points in Ikorodu. No pool.',
  'unclaimed', 'HTL-R7U8X3'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hotel-ibis-royale-ajao-estate', 'Hotel Ibis Royale', 'Boutique', 'Lagos',
  'Ajao Estate', '41 Murtala Mohammed International Airport Road, Ajao Estate, Lagos', 0, false,
  0, 0, 53000, '/images/hotels/hotel-ibis-royale-ajao-estate.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Wi-Fi', 'Event hall', 'Parking', 'Room service', 'Air conditioning'],
  'An independent 66-room airport-road hotel in Ajao Estate, a short drive from Murtala Muhammed International Airport and well placed for early departures or late arrivals. It is a fuller-service option than most Ajao Estate budget stays, with a pool, gym, restaurant and event hall on site.',
  'unclaimed', 'HTL-AK8FEC'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ikeja-central-hotel', 'Ikeja Central Hotel', 'Budget', 'Lagos',
  'Adeniyi Jones, Ikeja', '6 Obe Street, off Adeniyi Jones Avenue, Ikeja, Lagos', 0, false,
  0, 0, 19500, '/images/hotels/ikeja-central-hotel.jpg',
  ARRAY['Restaurant', 'Bar', 'Meeting facilities', 'Parking', 'Laundry', 'Wi-Fi', 'Air conditioning', 'Breakfast'],
  'A long-running budget hotel off Adeniyi Jones, in the thick of mainland Ikeja''s offices, eateries and transport links towards Allen Avenue, Computer Village and the airport. Its 24-hour restaurant and bar and meeting rooms make it a practical work-trip base, with room rates well below the Ikeja GRA hotels. No pool.',
  'unclaimed', 'HTL-BED0MD'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'crownedge-hotels-ikeja', 'Crownedge Hotels', 'Boutique', 'Lagos',
  'Allen Avenue, Ikeja', '13 Afolabi Aina Street, behind Old Alade Market, off Allen Avenue, Ikeja, Lagos', 0, false,
  0, 0, 40000, '/images/hotels/crownedge-hotels-ikeja.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Gym', 'Banquet hall', 'Wi-Fi', 'Parking', 'Room service', 'Airport transfers', 'Breakfast', '24-hour front desk'],
  'A small 16-room boutique hotel tucked behind Alade Market off Allen Avenue, putting guests in the middle of Ikeja''s Allen/Opebi restaurant and nightlife strip while staying on a quieter side street. It has its own restaurant, lounge bar and gym, and suits business travellers who want Allen Avenue access without a big-chain bill.',
  'unclaimed', 'HTL-4TZBYI'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'choice-luxe-lagos', 'Choice Luxe Lagos', 'Luxury', 'Lagos',
  'Opebi, Ikeja', '30A Felicia Koleoso Street, off Agbaoku Street, off Opebi Road, Ikeja, Lagos', 0, false,
  0, 0, 67084, '/images/hotels/choice-luxe-lagos.jpg',
  ARRAY['Outdoor pool', 'Restaurant/bistro', 'Bar', 'Wi-Fi', 'Parking', 'Room service', 'Laundry', '24-hour reception', 'Breakfast'],
  'An upscale Opebi hotel off Agbaoku Street, between Allen Avenue''s nightlife and Ikeja GRA''s quieter streets, with an outdoor pool and its own bistro. It is one of the smarter mainland options for airport layovers and business stays that still want a pool and proper dining without crossing to the Island.',
  'unclaimed', 'HTL-RRA58P'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'executive-hotel-and-suites-ogba', 'Executive Hotel and Suites', 'Boutique', 'Lagos',
  'Ogba, Ikeja', '4 Awofisayo Close, beside Samuel Ilori Court, Ogba, Ikeja, Lagos', 0, false,
  0, 0, 98181, '/images/hotels/executive-hotel-and-suites-ogba.jpg',
  ARRAY['Restaurant', 'Bar/lounge', 'Conference and event halls', 'Wi-Fi', 'Parking', 'Air conditioning'],
  'A newer boutique hotel in Ogba, on the Berger side of Ikeja with quick access towards the Lagos-Ibadan Expressway, Computer Village and Allen Avenue. Standard, executive and suite rooms sit alongside a restaurant, bar and sizeable event and conference halls, making it as much a functions venue as a place to sleep. No pool.',
  'unclaimed', 'HTL-0GFCKX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'weena-resort-lekki', 'Weena Resort', 'Boutique', 'Lagos',
  'Lekki Phase 1', '11 Professor Kiumi Akingbehin Street, off Omorere Johnson Street, Lekki Phase 1, Lagos', 0, false,
  0, 0, 55000, '/images/hotels/weena-resort-lekki.jpg',
  ARRAY['Restaurant', 'Bar', 'Parking', 'Wi-Fi', 'Air conditioning', 'Breakfast'],
  'A small Lekki Phase 1 hotel off Omorere Johnson Street, within easy reach of Admiralty Way''s restaurants and bars and the Lekki-Ikoyi link towards Victoria Island. Standard, deluxe and king rooms are sold with breakfast on the listed rates, at prices below many Phase 1 neighbours. No pool is listed.',
  'unclaimed', 'HTL-T7YNX6'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'flora-suites-maryland', 'Flora Suites', 'Budget', 'Lagos',
  'Maryland, Ikeja', '4A Aderibigbe Shitta Street, Maryland, Ikeja, Lagos', 0, false,
  0, 0, 46540, '/images/hotels/flora-suites-maryland.jpg',
  ARRAY['Outdoor pool', 'Restaurant', 'Bar/lounge', 'Breakfast', 'Wi-Fi', 'Parking', 'Air conditioning'],
  'A small Maryland hotel a short walk from Maryland Mall and the Maryland bus stop, on the Ikorodu Road corridor between Ikeja and the Island bridges. For its size it is well equipped, with an outdoor pool, restaurant and bar, and it undercuts most Ikeja GRA options.',
  'unclaimed', 'HTL-LP2VTI'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ugv-exclusive-studio-suite-sangotedo', 'UGV Exclusive Studio Suite', 'Apartment', 'Lagos',
  'Ajah / Sangotedo', 'Ajah/Sangotedo, Lekki, Lagos (exact unit address given after booking)', 0, false,
  0, 0, 35000, '/images/hotels/ugv-exclusive-studio-suite-sangotedo.jpg',
  ARRAY['Air conditioning', 'Fitted kitchen', 'Washing machine', 'Wi-Fi', 'TV', 'Solar-powered backup', 'Parking', 'Non-smoking', 'Guarded estate'],
  'A compact solar-powered studio in a guarded estate on the Ajah-Sangotedo axis, run by Unity Global Ventures'' UGV Shortlet Rentals. It suits solo travellers and couples who want a self-catering base near Sangotedo shopping without Lekki Phase 1 prices.',
  'unclaimed', 'HTL-1BJXE5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'deluxe-by-ova-oniru', 'Deluxe by Ova Oniru', 'Apartment', 'Lagos',
  'Oniru, Victoria Island', 'Oniru, Victoria Island, Lagos (no street address published)', 0, false,
  0, 0, 280000, '/images/hotels/deluxe-by-ova-oniru.jpg',
  ARRAY['Rooftop swimming pool', 'Gym', 'Private balcony', 'Elevator', 'Smart TV', 'Netflix', 'Wi-Fi', 'Fitted kitchen', 'En-suite bedroom', 'Parking', '24-hour power', '24-hour security', 'Housekeeping'],
  'A one-bedroom apartment in Oniru marketed by Ova Deluxe Property with rooftop pool and gym access. It is pitched at staycation guests who want Victoria Island-Lekki Phase 1 access with hotel-style servicing.',
  'unclaimed', 'HTL-1E248X'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'adele-by-siaca-royalle-lekki-phase-1', 'Adele by Siaca Royalle', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Lekki Phase 1, Lagos (no street address published)', 0, false,
  0, 0, 400000, '/images/hotels/adele-by-siaca-royalle-lekki-phase-1.jpg',
  ARRAY['Swimming pool', 'Gym', 'Snooker', 'PS5', 'Netflix', 'DStv', 'Smart TV', 'Elevator', 'Parking', 'Security gate'],
  'A premium three-bedroom furnished apartment in a secured Lekki Phase 1 neighbourhood, operated by Siaca Royalle LTD. Entertainment is the draw - snooker, PS5, pool and gym - with restaurants, supermarkets and clubs nearby.',
  'unclaimed', 'HTL-MVPVLC'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'whispering-palm-villa-lekki', 'Whispering Palm Villa', 'Apartment', 'Lagos',
  'Lekki (Chevron side)', 'Sir Robert Nebolisa Street, Peaceville Estate, Lekki, Lagos', 0, false,
  0, 0, 200000, '/images/hotels/whispering-palm-villa-lekki.jpg',
  ARRAY['Gated estate', '24-hour backup power', 'Wi-Fi', 'Air conditioning', 'Fitted kitchen', 'Washing machine', 'Parking'],
  'A bright two-bedroom flat inside gated Peaceville Estate, near Chevron, VGC and Ikota Mall, with the Lekki Conservation Centre nearby. Backup power via inverter and generator is the headline for guests who need uninterrupted stays, sleeping up to four.',
  'unclaimed', 'HTL-SM89V2'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'clay-stay-ikoyi', 'Clay Stay', 'Apartment', 'Lagos',
  'Ikoyi', 'Banana Island Road, Ikoyi, Lagos (no building number)', 0, false,
  0, 0, 470000, '/images/hotels/clay-stay-ikoyi.jpg',
  ARRAY['Swimming pool', 'Gym', '24-hour power', 'Unlimited internet', 'Smart TV', 'Fitted kitchen', 'Smart-lock self check-in', 'King beds', 'Washing machine/dryer', 'Housekeeping', 'Elevator', 'CCTV/security', 'Parking'],
  'Two brand-new two-bedroom lofts, Clay 1 and Clay 2, on Banana Island Road in Ikoyi, bookable separately or combined as a four-bedroom stay. Pool, gym and smart-lock self check-in come with premium Ikoyi pricing.',
  'unclaimed', 'HTL-A6ERY4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-duch-apartments-surulere', 'The Duch Apartments', 'Apartment', 'Lagos',
  'Aguda, Surulere', '40 Akinyele Street, Aguda, Surulere, Lagos', 0, false,
  0, 0, 80000, '/images/hotels/the-duch-apartments-surulere.jpg',
  ARRAY['Air conditioning', 'Smart TV', 'Netflix/DStv', 'Wi-Fi', '24-hour power', 'Water heater', 'Washer-dryer', 'Cleaning', 'Intercom', '24-hour security', 'Smart-card access', 'Parking', 'Fitted kitchen'],
  'A small serviced-apartment block in Aguda with three two-bedroom and four one-bedroom furnished flats. Units are en-suite with open-plan kitchens, smart TVs and key-card entry, aimed at short business and family stays on the mainland.',
  'unclaimed', 'HTL-KMH6M6'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hayat-apartments-and-homes-maryland', 'Hayat Apartments & Homes', 'Apartment', 'Lagos',
  'Maryland, Ikeja', '10 Adeoye Adeyemi Street, Peace Estate, Maryland, Ikeja, Lagos', 0, false,
  0, 0, 70000, '/images/hotels/hayat-apartments-and-homes-maryland.jpg',
  ARRAY['Air conditioning', 'Wi-Fi', 'Flat-screen TV', 'Fitted kitchen', 'Washing machine', 'Housekeeping', 'Laundry on request', 'Parking', '24-hour security', 'CCTV'],
  'Furnished serviced studio, two- and three-bedroom apartments in Peace Estate, Maryland, pitched at business travellers and corporate teams. Daily, weekly and monthly stays are offered, with a refundable damage deposit on arrival.',
  'unclaimed', 'HTL-5H5K77'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'goshen-luxury-apartments-and-suites-ago-palace-way', 'Goshen Luxury Apartments & Suites', 'Apartment', 'Lagos',
  'Ago Palace Way', 'No. 16 Ibiwoye Street (Muyibat Oyefusi Street), Goshen Estate, Ago Palace Way, Lagos', 0, false,
  0, 0, 90000, '/images/hotels/goshen-luxury-apartments-and-suites-ago-palace-way.jpg',
  ARRAY['24-hour power support', 'Starlink Wi-Fi', 'Secure parking', 'Housekeeping', 'Gated estate', 'Air conditioning', 'Balcony/patio', 'Fitted kitchen', 'Washing machine', '24-hour security'],
  'Short-stay serviced apartments inside gated Goshen Estate on Ago Palace Way, comprising a two-bedroom apartment and a three-bedroom duplex. It markets round-the-clock power, Starlink internet and secure parking for guests on the Festac/Isolo corridor.',
  'unclaimed', 'HTL-NOT84F'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'rbz-apartments-mende-maryland', 'RBZ Apartments', 'Apartment', 'Lagos',
  'Mende, Maryland', '16b Olu Ogunyemi Street, Arowojobe Estate, Mende, Maryland, Lagos', 0, false,
  0, 0, 70000, '/images/hotels/rbz-apartments-mende-maryland.jpg',
  ARRAY['Steady power supply', 'Wi-Fi', 'En-suite rooms', 'Air conditioning', 'Kitchen/kitchenette', 'Parking', 'Bar'],
  'Serviced one- to four-bedroom apartments in Arowojobe Estate, Mende, marketed on steady power and round-the-clock free Wi-Fi. All rooms are en-suite and air-conditioned, suiting longer mainland stays near Maryland Mall. No pool.',
  'unclaimed', 'HTL-1GBNNN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'peacespace-yaba', 'PeaceSpace', 'Apartment', 'Lagos',
  'Sabo, Yaba', 'Sabo, Yaba, Lagos (exact location after booking)', 0, false,
  0, 0, 80000, '/images/hotels/peacespace-yaba.jpg',
  ARRAY['Air conditioning', 'Kitchenette', 'Fitted kitchen', 'Balcony', 'Washing machine', 'Flat-screen TV'],
  'A brand-new one-bedroom shortlet in Sabo, Yaba, run by Peacespace Lifestyle Limited, with a balcony, washing machine and self-catering kitchen. Its mainland position gives easy access to UNILAG, the Island and central Lagos, and a two-bedroom unit is also offered.',
  'unclaimed', 'HTL-663TJ3'
)
on conflict (slug) do nothing;
