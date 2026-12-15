-- RoomFinder migration 016 — batch 12 directory listings.
-- Run AFTER migrations 001-015, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-11 properties (15 Dec 2026, twelfth batch under
--   the daily rule: 15 hotels + 10 apartments, ids 1249-1273 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- NOTE: migrations 007 (batch 3) through 015 (batch 11) still need
--   manual runs too — the Supabase properties table still holds only
--   the 35 batch-1+2 rows as of 15 Dec 2026, because the
--   apply-migrations GitHub workflow is not yet in the repo (PAT lacks
--   the workflow scope) and its SUPABASE_DB_URL secret is not yet set.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- No confirmed star rating in this batch (stars_confirmed false).
-- Images: 5 official photos + 20 unique generated stand-ins, all
-- hosted in-repo at /images/hotels/<slug>.jpg. Replace stand-ins
-- with real photos at claim time. No new remotePatterns hosts.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sycomore-hotels-badagry', 'Sycomore Hotels Ltd', 'Budget', 'Lagos',
  'Badagry', 'Seje Road, opposite Miracle Oil Service Station, Topa-Ajara, Badagry, Lagos', 3, false,
  0, 0, 13000, '/images/hotels/sycomore-hotels-badagry.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Swimming Pool', 'Air Conditioning', 'Wireless Internet', 'Room Service', 'Conference/Banquet Hall', 'Parking'],
  'A long-standing Badagry hotel on Seje Road at Topa-Ajara, off the Badagry-Seme Expressway corridor. Listings describe comfortable rooms with air conditioning and Wi-Fi, plus a restaurant and bar, a pool, and conference and banquet space that also hosts local events and workshops.',
  'unclaimed', 'HTL-MRSWT7'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'procare-suites-and-resort-epe', 'Procare Suites and Resort', 'Budget', 'Lagos',
  'Epe', '5-7 Procare Avenue, off Oke Ajano Street, Noforija, Epe, Lagos', 3, false,
  0, 0, 31625, '/images/hotels/procare-suites-and-resort-epe.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Air Conditioning', 'Wireless Internet', 'Room Service', 'Breakfast', 'Parking', 'Laundry Service'],
  'A 3-star suites-and-resort property in Noforija, Epe, on Lagos State''s north-eastern lagoon fringe. Room types run from Standard and Deluxe rooms up to studio and two-bedroom apartment-style units, some with kitchenettes, making it a practical base for Epe town and the Lekki-Epe corridor.',
  'unclaimed', 'HTL-14TDKI'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'residency-hotel-lagos-airport-isolo', 'Residency Hotel Lagos Airport', 'Boutique', 'Lagos',
  'Isolo', '9 Asa-Afariogun Street, off International Airport Road, Isolo, Lagos', 3, false,
  0, 0, 94600, '/images/hotels/residency-hotel-lagos-airport-isolo.jpg',
  ARRAY['Swimming Pool', 'Restaurant', 'Bar/Lounge', 'Fitness Centre', 'Air Conditioning', 'Wireless Internet', 'Room Service', 'Airport Shuttle', 'Parking', 'Laundry Service', '24-Hour Front Desk'],
  'A 3-star branch of the Residency Hotels chain on Asa-Afariogun Street off International Airport Road in the Isolo/Ajao Estate axis, positioned for Murtala Muhammed International Airport. It offers an outdoor pool, restaurant and bar, a gym and airport shuttle, with room grades from Standard Deluxe up to Executive Suite Plus.',
  'unclaimed', 'HTL-TDT2OR'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'rita-lori-hotels-surulere', 'Rita Lori Hotels', 'Budget', 'Lagos',
  'Surulere', '1-4 Taoridi Street, off Babs Animashaun Road, Surulere, Lagos', 3, false,
  0, 0, 37000, '/images/hotels/rita-lori-hotels-surulere.jpg',
  ARRAY['Swimming Pool', 'Restaurant', 'Bar/Lounge', 'Nightclub', 'Fitness Centre', 'Event Centre', 'Air Conditioning', 'Wireless Internet', 'Parking'],
  'A well-known Surulere hotel and leisure complex on Taoridi Street off Babs Animashaun Road, combining rooms with a pool, garden bar, nightclub, gym and event centre. It is a lively, social base in the heart of mainland Lagos rather than a quiet retreat.',
  'unclaimed', 'HTL-9Q1CC8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-lilygate-hotel-lekki-phase-1', 'The Lilygate Hotel', 'Luxury', 'Lagos',
  'Lekki Phase 1', '2 Olubunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos', 4, false,
  0, 0, 110000, '/images/hotels/the-lilygate-hotel-lekki-phase-1.jpg',
  ARRAY['Swimming Pool', 'Gym', 'Spa', 'Restaurant', 'Bar/Lounge', 'Wireless Internet', 'Air Conditioning', 'Room Service', 'Meeting Rooms'],
  'A 74-room luxury business hotel on Olubunmi Owa Street in Lekki Phase 1, with 6 suites, a pool, spa and gym. Its restaurant runs buffet services through the day and the Terrace Lounge adds cocktails, grills and live music in the evenings.',
  'unclaimed', 'HTL-GZOF6N'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hotel-capitol-ojodu-ikeja', 'Hotel Capitol', 'Boutique', 'Lagos',
  'Ojodu, Ikeja', '6 Animashaun Close, opposite Omole Phase 1 Gate, Akiode Bus Stop, Ojodu, Ikeja, Lagos', 4, false,
  0, 0, 32500, '/images/hotels/hotel-capitol-ojodu-ikeja.jpg',
  ARRAY['Restaurant', 'Lounge', 'Gym', 'Meeting Room', 'Parking', 'Wireless Internet', 'Air Conditioning', 'Room Service', 'Breakfast'],
  'A 28-room contemporary hotel opposite the Omole Phase 1 gate in Ojodu, Ikeja, with classic and executive rooms, suites and two-bedroom apartments. It has a restaurant, lounge, gym, meeting room and parking.',
  'unclaimed', 'HTL-DPUIII'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'la-cour-hotel-cooper-road-ikoyi', 'La Cour Hotel (Cooper Road)', 'Boutique', 'Lagos',
  'Ikoyi', '3 Cooper Road, Ikoyi, Lagos', 4, false,
  0, 0, 250000, '/images/hotels/la-cour-hotel-cooper-road-ikoyi.jpg',
  ARRAY['Restaurant', 'Breakfast'],
  'A quiet boutique aparthotel on Cooper Road in residential Ikoyi, one of two La Cour branches in the district. Apartment-style one and two-bedroom units suit longer corporate stays, with dining on site.',
  'unclaimed', 'HTL-LPRXY9'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'piccadilly-suites-agungi-lekki', 'Piccadilly Suites', 'Boutique', 'Lagos',
  'Agungi, Lekki', '3 Piccadilly Street, Agungi, Lekki, Lagos', 3, false,
  0, 0, 37000, '/images/hotels/piccadilly-suites-agungi-lekki.jpg',
  ARRAY['Swimming Pool', 'Restaurant', 'Bar/Lounge', 'Gym', 'Parking', 'Wireless Internet', 'Air Conditioning', 'Room Service', '24-hour Electricity', 'Event Hall'],
  'A long-established suites hotel and event centre at Igbo-Efon junction in Agungi, Lekki, with a wide ladder of single rooms through to three and four-bedroom apartments. It has an outdoor pool, restaurant, bar, gym and secure parking.',
  'unclaimed', 'HTL-FMJCJR'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'parktonian-hotel-lekki-phase-1', 'Parktonian Hotel Lekki', 'Luxury', 'Lagos',
  'Lekki Phase 1', 'Plot 2, Kayode Animashaun Street, off Admiralty Way, Lekki Phase 1, Lagos', 3, false,
  0, 0, 120000, '/images/hotels/parktonian-hotel-lekki-phase-1.jpg',
  ARRAY['Swimming Pool', 'Restaurant', 'Bar/Lounge', 'Gym', 'Wireless Internet', 'Room Service', 'Parking', 'Breakfast'],
  'A luxury hotel off Admiralty Way in Lekki Phase 1 with deluxe rooms and double suites, a swimming pool, restaurant, lounge and gym. It is a sister property to the Parktonian at Ikate on the Lekki-Epe Expressway.',
  'unclaimed', 'HTL-K9BO53'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-rigg-place-surulere', 'De Rigg Place', 'Budget', 'Lagos',
  'Surulere', '6 Rafiu Shittu Street, Alaka Estate, Surulere, Lagos', 3, false,
  0, 0, 54000, '/images/hotels/de-rigg-place-surulere.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Wireless Internet', 'Room Service', 'Parking'],
  'A modest hotel inside the secured Alaka Estate in Surulere, on the National Stadium side of the district. It suits travellers who want a quiet residential base with a restaurant and bar, close to Teslim Balogun Stadium and the Surulere nightlife strip.',
  'unclaimed', 'HTL-VSKPML'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'demadera-hotel-oshodi', 'De''Madera Hotel and Suites', 'Budget', 'Lagos',
  'Oshodi', '21 Eniola Adesanya Street, Mafoluku, Oshodi, Lagos', 0, false,
  0, 0, 23000, '/images/hotels/demadera-hotel-oshodi.jpg',
  ARRAY['Restaurant', 'Wireless Internet', 'Parking', '24-Hour Front Desk', 'Breakfast'],
  'A budget hotel in Mafoluku, Oshodi, handy for the airport road and the Oshodi transport interchange. It offers a restaurant, free Wi-Fi and parking with a 24-hour front desk, aimed at travellers passing through the mainland corridor.',
  'unclaimed', 'HTL-WQBWKY'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'musaroq-hotel-ipaja', 'Musaroq Hotel', 'Budget', 'Lagos',
  'Ipaja', '249 Ipaja Road, Opeki Bus Stop, Ipaja, Lagos', 0, false,
  0, 0, 31050, '/images/hotels/musaroq-hotel-ipaja.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Parking', 'Air Conditioning', 'Wireless Internet', 'Event Hall', 'Laundry'],
  'A 20-room budget hotel on Ipaja Road at Opeki Bus Stop in Alimosho, with standard rooms and suites, an eatery, lounge bar and event centre. An on-site supermarket and grill make it a self-contained base in the Ipaja corridor.',
  'unclaimed', 'HTL-4QNT9O'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'pnk-inn-ipaja', 'PnK Inn', 'Budget', 'Lagos',
  'Ipaja', '5/6 Sam Fadiya Street, Abesan Estate Road, Ipaja, Lagos', 0, false,
  0, 0, 26565, '/images/hotels/pnk-inn-ipaja.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Parking', 'Air Conditioning', 'Wireless Internet', 'Breakfast', 'Flat-screen TV'],
  'A down-to-earth inn on Sam Fadiya Street off Abesan Estate Road in Ipaja, on Lagos''s north-west mainland towards Ayobo and Egbeda. It offers rooms and serviced-apartment style stays with an outdoor bar, restaurant and cafe, plus free private parking.',
  'unclaimed', 'HTL-A9XYHZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hotel-di-elegante-surulere', 'Hotel Di Elegante', 'Budget', 'Lagos',
  'Surulere', 'Plot 14 Adelabu Street, Surulere, Lagos', 3, false,
  0, 0, 13000, '/images/hotels/hotel-di-elegante-surulere.jpg',
  ARRAY['Restaurant', 'Breakfast', 'Parking', 'Wireless Internet', 'Laundry', 'Dry Cleaning'],
  'A small hotel on Adelabu Street in the Ikate/Masha side of Surulere, handy for Ojuelegba, Bode Thomas and the National Theatre area. Listings show standard and classic rooms with a restaurant, breakfast, free parking and Wi-Fi.',
  'unclaimed', 'HTL-5IUN23'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'esteem-royal-suites-surulere', 'Esteem Royal Suites', 'Budget', 'Lagos',
  'Surulere', '16 Ibudwu Street, off Dire Road, Surulere, Lagos', 0, false,
  0, 0, 15390, '/images/hotels/esteem-royal-suites-surulere.jpg',
  ARRAY['Restaurant', 'Bar/Lounge', 'Wireless Internet', 'Air Conditioning', 'Parking', '24-hour Electricity', 'Room Service', 'Laundry', 'Dry Cleaning', 'Car Hire', 'Security', 'Refrigerator', 'Flat-screen TV', 'Study Desk'],
  'A budget suites hotel on Ibudwu Street off Dire Road in Surulere, close to Leisure Mall and the Adeniran Ogunsanya shopping corridor. Rooms come with air conditioning, satellite TV and a study desk, and there is a restaurant, bar and guarded parking.',
  'unclaimed', 'HTL-ZDD54M'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'core-house-ogba', 'Core House', 'Apartment', 'Lagos',
  'Ogba, Ikeja', 'Off Mojisola Street, Ifako, Ogba, Ikeja, Lagos', 0, false,
  0, 0, 70000, '/images/hotels/core-house-ogba.jpg',
  ARRAY['24/7 power', 'Wi-Fi', 'Fully furnished', 'Secure environment', 'Balcony (selected units)'],
  'Named studio, one-bedroom and two-bedroom short-let units in Ifako, Ogba, aimed at mainland stays that need furnished space rather than a hotel room. Units are marketed under city names including Dubai, Egypt, Cairo, Atlanta and London.',
  'unclaimed', 'HTL-JFN150'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'prime-gold-apartment-yaba', 'Prime Gold Apartment', 'Apartment', 'Lagos',
  'Alagomeji, Yaba', 'Olonode Street, Alagomeji, Yaba, Lagos', 0, false,
  0, 0, 60000, '/images/hotels/prime-gold-apartment-yaba.jpg',
  ARRAY['Fibre internet', 'Smart TV', 'Netflix', 'Housekeeping', 'Fitted kitchen', 'Dedicated parking', '24/7 power (solar inverter)', 'Secure environment'],
  'A one-bedroom mini-flat in Alagomeji, Yaba, set up for one or two guests who want a serviced base between the mainland and the Island. Solar-inverter power, fibre internet and housekeeping are the headline features.',
  'unclaimed', 'HTL-RMMASX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'prime-oak-apartment-sabo-yaba', 'Prime Oak Apartment', 'Apartment', 'Lagos',
  'Sabo, Yaba', 'Commercial Avenue, Sabo, Yaba, Lagos', 0, false,
  0, 0, 35000, '/images/hotels/prime-oak-apartment-sabo-yaba.jpg',
  ARRAY['24/7 power', 'High-speed internet', 'Workstation', 'Water heater', 'Equipped kitchen', 'Furnished studio'],
  'Serviced studio apartments on Commercial Avenue in Sabo, Yaba, pitched at solo travellers and remote workers who need a workstation and reliable power on the mainland.',
  'unclaimed', 'HTL-ZAB5QR'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'scav-self-catering-apartment-ikotun', 'SCAV Self Catering Apartment', 'Apartment', 'Lagos',
  'Ikotun', '19 Abayomi Abass Street, Second Junction, Governor Road, Ikotun, Lagos', 0, false,
  0, 0, 60000, '/images/hotels/scav-self-catering-apartment-ikotun.jpg',
  ARRAY['Furnished apartments', 'Kitchen facilities', 'Private balconies', 'Air conditioning', 'Laundry', 'Parking', '24-hour services'],
  'Furnished self-catering apartments on Governor Road in Ikotun, offering studio to two-bedroom units for guests who prefer apartment space in the Alimosho axis.',
  'unclaimed', 'HTL-OQYM4C'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-grandeur-tower-apartment-ikeja', 'De Grandeur Tower Apartment', 'Apartment', 'Lagos',
  'Agidingbi, Ikeja', 'Plot 5 Celestial Church Street, Agidingbi, Ikeja, Lagos', 0, false,
  0, 0, 60000, '/images/hotels/de-grandeur-tower-apartment-ikeja.jpg',
  ARRAY['Swimming pool', 'Fitness centre', 'Restaurant', 'Bar', 'Shared lounge', 'Terrace', 'Wi-Fi', 'Free private parking', 'Air conditioning', 'Equipped kitchen', 'Room service', '24-hour front desk', 'Concierge', 'Housekeeping', 'Laundry', 'Lift'],
  'One- to three-bedroom serviced apartments in Agidingbi, Ikeja, with hotel-style facilities including a pool, gym, restaurant and 24-hour front desk - a mainland option for families and longer business stays.',
  'unclaimed', 'HTL-2JSLC8'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sunflower-residence-ikoyi', 'Sunflower Residence Ikoyi', 'Apartment', 'Lagos',
  'Ikoyi', '7 Otunba Bimbo Ashiru Close, off Olawale Daodu Street, off Alfred Rewane Road, Ikoyi, Lagos', 0, false,
  0, 0, 715000, '/images/hotels/sunflower-residence-ikoyi.jpg',
  ARRAY['Swimming pool', 'Gym', 'Concierge', 'Secure parking', 'Fitted kitchen', 'Washing machine', 'Wi-Fi', 'Air conditioning', 'Balconies', 'Smart TV', 'Spa services on request', 'Elevators', '24/7 security', 'CCTV'],
  'Large three-bedroom apartments and four-bedroom penthouse duplexes in Ikoyi, aimed at executives and families wanting full apartment space with pool, gym and concierge support.',
  'unclaimed', 'HTL-XUGEW4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sunflower-residence-oniru', 'Sunflower Residence Oniru', 'Apartment', 'Lagos',
  'Oniru, Victoria Island', '31 Elegba Festival Drive, Abila Abiodun Oniru Road, Victoria Island, Lagos', 0, false,
  0, 0, 231000, '/images/hotels/sunflower-residence-oniru.jpg',
  ARRAY['Apartment-style living', 'Fitted kitchenette', 'Free parking', 'Laundry service', 'Concierge', 'Room service', 'Gated neighbourhood', 'Gym'],
  'One-bedroom serviced apartments in Oniru with hotel-style support services, between Victoria Island offices and Lekki Phase 1.',
  'unclaimed', 'HTL-3MK4NS'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'royal-residences-lagos-victoria-island', 'Royal Residences Lagos', 'Apartment', 'Lagos',
  'Victoria Island', '6 Elsie Femi Pearse Street, Victoria Island, Lagos', 0, false,
  0, 0, 227700, '/images/hotels/royal-residences-lagos-victoria-island.jpg',
  ARRAY['Swimming pool', 'Gym', 'Spa', 'Restaurant', 'Bistro', 'Bar/lounge', 'Wi-Fi', 'Inside parking', 'Air conditioning', 'Laundry service', 'Airport shuttle', 'Business centre'],
  'A boutique Victoria Island property combining guest rooms with serviced three- to five-bedroom apartments and penthouses, plus spa, pool, gym and two dining venues.',
  'unclaimed', 'HTL-9Q40GS'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'magna-laude-shortlet-apartments-ajah', 'Magna Laude Shortlet Apartments', 'Apartment', 'Lagos',
  'Lekki Palm City, Ajah', 'Lekki Palm City Estate, Addo Road, Ajah, Lagos', 0, false,
  0, 0, 59999, '/images/hotels/magna-laude-shortlet-apartments-ajah.jpg',
  ARRAY['Swimming pool', 'Bar', 'Lounge', 'Rooftop lounge', 'Snooker', '24-hour power', 'Inverter backup', 'Wi-Fi', 'Netflix', 'DStv', 'Front desk', 'Cleaning services', 'Security', 'Food services', 'Parking'],
  'One-bedroom mini-flat shortlets inside Lekki Palm City Estate, Ajah, with unusually full communal facilities for the price point - pool, rooftop lounge, snooker, bar and food services.',
  'unclaimed', 'HTL-2ATSUG'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bedrock-residencies-ikeja-gra', 'Bedrock Residencies', 'Apartment', 'Lagos',
  'Ikeja GRA', '53 Oduduwa Way, Ikeja GRA, Ikeja, Lagos', 0, false,
  0, 0, 162000, '/images/hotels/bedrock-residencies-ikeja-gra.jpg',
  ARRAY['Swimming pool', 'Bar/lounge', 'Wi-Fi', 'Secure parking', 'Airport transportation', 'Meeting rooms', '24-hour security', 'Air conditioning', 'Room service', 'Housekeeping', 'Concierge', 'Equipped kitchens', 'Laundry', 'Smart TV', 'Chauffeur on request'],
  'Fully serviced short-let apartments in Ikeja GRA from a multi-location Lagos operator, with pool, bar/lounge, housekeeping and concierge-style services for corporate and family stays.',
  'unclaimed', 'HTL-CMQI8X'
)
on conflict (slug) do nothing;
