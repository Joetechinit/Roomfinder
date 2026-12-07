-- RoomFinder migration 008 — batch 4 directory listings.
-- Run AFTER migrations 001, 002, 003, 004, 005, 006 and 007, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 20 batch-4 properties (7 Dec 2026, fourth batch under the
--   daily rule: 10 hotels + 10 apartments, ids 1059-1078 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- Why 20, not 25: five apartment candidates (Signature Apartments Lagos,
--   Maison Apartments Lekki, Maison Be Residences, Lawview Residential
--   Services Apartment, God's Touch Apartments Signature) were held back —
--   no verified naira nightly rate. See docs/lagos-batch-4-research.md.
--   They are recorded in the registry as held-back, not rejected, and may
--   join a later batch once a naira rate is verified. On the positive side,
--   the two batch-3 held-back apartments (Novara Apartments, House 4
--   Apartments) are cleared in this batch — an independent second source
--   (Weemzy marketplace, live and bookable) was found for both.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- Star ratings marked false are unconfirmed or disputed and the site
-- never displays them. Properties without a verified official photo
-- use a unique generated stand-in image hosted in-repo at
-- /images/hotels/<slug>.jpg (BON Hotel Conservation Lekki, Ziroc
-- Residence, Havenn Nest Shortlet Apartments, Achikare Short Let
-- Apartment) or a downloaded official photo hosted in-repo
-- (/images/hotels/white-orchid-hotel.jpg — the hotel's own site 406s
-- plain fetches); replace with real photos at claim time.
--
-- IMAGES NOTE (7 Dec 2026): Next.js caps images.remotePatterns at 50
-- entries and the list had reached 51, which failed the Vercel build.
-- The 12 batch-4 official photos that needed NEW allowlist hosts are
-- instead downloaded once from the properties' own sites and hosted
-- in-repo at /images/hotels/<slug>.jpg (BWC, Bon Voyage, Sojourner,
-- Victoria Crown Plaza, Legend, Orchid, Eden Heights, Kevron,
-- Lifestyle18, Platinum Eko Homes, Aishar, Tiara's). The allowlist is
-- back to 39 entries. FUTURE BATCHES: do not add new remotePatterns
-- hosts — download the official photo and host it in-repo instead,
-- or the build will fail again at 50.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bon-hotel-conservation-lekki', 'BON Hotel Conservation Lekki', 'Boutique', 'Lagos',
  'Lekki', '16/17 Sule Olusesi Road, GRA, beside Lekki Conservation Centre, Lekki, Lagos', 3, true,
  0, 0, 90000, '/images/hotels/bon-hotel-conservation-lekki.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Room service', 'Laundry service'],
  'A 44-room boutique hotel set right beside the Lekki Conservation Centre, so a morning on the canopy walkway is literally steps from the front door. Rooms run from Classic to Executive Suite, and the hotel suits both short leisure stays built around the reserve and longer business stays on the peninsula, with good road links to Lekki''s business districts and the Chevron and Ikate side of Lekki.',
  'unclaimed', 'HTL-1MAFBN'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'legend-hotel-lagos-airport', 'Legend Hotel Lagos Airport, Curio Collection by Hilton', 'Luxury', 'Lagos',
  'Ikeja', 'Quits Aviation Services Free Zone, Airport Road, Ikeja, Lagos', 5, false,
  0, 0, 350000, '/images/hotels/legend-hotel-lagos-airport.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Room service', 'Conference rooms', 'Concierge', 'Parking'],
  'Hilton''s first Curio Collection hotel in Africa and the first internationally branded hotel at the airport, opened in 2018 inside the Quits Aviation Free Zone, steps from the international terminal. Its 164 rooms and suites are dressed in Art Deco style with a fusion of African and modern design, and the hotel even has in-house immigration facilities for private jet passengers. The indoor pool, De Bull steakhouse and the Legend lounges make it a comfortable base for a night between flights or a longer Lagos stay.',
  'unclaimed', 'HTL-1PNQ9A'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ziroc-residence-lekki', 'Ziroc Residence', 'Boutique', 'Lagos',
  'Lekki Phase 1', '34 Jay Jay Oladimeji Street, off Freedom Way, Lekki Phase 1, Lagos', 3, true,
  0, 0, 55000, '/images/hotels/ziroc-residence-lekki.jpg',
  ARRAY['Swimming pool', 'Restaurant', 'Spa', 'Free Wi-Fi', 'Parking', 'Room service'],
  'A quiet 50-room boutique hotel on a residential street off Freedom Way in Lekki Phase 1, about 0.2 miles from the Nike Art Gallery. Rooms are clean and modern, with Wi-Fi, TVs, safes, minifridges and kettles, and the suites add separate living rooms, some with balconies. The Ziroc Grill serves a buffet breakfast in the morning and à la carte lunch and dinner, and guests praise the calm location and personal service.',
  'unclaimed', 'HTL-329LAZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'protea-hotel-lagos-kuramo-waters', 'Protea Hotel by Marriott Lagos Kuramo Waters', 'Luxury', 'Lagos',
  'Victoria Island', 'Kuramo Waters Close, off Akin Ogunlewe Street, Victoria Island, Lagos', 4, false,
  0, 0, 200000, 'https://marriott.scene7.com/is/image/marriotts7prod/pr-lospk-outdoor-pool-32225:Wide-Hor?wid=1318&fit=constrain',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms', 'Business centre', 'Laundry service'],
  'A 57-room luxury hotel in a three-storey building along Kuramo Beach, a short walk from the sand itself. It pairs modern amenities with a coastal atmosphere: the outdoor pool and the Whale Restaurant, a piano bar with live music, and conference space for up to 120 delegates with video conferencing. Victoria Island''s nightlife, bars, markets and malls are close by, and Oniru Beach is around 500 metres away.',
  'unclaimed', 'HTL-51RSD1'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'orchid-hotels-lekki', 'Orchid Hotels', 'Luxury', 'Lagos',
  'Lekki', 'Plot 3, Orchid Road, Lekki, Lagos', 3, false,
  0, 0, 70000, '/images/hotels/orchid-hotels-lekki.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Room service', 'Conference rooms', 'Tennis court'],
  'A large full-service hotel on the Lekki peninsula with around 250 rooms in six categories, from Royal Standard rooms to a Presidential Suite. It sits on Orchid Road just after the second Lekki toll gate, two minutes from the Chevron offices and a short walk from Dreamworld Africana theme park. Two restaurants, an executive bar, a VIP lounge, a tennis court and event halls for conferences and weddings make it as much a local venue as a place to stay.',
  'unclaimed', 'HTL-7SOHKF'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'bwc-hotel-victoria-island', 'BWC Hotel', 'Luxury', 'Lagos',
  'Victoria Island', '1228B Ahmadu Bello Way, Victoria Island, Lagos', 4, false,
  0, 0, 115000, '/images/hotels/bwc-hotel-victoria-island.jpg',
  ARRAY['Swimming pool', 'Gym', 'Spa', 'Restaurant', 'Free Wi-Fi', 'Parking', 'Concierge'],
  'A luxury hotel on Ahmadu Bello Way in the heart of Victoria Island, aimed at business executives, leisure travellers and families. Rooms and suites have city-skyline or ocean views, and the hotel has a spa salon and gym on site. It sits in the middle of the VI business district among multinationals and banks, close to Bar Beach and the Kuramo waterfront.',
  'unclaimed', 'HTL-AINJ07'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'hotel-bon-voyage', 'Hotel Bon Voyage', 'Boutique', 'Lagos',
  'Victoria Island', '57A A.J. Marinho Drive, off Ajose Adeogun Street, Victoria Island, Lagos', 4, true,
  0, 0, 105000, '/images/hotels/hotel-bon-voyage.jpg',
  ARRAY['Swimming pool', 'Spa', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Concierge', 'Conference rooms'],
  'A self-described luxury and affordable boutique hotel of 85 rooms on the shores of Kuramo Lagoon, overlooking Kuramo Beach. Room types include Deluxe Seaview, Super Deluxe and Junior Suite, some with sea views, dressed in bright African décor. The outdoor pool, spa, restaurant and two bars make it a calm base on the lagoon side of Victoria Island, about 6 km from the National Museum.',
  'unclaimed', 'HTL-AN7T51'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-sojourner-by-genesis', 'The Sojourner by Genesis', 'Boutique', 'Lagos',
  'Ikeja GRA', '16A Oba Akinjobi Way, Ikeja GRA, Lagos', 4, true,
  0, 0, 200000, '/images/hotels/the-sojourner-by-genesis.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Spa', 'Free Wi-Fi', 'Parking', 'Room service', 'Concierge', 'Laundry service', 'Conference rooms'],
  'A 94-room boutique hotel in leafy Ikeja GRA, run by the Genesis group, with more than 20 years in hospitality behind it. It is a business-and-leisure base with conference rooms, projectors and event space, an outdoor pool and a gym, and spa, massage and yoga sessions. Computer Village and Ikeja Golf Club are about a 15-minute walk away, and Murtala Muhammed Airport is a short drive.',
  'unclaimed', 'HTL-BE88CO'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'victoria-crown-plaza-hotel', 'Victoria Crown Plaza Hotel', 'Boutique', 'Lagos',
  'Victoria Island', '292B Ajose Adeogun Street, Victoria Island, Lagos', 4, true,
  0, 0, 150000, '/images/hotels/victoria-crown-plaza-hotel.jpg',
  ARRAY['Swimming pool', 'Gym', 'Spa', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Conference rooms'],
  'A 49-room boutique hotel in the Ajose Adeogun banking district, opened in 2006 and renovated in 2022, with classic-luxury styling and modern amenities. It is minutes from Landmark Centre, Eko Atlantic and Elegushi Beach, near Palms Mall and the Lagos Motor Boat Club. The Alo Alo restaurant runs a Sunday Brunch, and the conference and banqueting space seats up to 400.',
  'unclaimed', 'HTL-CQO0CA'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'white-orchid-hotel', 'White Orchid Hotel', 'Boutique', 'Lagos',
  'Victoria Island', '1637 Adetokunbo Ademola Street, Victoria Island, Lagos', 5, true,
  0, 0, 170000, '/images/hotels/white-orchid-hotel.jpg',
  ARRAY['Restaurant', 'Bar', 'Free Wi-Fi', 'Room service', 'Conference rooms'],
  'A secluded 20-room boutique hotel inside EbonyLife Place resort, opposite Eko Hotel on Adetokunbo Ademola Street. Each room has a unique African name and is furnished with original contemporary African art and furniture, plus vinyl record players. Rooms include Superior, Accessible Deluxe with a wheelchair-accessible bathroom, Deluxe with private balconies in some, and the Negasa and Maanlig Suites. Jinja Asian restaurant, Turaka Rooftop restaurant and EbonyLife Cinema are steps away inside the resort.',
  'unclaimed', 'HTL-CXJAQ4'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'novara-apartments', 'Novara Apartments', 'Apartment', 'Lagos',
  'Ilasan, Lekki', '14/15 Ilasan New Road, Elegushi, Lekki, Lagos', 0, false,
  0, 0, 93600, 'https://heristays.com/wp-content/uploads/2024/05/57-600x338.png',
  ARRAY['Free Wi-Fi', 'Parking', 'Kitchenette', 'Laundry service'],
  'Furnished two-bedroom serviced apartments in a quiet gated estate just off the Lekki–Epe Expressway at Ilasan New Road, minutes from Elegushi Beach. Each unit has a sitting room, two ensuite bedrooms with 6ft king-size beds, a fully furnished kitchen, smart TV and air conditioning, with 24-hour power, super-fast internet and housekeeping. It suits couples, families or small groups who want a self-contained base at the Elegushi end of Lekki.',
  'unclaimed', 'HTL-D2AII0'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'house-4-apartments', 'House 4 Apartments', 'Apartment', 'Lagos',
  'Osapa, Lekki', '4 Chief Yemi Idowu Way, Osapa, Lekki, Lagos', 0, false,
  0, 0, 68400, 'https://heristays.com/wp-content/uploads/2024/05/1-2-600x338.png',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Parking', 'Kitchenette', 'Laundry service'],
  'Furnished studio and one-bedroom serviced apartments in a serene gated community at Osapa, by Pinnock Beach and Alperton Estates. Studios are fully ensuite with a double bed, kitchenette and small seating area for one or two guests; one-bedrooms add a separate bedroom and a fully equipped kitchen, and the very large hybrid studios have 6×6 beds. Self-catering comes with a swimming pool, treadmill and communal laundry.',
  'unclaimed', 'HTL-DGDTNS'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'eden-heights', 'Eden Heights', 'Apartment', 'Lagos',
  'Victoria Island', '6 Elsie Femi Pearse Street, off Adeola Odeku Street, Victoria Island, Lagos', 0, false,
  0, 0, 480000, '/images/hotels/eden-heights.jpg',
  ARRAY['Swimming pool', 'Gym', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Spa', 'Conference rooms', 'Concierge', 'Tennis court'],
  'A luxury high-rise apartment tower on Elsie Femi Pearse Street, off Adeola Odeku, developed by Design Union and operated as Royal Residences by DU, with serviced apartments, guest rooms and penthouses bookable daily, weekly or monthly. The building has 27 apartments — 18 three-bedroom and nine four-bedroom penthouses, all ensuite, with fitted kitchens and floor-to-ceiling windows — and it won the Multiple Residence category for Africa at the 2020/21 International Property Awards. Guests use the infinity pool, Ehima Cave Spa, gym, tennis court and two restaurants on site.',
  'unclaimed', 'HTL-FU6ZOQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'kevron-suites-and-apartments', 'Kevron Suites and Apartments', 'Apartment', 'Lagos',
  'Adeniyi Jones, Ikeja', '7B Regina Coker Street, Adeniyi Jones, Ikeja, Lagos', 0, false,
  0, 0, 150000, '/images/hotels/kevron-suites-and-apartments.jpg',
  ARRAY['Free Wi-Fi', 'Kitchenette'],
  'A serviced-apartment brand in Adeniyi Jones, Ikeja, offering luxury one- to four-bedroom ensuite suites for families, executives, business travellers and long-stay guests. Every suite has a fully equipped kitchen, high-speed Wi-Fi, 24-hour power and keyless smart locks, and the building has a PlayStation 5 and snooker tables. It is positioned as an airport-access stay, about eight minutes from the domestic terminals.',
  'unclaimed', 'HTL-G7YKAZ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lifestyle18-lekki', 'Lifestyle18', 'Apartment', 'Lagos',
  'Ikate-Elegushi, Lekki', '50 Gbangbala Street, Ikate-Elegushi, Lekki, Lagos', 0, false,
  0, 0, 55000, '/images/hotels/lifestyle18-lekki.jpg',
  ARRAY['Swimming pool', 'Gym', 'Spa', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Parking', 'Kitchenette'],
  'A block of short-let apartments on Gbangbala Street in Ikate-Elegushi, Lekki, offering studios, one-bedroom and two-bedroom units. Each apartment is furnished with air conditioning, a flat-screen TV with streaming, a fitted kitchen and a private bathroom with a walk-in shower. Shared facilities include a swimming pool, a gym, spa and wellness rooms, and a rooftop lounge and grill. The property runs on 24-hour power with super-speed Wi-Fi, secure parking and controlled access, and airport transport can be arranged on request.',
  'unclaimed', 'HTL-JNCU6W'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'havenn-nest-shortlet-apartments', 'Havenn Nest Shortlet Apartments', 'Apartment', 'Lagos',
  'Ilasan, Lekki', '89 Yemi Adetayo Street, Ilasan, Ikate Elegushi, Lekki, Lagos', 0, false,
  0, 0, 230000, '/images/hotels/havenn-nest-shortlet-apartments.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Parking', 'Kitchenette'],
  'A newly built, self-compound four-bedroom duplex on Yemi Adetayo Street in Ilasan, Ikate Elegushi, Lekki, offered as a furnished shortlet for short and long stays. The unit has four bedrooms, five bathrooms and six toilets, with a private swimming pool, a private lounge and a lagoon and sea view. It is set up for groups and families, with a PlayStation 5, snooker and table tennis, smart TVs with streaming in every room, and a driver, maid and chef available on request.',
  'unclaimed', 'HTL-L9DHPE'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'achikare-short-let-apartment', 'Achikare Short Let Apartment', 'Apartment', 'Lagos',
  'Victoria Island', 'Orunbe Close, Crown Court Estate, VI Ace Terrace 3, Victoria Island, Lagos', 0, false,
  0, 0, 345345, '/images/hotels/achikare-short-let-apartment.jpg',
  ARRAY['Swimming pool', 'Gym', 'Free Wi-Fi', 'Parking', 'Kitchenette'],
  'A furnished short-let operation inside Crown Court Estate in Victoria Island, offering apartments for nightly stays to families, business travellers and longer-stay guests. Listings across booking platforms describe units ranging from one to four bedrooms, with furnished living space, equipped kitchens and estate views. The apartments sit in a gated estate with round-the-clock security and backup power, and guests book by the night with rates in the ₦330,000–₦360,000 range depending on unit and date.',
  'unclaimed', 'HTL-NJCREQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'platinum-eko-homes-eko-pearl-towers', 'Platinum Eko Homes — Eko Pearl Towers', 'Apartment', 'Lagos',
  'Victoria Island', 'Eko Pearl Towers, Eko Atlantic City, Victoria Island, Lagos', 0, false,
  0, 0, 350000, '/images/hotels/platinum-eko-homes-eko-pearl-towers.jpg',
  ARRAY['Swimming pool', 'Gym', 'Spa', 'Restaurant', 'Bar', 'Free Wi-Fi', 'Concierge', 'Kitchenette'],
  'Platinum Eko Homes lets short-stay apartments inside Eko Pearl Towers, a residential high-rise in Eko Atlantic City off Victoria Island. The listed units are two-, three- and four-bedroom apartments, each with its own bathrooms, a fitted kitchen and balconies facing the city or the sea. Guests use the tower''s shared gym, swimming pool, spa and concierge, and the building has its own restaurant and steakhouse. Booking and guest support run through the operator by phone, email and WhatsApp, with nightly rates starting at ₦350,000.',
  'unclaimed', 'HTL-P2L1XC'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'aishar-residence', 'Aishar Residence', 'Apartment', 'Lagos',
  'Maryland, Ikeja', '2 Olatunbosun Street, Shonibare Estate, Ikeja, Lagos', 0, false,
  0, 0, 47500, '/images/hotels/aishar-residence.jpg',
  ARRAY['Swimming pool', 'Gym', 'Spa', 'Free Wi-Fi', 'Parking', 'Kitchenette', 'Laundry service'],
  'A serviced-apartment residence inside the gated Shonibare Estate in Maryland, Ikeja, offering studio, one-bedroom and two-bedroom flats for short stays, holidays and corporate housing. Every flat has its own kitchen with fridge, gas cooker, microwave and cooking utensils, plus a flat-screen TV with DStv, air conditioning and hypoallergenic bedding. Guests get free WiFi, free on-site parking, round-the-clock power and security, biweekly housekeeping, and complimentary use of the outdoor pool, gym, sauna, steam room, whirlpool and gardens.',
  'unclaimed', 'HTL-P6PX3Q'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'tiaras-apartment', 'Tiara''s Shortlet Apartment', 'Apartment', 'Lagos',
  'Lekki Phase 1', 'Dapo Solanke Close, Lekki Phase 1, Lagos', 0, false,
  0, 0, 350000, '/images/hotels/tiaras-apartment.jpg',
  ARRAY['Free Wi-Fi', 'Parking', 'Kitchenette'],
  'A furnished four-bedroom, four-and-a-half-bathroom serviced apartment on Dapo Solanke Close in Lekki Phase 1, run by the Shortlethomes operator and listed as verified and available on its platform. It sleeps up to six guests across four bedrooms, each ensuite, and is aimed at families, small groups and business travellers staying for short or longer periods. The living room has a 65-inch TV and a pool table, bedrooms have smart TVs, and the operator lists round-the-clock power, security, fast Wi-Fi and daily cleaning.',
  'unclaimed', 'HTL-R8UKEA'
)
on conflict (slug) do nothing;
