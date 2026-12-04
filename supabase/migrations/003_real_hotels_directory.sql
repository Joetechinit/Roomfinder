-- RoomFinder migration 003 — real hotels directory + claim fields.
-- Run AFTER migration 002, in the Supabase SQL Editor (Dashboard >
-- SQL Editor > New query > paste > Run). Safe to re-run: every
-- statement is guarded (IF NOT EXISTS / ON CONFLICT DO NOTHING).
--
-- What it does:
--   1. Adds hotel_id (HTL-XXXXXX, unique) + stars_confirmed to
--      properties, and the new claim fields to claims.
--   2. Creates the private claim-proofs storage bucket (proof
--      documents are only ever reached through the service key).
--   3. Inserts the 10 real Lagos hotels (batch 1) as "unclaimed"
--      directory listings — visible to guests as not yet
--      bookable, claimable by their owners.
--   4. Deletes the 16 invented demo hotels (their rooms cascade).
--   5. Backfills a hotel ID for any property row that lacks one.

-- ---------------------------------------------------------------- columns
alter table public.properties
  add column if not exists hotel_id text unique,
  add column if not exists stars_confirmed boolean not null default true;

alter table public.claims
  add column if not exists claimant_email text,
  add column if not exists claimant_role text,
  add column if not exists cac_number text,
  add column if not exists hotel_contact text,
  add column if not exists proof_file_path text;

-- ------------------------------------------------------- proof bucket
-- Private bucket: no storage policies are added on purpose —
-- nobody reads it directly. Owners upload through
-- POST /api/claim-proof (service key) and admins open a
-- document through GET /api/claim-proof (60-second signed URL).
insert into storage.buckets (id, name, public)
values ('claim-proofs', 'claim-proofs', false)
on conflict (id) do nothing;

-- ------------------------------------------------------- real hotels
-- Batch 1 (10 hotels). Prices are indicative "from" prices — the
-- site labels them that way. Star ratings marked false are
-- unconfirmed or disputed and the site never displays them.
insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'eko-hotels-and-suites', 'Eko Hotels & Suites', 'Luxury', 'Lagos',
  'Victoria Island', 'Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos', 5, true,
  0, 0, 225000, 'https://www.ekohotels.com/assets/img/eko-hotel.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Spa', 'Parking', 'Bar', 'Conference rooms'],
  'Eko Hotels & Suites is one of the largest hotel complexes in Lagos, spread across four wings — Eko Hotel, Eko Suites, Eko Gardens and Eko Signature — on Adetokunbo Ademola Street in Victoria Island. The property overlooks Eko Atlantic City and the Atlantic Ocean, about ten minutes from the city centre and around forty-five minutes from the airport, and it has long been one of the city''s best-known venues for concerts, international conferences and large events, anchored by the Eko Convention Centre. Rooms run from Classic Superior and Atlantic Superior rooms through Classic, Diplomatic and Presidential Suites, with the 88 large suites of Eko Suites set in the quietest part of the grounds. Dining is a major part of the stay: the rooftop Sky Restaurant sits in the penthouse, Lagoon Breeze serves by the pool, and the property also holds Kuramo Sports Café, the Lagos Irish Pub, RED Chinese Restaurant & Lounge and the Afro-centric Atarodo. Facilities include an outdoor swimming pool, a gym with sauna, a floodlit tennis court, a spa and salon, free high-speed Wi-Fi, a business centre and 24-hour room service. Victoria Island itself is Lagos''s main business and leisure district, with corporate offices, banks, restaurants and nightlife close by, and Bar Beach is nearby.',
  'unclaimed', 'HTL-7K2Q9X'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'radisson-blu-anchorage-hotel', 'Radisson Blu Anchorage Hotel', 'Luxury', 'Lagos',
  'Victoria Island', '1a Ozumba Mbadiwe Avenue, Victoria Island, Lagos', 5, true,
  0, 0, 295000, 'https://media.radissonhotels.net/image/radisson-blu-anchorage-hotel-lagos-vi/exterior/16256-116549-f72356807_4K.jpg?impolicy=HomeHero',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Spa', 'Parking', 'Bar', 'Conference rooms'],
  'Radisson Blu Anchorage Hotel sits on the waterfront of the Lagos Lagoon on Ozumba Mbadiwe Avenue, Victoria Island, with lagoon or city views from its 170 rooms and suites. The rooms were styled by Swedish designer Christian Lundwall, and the Scandinavian design is the hotel''s signature — light, calm interiors paired with an outdoor infinity pool looking over the lagoon. Room types run from Superior rooms of 32 square metres and Premium rooms through Executive rooms to Suites of 80–90 square metres and a 100-square-metre Presidential Suite. The hotel is a business-traveller favourite: it stands close to corporate headquarters, banking districts and consulates, and its seven meeting rooms — the largest holding 200 guests — plus two boardrooms cover conferences and board meetings. Dining is at Voyage Restaurant, which serves international and Nigerian dishes with a breakfast buffet, while Surface Bar & Grill has a lagoon-view terrace and The View is the pool bar. The hotel also has a fitness centre, a wellness area with a massage room and steam room, free high-speed Wi-Fi, a concierge, luggage storage and free parking. In 2025 it won Best Luxury Business Hotel in Nigeria at the World Luxury Hotel Awards and a TripAdvisor Travellers'' Choice Award. Check-in is from 2:00 PM and check-out until 12:00 noon.',
  'unclaimed', 'HTL-4M8D2P'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-wheatbaker', 'The Wheatbaker', 'Boutique', 'Lagos',
  'Ikoyi', '4 Onitolo Road, Ikoyi, Lagos', 5, true,
  0, 0, 250000, 'https://thewheatbakerlagos.com/oatchace/2025/06/Executive-Suite-Living-Room-RV.webp',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Spa', 'Parking', 'Bar', 'Conference rooms'],
  'The Wheatbaker is a boutique-scale luxury hotel on Onitolo Road in Ikoyi, built around art — Nigerian artwork runs through the property and the hotel runs an art and culture programme. Interiors are contemporary and minimalist, in black and white, with large beds, flat-screen TVs, minibars and robes in the rooms. The hotel is small by Lagos standards, with around 63–65 rooms, and the setting is a quiet, residential part of Ikoyi — a calmer base than Victoria Island, but minutes from its business district and from Lekki. Dining is a draw: Saraya Deli serves daily buffet lunches and international dishes, and The Grill Room cooks individual dishes from pasta and steak to burgers. The Wheatbaker Spa has four treatment rooms, including couples'' rooms, with massages, facials, aromatherapy and body scrubs. Other facilities include an outdoor swimming pool, a gym, two bars and lounges plus a coffee shop and snack bar, free Wi-Fi in public spaces, free self-parking, 24-hour room service, a 24-hour business centre and conference facilities for up to 250 participants. The hotel has been operating for over a decade. The airport is about 17.8 miles away, roughly a 38-minute drive.',
  'unclaimed', 'HTL-9X3K7M'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'movenpick-hotel-ikoyi-lagos', 'Mövenpick Hotel Ikoyi Lagos', 'Luxury', 'Lagos',
  'Ikoyi', '47 Alfred Rewane Road, Ikoyi, Lagos', 4, true,
  0, 0, 195000, 'https://m.ahstatic.com/is/image/accorhotels/6494-16:8by10?fmt=jpg&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1&wid=335&hei=418&qlt=80',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Spa', 'Parking', 'Bar', 'Conference rooms'],
  'Mövenpick Hotel Ikoyi Lagos stands on Alfred Rewane Road in Ikoyi, in a leafy garden the hotel presents as an urban oasis between Ikoyi''s business district and Victoria Island. The property was formerly branded Southern Sun Ikoyi and is now part of Accor''s Mövenpick brand — the address, phone and building are unchanged. Rooms include Standard rooms of 22 square metres, Deluxe rooms of 26 square metres and Deluxe Suites. Facilities include an outdoor swimming pool, a fitness centre, a spa and sauna, an all-day restaurant serving Nigerian and international dishes à la carte or buffet, the Pool Terrace Café, a bar and free Wi-Fi. The hotel is known for its conference and events spaces, from small boardrooms to larger gatherings and gala dinners, and it runs the Mövenpick signature Chocolate Hour every afternoon — a daily complimentary chocolate ritual. Other practical points: a shuttle on call, free parking, wheelchair access, a 100% non-smoking property and 24-hour room service. Ikoyi Golf Club is within about a five-minute drive, Omenka Gallery is nearby, the British Council Lagos is about a seven-minute walk, and Victoria Island is about 2.9 km away. The airport is roughly 17 miles away, about a 35-minute drive.',
  'unclaimed', 'HTL-2P5Q8R'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'sheraton-lagos-hotel', 'Sheraton Lagos Hotel', 'Luxury', 'Lagos',
  'Ikeja GRA', '30 Mobolaji Bank Anthony Way, Ikeja, Lagos', 4, false,
  0, 0, 407666, 'https://marriott.scene7.com/is/image/marriotts7prod/lossi-swimming-pool-7524:Wide-Hor?wid=1318&fit=constrain',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Sheraton Lagos Hotel has stood on Mobolaji Bank Anthony Way in Ikeja GRA since 1985, one of the first international-brand hotels in Lagos and still a well-known landmark on the mainland. The hotel sits about 8.3 km from Murtala Muhammed International Airport, which makes it a practical base for early or late flights, government and corporate business, and guests who want mainland access rather than the Island. Rooms include Standard King and Twin rooms, Premium King and Twin rooms with club-lounge access on the high floors, and suites including Junior, Business, Diplomatic and Presidential. Dining covers several venues: Pumpkin Leaf, the all-day restaurant serving West African and international buffet; La Giara, the Italian restaurant; a poolside restaurant and bar; a lobby bar and lounge; and Goodies Pub, an English-style pub. Leisure facilities are unusually broad for Ikeja: an outdoor swimming pool, a fitness centre and gym, outdoor tennis courts and a mini golf range. The hotel also has six meeting and event venues, a renovated Club Lounge, a business centre, 24-hour room service, same-day dry cleaning and on-site laundry, a concierge, a gift shop and convenience store, electric-car charging and a hair salon. Check-in is from 3:00 PM and check-out until 12:00 noon. There is no hotel shuttle.',
  'unclaimed', 'HTL-6K9W3D'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'four-points-by-sheraton-lagos', 'Four Points by Sheraton Lagos', 'Luxury', 'Lagos',
  'Oniru, Victoria Island', 'Plot 9/10 Block 2, Oniru Chieftaincy Estate, Victoria Island, Lagos', 4, true,
  0, 0, 248640, 'https://cache.marriott.com/content/dam/marriott-renditions/LOSFP/losfp-brazzerie-restaurant-8283-hor-clsc.jpg?output-quality=70&interpolation=progressive-bilinear&downsize=750px:*',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Four Points by Sheraton Lagos sits on the Oniru Chieftaincy Estate in Victoria Island, at the edge of the Island toward Lekki — close enough for Victoria Island and Ikoyi business, and placed for Lekki''s beaches, shopping and events. The hotel has 235 rooms and suites, with categories including Superior, Deluxe, Executive, Extended Stay Suite and Classic Suite. The main restaurant is the Brazzerie, with 102 seats, serving African, Asian, French, Mediterranean and seafood dishes as a buffet, including breakfast and brunch. The Palm Terrace is the rooftop bar, with live music at weekends and Nigerian dishes alongside barbecue items. Facilities include an indoor swimming pool, a fitness centre, complimentary on-site parking, complimentary Wi-Fi for Marriott Bonvoy members, a business centre, meeting and event space, a restaurant and bar, 24-hour room service, same-day dry cleaning and on-site laundry, a hair salon and a convenience store. Mobile key is available. Check-in is from 3:00 PM and check-out until 12:00 noon. There is no hotel shuttle, and airport transfers are available through third parties at a charge. Landmark Beach is about six minutes'' drive away, the Palms Shopping Mall is nearby, and Ikoyi is about 4 km away. The airport is about 34 km away.',
  'unclaimed', 'HTL-8D4M6K'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ibis-lagos-ikeja', 'Ibis Lagos Ikeja', 'Budget', 'Lagos',
  'Ikeja', '75 Toyin Street, Ikeja, Lagos', 3, true,
  0, 0, 130000, 'https://m.ahstatic.com/is/image/accorhotels/aja_p_3003-28:4by3?$1024_768$',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Ibis Lagos Ikeja is a 165-room Accor ibis hotel on Toyin Street in central Ikeja, five floors built for business and transit travellers who want a predictable international-brand stay near the airport. The airport is about 3 km away, roughly ten minutes'' drive, and the hotel runs a free airport shuttle on request, which is its main selling point for early departures and late arrivals. Rooms are standard double-bed rooms and a larger Premium Room of 18 square metres with extra items such as a bathrobe and slippers; all rooms have air conditioning, Wi-Fi, a safe and tea and coffee facilities. Dining centres on Ibis Kitchen, an international buffet restaurant open for breakfast, lunch and dinner, with a Sunday brunch buffet; drinks are served at the lobby bar and the pool bar. Facilities include an outdoor swimming pool with a pool bar, the Ibis Gym, five meeting rooms, a self-service business centre, room service and breakfast from 4 am. The hotel is wheelchair accessible, including five rooms for people with reduced mobility, and is a 100% non-smoking property. Check-in is from 2:00 PM and check-out until 12:00 noon. Allen Avenue and Computer Village are within walking distance, the Kalakuta Museum is about a fifteen-minute walk, and Ikeja City Mall is about 7 km away.',
  'unclaimed', 'HTL-3Q7X2N'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'rockview-hotel-apapa', 'Rockview Hotel Apapa', 'Luxury', 'Lagos',
  'Apapa GRA', '17b Park Lane, Apapa GRA, Lagos', 4, false,
  0, 0, 65023, 'https://apapa.rockviewhotels.ng/wp-content/uploads/2025/07/44.jpg',
  ARRAY['Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Rockview Hotel Apapa is a 100-room, six-storey hotel on Park Lane in Apapa GRA, opened in 2010 as the Rockview group''s Apapa branch. It serves mainly port, shipping, oil-and-gas and corporate guests working in Apapa, plus weddings and social events in the area. Room categories include Classic Room, Deluxe Room, Kings Room, Royal Suites and Ambassadorial Suites, fitted with air conditioning, satellite TV, Wi-Fi, a work desk, water heater, direct-dial phone, kettle, sofa and en-suite bathroom. Food is a notable feature: an African restaurant and a continental restaurant, with Nigerian and Chinese dishes, complimentary breakfast, and a bar with cocktails and finger food. Events are a major part of the hotel — five event spaces from about 20 to 1,000 guests, including Neni Hall, Apapa Hall, Executive Hall, Umueze Hall and Classic Hall. Other facilities include an ultramodern fitness centre and gym, free Wi-Fi, parking, laundry, car hire, airport pickup and 24-hour room service, plus an elevator and in-house shops. Check-in is from 1:00 PM and check-out until 12:00 noon. Apapa is a working port district — guests stay here to be close to the port and port-side companies, not for beach or Island nightlife — and access into Apapa from the airport and other parts of Lagos can be slow because of traffic and road conditions.',
  'unclaimed', 'HTL-5W9K4P'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-phantom-continental-hotel-chevron', 'De Phantom Continental Hotel Chevron', 'Luxury', 'Lagos',
  'Chevron Drive, Lekki', 'Plot 20, Alternative Route, Off Chevron Drive, Lekki, Lagos', 3, false,
  0, 0, 64000, '/hotel-photo-coming-soon.svg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Spa', 'Parking', 'Bar', 'Conference rooms'],
  'De Phantom Continental Hotel Chevron is a modern multi-storey hotel on Chevron Drive in Lekki, positioned as an upscale stay for business and leisure travellers. The hotel has 92 rooms, from compact doubles to four-guest suites, with the top tiers adding living space and balconies. Room types run from the Phantom Mini through Phantom High and Phantom Affluent to the Rolls Royce Mini Suite, Phantom Cullinan, Premium Suite, Continental and Luxury suites. Rooms have king beds, marble bathrooms, air conditioning, a work area, a wardrobe and free Wi-Fi; suites add living areas and balconies. Dining is on site through a restaurant serving local and international food, a bar and lounge and a coffee shop, with free continental breakfast. Leisure facilities include a swimming pool, a fitness centre and gym, and a spa and wellness area. Two in-house event halls — Tonia Hall and Stephanie Hall — make the hotel a venue for weddings, conferences and corporate gatherings, with day-hire rates published by the hotel. Practical points for guests: free parking including valet, 24-hour reception and room service, currency exchange and car rental. Lekki Conservation Centre is about 5 km away, and Elegushi Beach, Lekki Arts and Crafts Market and Dream World Africa are nearby; the airport is about 40 km away. Chevron Drive is a business and residential hub, so the hotel suits corporate stays as well as leisure.',
  'unclaimed', 'HTL-9M2D7Q'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-phantom-continental-hotel-ikate', 'De Phantom Continental Hotel Ikate', 'Luxury', 'Lagos',
  'Ikate, Lekki Phase 1', 'Plot 5, Block 139A, Nike Art Gallery Road, Ikate, Lekki Phase 1, Lagos', 3, false,
  0, 0, 75000, '/hotel-photo-coming-soon.svg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar'],
  'De Phantom Continental Hotel Ikate sits immediately beside the Nike Art Gallery on Nike Art Gallery Road, in the cultural and entertainment heart of Lekki Phase 1. The hotel presents itself as a quiet, secure retreat aimed at business, leisure and special-occasion stays, with personalised service. Rooms follow the same Phantom naming as the Chevron branch, from the entry Mini up to Rolls Royce-branded suites and a penthouse, with the top rooms sleeping four. Room types include the Phantom Mini, Phantom Affluent, Phantom Royal, Phantom Mini Rolls Royce, Phantom Cullinan, Phantom Rolls Royce Penthouse and Phantom Rolls Royce Premium Suite. Most rooms are listed for two guests. On-site dining and drinking run through a restaurant and a bar and lounge, with free breakfast and round-the-clock room service. Leisure and practical facilities include a pool, a gym, a garden, free parking and laundry, with wheelchair access and a pet-friendly policy. Its location puts guests within walking distance of Lekki Phase 1''s restaurant and nightlife strip and the Ikate bus stops, with the airport about 46 minutes away by car. There are no event halls at this branch — the Tonia and Stephanie halls belong to the Chevron branch.',
  'unclaimed', 'HTL-4X6K9W'
)
on conflict (slug) do nothing;

-- ------------------------------------------------------- demo hotels
-- The 16 invented demo hotels retire with this migration. Their
-- rooms cascade (rooms.property_id on delete cascade). The 8
-- demo event halls in data/halls.ts are untouched — they are
-- separate listings, not properties.
delete from public.properties where slug in (
  'lagos-continental-suites',
  'lekki-crest-hotel',
  'victoria-bay-residences',
  'ikeja-grand-hotel',
  'ikoyi-palms-hotel',
  'ajah-lagoon-resort',
  'surulere-city-hotel',
  'yaba-heritage-inn',
  'ikorodu-riverside-hotel',
  'festac-gardens-hotel',
  'magodo-breeze-hotel',
  'lekki-shoreline-apartments',
  'ikoyi-terrace-apartments',
  'ikeja-green-court-apartments',
  'ajah-palm-apartments',
  'surulere-family-apartments'
);

-- ------------------------------------------------------- backfill IDs
-- Any property row without a hotel ID gets a fresh unique one
-- (HTL- + 6 characters from the unambiguous alphabet).
do $$
declare
  r record;
  candidate text;
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  i integer;
begin
  for r in select id from public.properties where hotel_id is null loop
    loop
      candidate := 'HTL-';
      for i in 1..6 loop
        candidate := candidate || substr(alphabet, floor(random() * length(alphabet) + 1)::int, 1);
      end loop;
      exit when not exists (select 1 from public.properties where hotel_id = candidate);
    end loop;
    update public.properties set hotel_id = candidate where id = r.id;
  end loop;
end $$;
