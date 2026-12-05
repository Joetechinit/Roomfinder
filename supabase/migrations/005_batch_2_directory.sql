-- RoomFinder migration 005 — batch 2 directory listings.
-- Run AFTER migrations 002, 003 and 004, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run:
-- every statement is guarded (ON CONFLICT DO NOTHING).
--
-- What it does:
--   Inserts the 25 batch-2 properties (5 Dec 2026, first batch under
--   the daily-25 rule: 15 hotels + 10 apartments, ids 1011-1035 in
--   data/real-hotels.ts) as "unclaimed" directory listings — visible
--   to guests as not yet bookable, claimable by their owners.
--
-- Why a new file: migration 003 was already run by Joel (5 Dec 2026),
-- so batch-2 rows cannot be appended to it. Migration 004 (hotel
-- reviews) is unrelated and untouched.
--
-- Prices are indicative "from" prices — the site labels them that way.
-- Star ratings marked false are unconfirmed or disputed and the site
-- never displays them. Properties without a verified official photo
-- use the '/hotel-photo-coming-soon.svg' placeholder.

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lagos-continental-hotel', 'Lagos Continental Hotel', 'Luxury', 'Lagos',
  'Victoria Island', '52A Kofo Abayomi Street, Victoria Island, Lagos', 5, true,
  0, 0, 277000, 'https://image-tc.galaxy.tf/wijpeg-5ghyt284opnpieh6yfo80fe2q/lc-20210223-073120_standard.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Rising 23 floors above Kofo Abayomi Street, Lagos Continental is the tallest hotel in West Africa and one of the most prominent addresses on Victoria Island. Its 358 rooms and 37 suites are sized for comfort rather than show, with upper-floor rooms offering wide views across the city, the creek and the Atlantic, plus complimentary Wi-Fi, a mini bar and round-the-clock room service. Six places to eat and drink cover most moods: a buffet restaurant with live cooking, an award-winning fine-dining room, an Italian trattoria with private dining, a premium bar, a poolside rooftop lounge and a lobby café known for its afternoon tea. Business guests get a 1,400-square-metre ballroom and six smaller meeting rooms, all with modern audio-visual kit, while leisure guests can use the gym and the rooftop pool deck. Set in the island''s business district, the hotel sits close to consulates, malls and museums, and about 29 kilometres from the international airport.',
  'unclaimed', 'HTL-3534XQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'federal-palace-hotel-and-casino', 'Federal Palace Hotel & Casino', 'Luxury', 'Lagos',
  'Victoria Island', '6-8 Ahmadu Bello Way, Victoria Island, Lagos', 5, true,
  0, 0, 175000, 'https://wa-uploads.profitroom.com/federalpalace/1920x1080/17274434119351_federalpalaceexteriorbanner.jpg.sunimage.1920.550.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Spa', 'Parking', 'Bar', 'Conference rooms'],
  'Few Lagos hotels carry as much history as the Federal Palace. Opened in 1960 on Ahmadu Bello Way, the building is where Nigeria''s independence declaration was signed, and it still anchors the Victoria Island business district today. Behind the classic facade is a full five-star operation: rooms, suites and apartments with minibars and workspaces, a concierge, on-site banking and free parking. The headline act is the casino, the largest hotel gaming floor in the city, with more than a hundred slot machines and five tables for blackjack, poker and roulette. Families lean on the Pool Club, a lagoon-side leisure club with slides and children''s pools that residents use free, while the gym, tennis courts and spa cover quieter hours. Explorers restaurant serves breakfast, lunch and dinner, and the Deck at the Pool Club handles poolside meals. Eleven meeting rooms, including a ballroom for 500, make it a regular choice for conferences and weddings.',
  'unclaimed', 'HTL-4PAATW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'lagos-oriental-hotel', 'Lagos Oriental Hotel', 'Luxury', 'Lagos',
  'Victoria Island', '3 Lekki Road, Victoria Island, Lagos', 5, false,
  0, 0, 300000, 'https://www.lagosoriental.com/Image/Building1.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Set where Victoria Island meets Lekki, Lagos Oriental Hotel is a tall, Asian-styled tower looking out over the Five Cowrie Lagoon. Its 136 rooms run from Classic Kings to two-storey suites, and the pricing is unusually transparent: every rate is published in naira on the hotel''s own site, with breakfast for two, internet, mini-bar, pool and gym all included. Rooms are large by Lagos standards — Superior and Deluxe rooms measure 60 square metres — and the top suites stretch to nearly 300 square metres with dining tables for eight, jacuzzis and champagne on arrival. Food is the hotel''s calling card, with a Chinese restaurant above the lagoon, a do-it-yourself hot-pot room, a coffee shop that never closes, and a poolside bar with a live band on Friday nights. A grand ballroom, a second ballroom and glass-walled terrace halls handle weddings and conferences, while the pool and gym sit ready for downtime between meetings.',
  'unclaimed', 'HTL-63AVA5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'park-inn-by-radisson-lagos-victoria-island', 'Park Inn by Radisson Serviced Apartments, Lagos Victoria Island', 'Boutique', 'Lagos',
  'Victoria Island', '1700 Violet Yough Close, Victoria Island, Lagos', 4, false,
  0, 0, 168000, 'https://media.radissonhotels.net/image/park-inn-by-radisson-serviced-apartments-lagos-victoria-island/exterior/16256-117732-f75440412_3xl.jpg?impolicy=HomeHero',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Park Inn by Radisson on Victoria Island is the quiet achiever of the Radisson family in Lagos: a low-rise, serviced-apartment hotel that suits travellers who want space and flexibility without a big-tower feel. Its 56 rooms and four suites are dressed in calm beige and grey, and several look out over the pool, the waterfront or the business district. Studio apartments and one-bedroom suites add kitchenettes, so longer stays are easy. The RBG restaurant never closes, serving breakfast buffets in the morning and local dishes or burgers and fries at any hour, with a bar terrace for evenings. Days can be spent by the outdoor pool or in the gym, and the two conference rooms plus a boardroom handle meetings of up to 45 people. Free parking, free Wi-Fi and an airport shuttle on request keep the practical side simple, and the beach is five minutes away when work is done.',
  'unclaimed', 'HTL-8NGLQX'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'radisson-hotel-lagos-ikeja', 'Radisson Hotel, Lagos Ikeja', 'Luxury', 'Lagos',
  'Ikeja GRA', '42/44 Isaac John Street, Ikeja GRA, Lagos', 4, false,
  0, 0, 289000, 'https://media.radissonhotels.net/image/radisson-hotel-lagos-ikeja/exterior/16256-117733-f64637406_4K.jpg?impolicy=HomeHero',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Radisson Hotel Lagos Ikeja is a calm, business-first base in the Government Reservation Area, the quiet administrative quarter of Ikeja, and one of the closest international-brand hotels to the airport at roughly eight kilometres. Its 94 rooms are compact but well finished, from 21-square-metre Standards to an 85-square-metre Presidential Suite with a pool view, all with free Wi-Fi and air conditioning. Collage restaurant serves international and local dishes for breakfast, lunch and dinner, with a bar and courtyard attached, and the outdoor pool and fitness centre are there for the end of the working day. Four meeting rooms add up to 288 square metres for up to 296 guests, and the hotel has a dedicated weddings team. Free indoor parking, an airport shuttle, laundry, a gift shop and a concierge cover the practical details, and the whole property is smoke-free. Computer Village, the Kalakuta Museum and Ikeja City Mall are all within a few kilometres.',
  'unclaimed', 'HTL-97ZGR7'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'protea-hotel-ikeja-select', 'Protea Hotel by Marriott Ikeja Select', 'Luxury', 'Lagos',
  'Ikeja', 'Plot 2 Assibifi Road, Ikeja, Lagos', 4, false,
  0, 0, 180000, 'https://marriott.scene7.com/is/image/marriotts7prod/lospr-pool-0043:Wide-Hor?wid=1318&fit=constrain',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Set on a quiet road in the Ikeja central business district, Protea Hotel by Marriott Ikeja Select is a practical base for business trips, airport stopovers and short city stays. Its 116 rooms are fitted for work as much as rest, with desks, international plug points, flat-screen televisions, safes and tea and coffee facilities, while complimentary Wi-Fi runs throughout the building. Days start with a free buffet breakfast in the Ikeja Select Restaurant, which also serves local and intercontinental dishes for dinner, and wind down around the outdoor pool or in the 24-hour gym. Meeting rooms take up to 150 delegates, and the front desk can arrange an airport shuttle on request. The location does much of the work: Murtala Muhammed International Airport is about five kilometres away, Ikeja City Mall sits across the road, and the Lagos State Secretariat is a short drive. A 2021 Tripadvisor Travellers'' Choice award and steady guest praise for warm staff and clean rooms round out a dependable, brand-backed stay.',
  'unclaimed', 'HTL-A4BB36'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'maison-fahrenheit', 'Maison Fahrenheit', 'Boutique', 'Lagos',
  'Victoria Island', '80 Adetokunbo Ademola Street, Victoria Island, Lagos', 4, false,
  0, 0, 180000, 'https://www.maisonfahrenheit.com/assets/luxury-D_wED25M.png',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar'],
  'Maison Fahrenheit brings boutique character to one of Victoria Island''s best-known streets. The hotel pairs bold, modern design with the service habits of a traditional five-star stay, aimed at travellers who want somewhere stylish rather than standard. Rooms are dressed for comfort and work, with free Wi-Fi, a desk, a safe, a mini fridge and a breakfast buffet included, and the Executive category steps up to a marble bathroom and a proper ergonomic chair. Downstairs, the restaurant serves Afro-continental cooking, while the rooftop and pool give the stay its social side, with views across the city and towards the ocean. Valet parking and round-the-clock room service keep things easy, and the address puts restaurants, nightlife, offices and shopping within a few minutes. It suits couples, business travellers and anyone who picks a hotel for its atmosphere as much as its bed. Apartment-style suites add a separate living area, a kitchenette and a sofa bed alongside the king-size bed.',
  'unclaimed', 'HTL-AW7RED'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'welcome-centre-hotels', 'Welcome Centre Hotels', 'Luxury', 'Lagos',
  'Ikeja', '70 International Airport Road, Ikeja, Lagos', 4, false,
  0, 0, 35950, 'https://web.archive.org/web/20260810074942im_/https://welcomecentrehotels.com/wp-content/uploads/2024/03/WCH-Building-e1716502118696.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Conference rooms'],
  'Welcome Centre Hotels has stood on International Airport Road since October 2008, pitching itself as affordable luxury a few minutes from the airport. Its 80 rooms are deliberately oversized, with king-sized beds, free Wi-Fi, cable TV and in-room safes, and the rate card starts at ₦35,950 for a Standard Room, rising through Superior and Deluxe rooms to Business and Penthouse Suites. What sets it apart is scale: the conference and events halls seat more than 3,000 people, making it a wedding and corporate venue as much as a hotel, and the leisure side is just as generous, with a 10-foot-deep pool, gym, squash and tennis courts, volleyball, badminton and games for younger guests. Security is tight, with CCTV, armed guards and a fenced perimeter, and the restaurant covers local and continental dishes. For airport travellers, event organisers and families who want space without a five-star bill, it is one of Ikeja''s most practical picks.',
  'unclaimed', 'HTL-BXX6FT'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'de-rembrandt-hotels-and-suites', 'De Rembrandt Hotels & Suites', 'Luxury', 'Lagos',
  'Ikeja GRA', '172 Obafemi Awolowo Way, Ikeja, Lagos', 4, false,
  0, 0, 90000, 'https://derembrandthotels.com/wp-content/uploads/2019/02/Hotel-Image-10.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'De Rembrandt Hotels & Suites — the hotel formerly known as De Renaissance — sits on Obafemi Awolowo Way in Ikeja GRA, two blocks from Ikeja City Mall and a short walk from the Lagos State Secretariat. Its six floors hold 61 rooms, from Standard Rooms at ₦90,000 a night up to Family Rooms and a Presidential Suite, all air-conditioned with safes, flat-screen televisions, fridges and free Wi-Fi. Breakfast is included, as is access to the swimming pool and fitness centre, and the restaurant covers local and international dishes around the clock. Conference and event spaces take up to 300 guests, which makes the hotel as much a meeting venue as a place to sleep. The location is the real draw: Computer Village is about twenty minutes away, the airports thirty to thirty-five, and the mall next door handles shopping and eating. For business travellers who want a full-service hotel in the government district without Ikoyi prices, it is a solid, central choice.',
  'unclaimed', 'HTL-CQEH9G'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'festival-hotel-festac-lagos', 'Festival Hotel Conference Centre & Spa', 'Luxury', 'Lagos',
  'Festac Town', 'Diamond Estate, Janet Fajemigbesin Street, off Festac Link Bridge, Festac Town, Amuwo Odofin, Lagos', 4, false,
  0, 0, 70000, 'https://festivalhotellagos.com/assets/festival-hotel-exterior.webp',
  ARRAY['Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Festival Hotel Conference Centre & Spa anchors FESTAC Town with 200 rooms and one of the mainland''s most capable event operations. The hotel''s history runs back to the FESTAC ''77 festival and the old Durbar Hotel, through a Golden Tulip era, to its current life under Premium Swiss Hospitality — and the present-day offer is firmly business-first: Classic Rooms from ₦70,000 a night, Deluxe and Executive Twin options, and a 60-square-metre Executive Suite with its own lounge. Festac Restaurant and two bars cover the day from breakfast to nightcap, a Bodyline-run gym keeps routines intact, and high-speed Wi-Fi and round-the-clock secure parking come with every stay. The conference centre is the headline for many guests, with halls that flex from boardroom to several-hundred-seat banquet, in-house catering and a dedicated coordinator. Fifteen kilometres from the airport and minutes from Festival Mall, it suits conferences, weddings and travellers who want a full-service base on the mainland.',
  'unclaimed', 'HTL-CWXNCK'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-blowfish-hotel', 'The Blowfish Hotel', 'Boutique', 'Lagos',
  'Victoria Island', '17 Oju Olobun Close, Victoria Island, Lagos', 4, false,
  0, 0, 139150, 'https://theblowfishhotel.com/wp-content/uploads/2023/06/lagos-hotel.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Set on a quiet close off Adeola Odeku in Victoria Island, The Blowfish Hotel is a modern boutique stay that packs a surprising amount into one low-rise building. Its fifty rooms and suites run from the entry Level rooms to the Supreme Suite, all furnished in a clean, contemporary style with orthopaedic beds, air conditioning, a safe, a mini-bar and free Wi-Fi. What sets the hotel apart is the food: seven restaurants and bars share the site, from Italian cooking at La Veranda beside the pool to Asian dishes at Woks, Japanese at Izanagi and Lebanese grilling at Mahawis. Outside, an outdoor pool with a poolside bar, a fitness centre and a children''s playground give the place a resort feel in the middle of the business district. A 35-delegate conference room, a lounge and round-the-clock reception make it workable for meetings and events as well as for short business trips, family visits and weekend breaks. Laundry and an airport shuttle are available, and Victoria Island offices and shops are close by.',
  'unclaimed', 'HTL-HGZPN5'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'leawood-hotel', 'Leawood Hotel', 'Boutique', 'Lagos',
  'Ajah', 'Km 23, Lekki-Epe Expressway, Ajah, Lekki, Lagos', 3, true,
  0, 0, 27000, '/images/hotels/leawood-hotel.jpg',
  ARRAY['Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar'],
  'Leawood Hotel sits on the Lekki-Epe Expressway at Km 23 in Ajah, a practical base for anyone doing business or visiting along the Lekki corridor. The three-star boutique hotel lists forty rooms, each with its own balcony, air conditioning, a private bathroom and free Wi-Fi, and its featured Junior Rooms add a city view and space for three guests. Mornings start with a complimentary continental breakfast, and parking — self-park or valet — is free, which matters on this stretch of the expressway. The hotel also offers a restaurant and bar, room service, a gym, laundry and dry-cleaning, a 24-hour front desk and car hire, covering the basics for short business stays and weekend visits alike. Its location is the main draw: Lagos Business School and the Novare Lekki mall are about five minutes away by car, and the Lekki Conservation Centre is roughly ten minutes away. The hotel opened as a boutique property aiming for attentive, personal service at modest rates, and it still trades on that combination of a quiet setting, straightforward comfort and easy expressway access.',
  'unclaimed', 'HTL-JB882Q'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'ibis-lagos-airport', 'ibis Lagos Airport', 'Budget', 'Lagos',
  'Ajao Estate', '35/37 Murtala Muhammed International Airport Road, Ajao Estate, Lagos', 3, true,
  0, 0, 110000, 'https://www.ahstatic.com/photos/6708_ho_00_p_1024x768.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Conference rooms'],
  'ibis Lagos Airport is the practical choice for travellers who want to be close to Murtala Muhammed International Airport without paying island prices. The hotel stands on Airport Road in Ajao Estate, about five minutes by car from the terminals, and its 188 rooms are set up in the plain, functional ibis style: air conditioning, a desk, a private bathroom and free Wi-Fi throughout the building. Guests can start the day with a hot buffet breakfast, eat at the OOPEN Pasta & Grill restaurant, which serves international and traditional dishes with vegetarian and gluten-free options, or wind down at the ibis Bar. Families get baby cots, high chairs and a playground; business travellers get three meeting rooms, laundry and room service. An outdoor pool and a fitness centre round out the stay, and secure private parking is available for those driving in. The hotel suits short overnight stops, flight crews, airport meetings and anyone who wants a predictable, budget-priced base on the mainland side of the airport.',
  'unclaimed', 'HTL-JU88GC'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'elomaz-hotel-maryland', 'Elomaz Hotel', 'Budget', 'Lagos',
  'Maryland', '3/5 Immanuel Street, off Mobolaji Bank-Anthony Way, Maryland, Ikeja, Lagos', 3, false,
  0, 0, 47000, 'https://www.elomazhotels.com/wp-content/uploads/2026/11/maryland-1.png',
  ARRAY['Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Elomaz Hotel sits on Immanuel Street in Maryland, Ikeja, a mainland location that trades on easy road access rather than island glamour. From here, Mobolaji Bank-Anthony Way and Ikorodu Road are close by, the local and international airports are about fifteen minutes away, and the hotel suits business trips, training courses and family visits on the mainland. Rooms run from Classic rooms to Business and Deluxe Suites, all with air conditioning, multi-channel DSTV, a mini-bar, an electronic safe and a bathtub, and the larger suites add a separate living area. Downstairs, the restaurant and bar serve local and continental dishes, a rooftop bar gives the hotel an evening draw, and the gym, laundry service, car hire and round-the-clock power cover the practical side of a stay. The conference room and banquet hall are busy with professional courses and events, and the large car park is repeatedly mentioned by guests as a real advantage. It is an affordable, locally run hotel that suits travellers who want comfort and function on the mainland without paying Victoria Island or Ikoyi rates.',
  'unclaimed', 'HTL-LL43VR'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-george-hotel-ikoyi', 'The George', 'Luxury', 'Lagos',
  'Ikoyi', '30 Lugard Avenue, Ikoyi, Lagos', 5, true,
  0, 0, 495000, 'https://www.thegeorgelagos.com/assets/george-hotel/images/accommodation.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'The George is Ikoyi''s quiet answer to the big Lagos hotels: a five-star boutique property set on more than three acres of leafy ground at 30 Lugard Avenue, managed by the Mantis Group. Its sixty-one rooms and suites are spread over five floors, from 25-square-metre Classic Rooms built for business travellers to Studio Rooms with pool and garden views, Executive Rooms with two televisions and a sitting area, Classic Suites with two bathrooms, and one- and two-bedroom penthouses with balconies and kitchenettes. The hotel is themed around the Renaissance, with Renaissance works displayed through the building. Dining centres on the Da Vinci Bar & Restaurant, which serves intercontinental dishes with a wine list chosen by a Master Sommelier and private dining for guests who value discretion. A courtyard swimming pool, a fully equipped gym and four meeting rooms complete the offer. It is a hotel built for diplomats, executives and travellers who want privacy, calm and attentive service rather than scale.',
  'unclaimed', 'HTL-LP7ULT'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'amber-residence-ikoyi', 'Amber Residence Ikoyi', 'Apartment', 'Lagos',
  'Ikoyi', '31 Oyinkan Abayomi Drive, Ikoyi, Lagos', 3, false,
  0, 0, 82225, '/images/hotels/amber-residence-ikoyi.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar'],
  'Amber Residence Ikoyi sits on Oyinkan Abayomi Drive, one of Ikoyi''s quiet, tree-lined streets, and offers a calmer alternative to the busier hotel strips of Victoria Island. The property holds around forty individually furnished rooms, including one-bedroom apartments, each arranged with a separate sitting area and a desk, so longer stays feel more like living somewhere than passing through. An outdoor pool, a restaurant and a bar and lounge cover the basics on site, while a concierge and a 24-hour front desk handle the rest, from laundry to airport transfers. Housekeeping comes on request. The location suits travellers who want Ikoyi''s calm without giving up access: the Terra Kulture arts centre is roughly a 25-minute walk away, and the Lekki-Ikoyi Link Bridge, the shops and the restaurants of the neighbourhood are all close by.',
  'unclaimed', 'HTL-MGESKB'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'beni-apartments', 'Beni Apartments', 'Apartment', 'Lagos',
  'Victoria Island', 'Plot 37 Ahmed Onibudo Street, Victoria Island, Lagos', 3, false,
  0, 0, 40000, 'https://web.archive.org/web/20120217095852im_/http://www.beniapartments.com/images/bed_pic.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Conference rooms'],
  'Beni Apartments is a nine-storey serviced-apartment block on Ahmed Onibudo Street, right in the middle of Victoria Island and a two-minute drive from the British Embassy. Its sixty apartments are built for stays that last longer than a night or two: every unit has a kitchenette with full cooking facilities, a refrigerator and tea and coffee making equipment, while the larger Classic Deluxe apartments add a separate living room, a dining table and sofas. The building covers the rest of a longer stay as well, with a restaurant serving local and international dishes, an open bar, a large swimming pool, a gym and health club with spa services, and a conference hall for thirty delegates backed by a business centre. Around-the-clock reception and room service, valet parking, laundry, a personal chef on request and an airport shuttle fill in the practical details. The Nigerian Law School and Muri Okunola Park are nearby, and the shops, offices and restaurants of the Island are all within a short drive.',
  'unclaimed', 'HTL-N2F85F'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-avenue-suites', 'The Avenue Suites', 'Apartment', 'Lagos',
  'Victoria Island', '1390 Tiamiyu Savage Street, Victoria Island, Lagos', 4, false,
  0, 0, 165000, 'https://avenue-suites.com/assets/img/avenue-gallery/lagos-the-avenue-suites-photo-003.jpg',
  ARRAY['Free Wi-Fi', 'Restaurant', 'Parking', 'Bar'],
  'The Avenue Suites stands on Tiamiyu Savage Street, facing the Eko Atlantic shoreline at the edge of Victoria Island, and presents itself as a lifestyle stay rather than a plain hotel. Its forty rooms are modern and soundproofed, fitted with flat-screen TVs, mini-bars and electric kettles, and some look out over the sea. The ground floor is built around food and drink: the DT Avenue restaurant serves fusion dishes alongside African and international cooking, the lobby bar pours signature cocktails, an outdoor coffee spot handles slower mornings, and a casino card room and the Mr. Panther lounge cover the evenings. A buffet breakfast is served each morning, and a scenic terrace gives guests somewhere to sit above the street. The location suits both business and leisure — the Nigerian National Museum is about ten minutes away, the Terra Kulture arts centre is a short drive, and the airport is roughly twenty-two minutes by car.',
  'unclaimed', 'HTL-Q5H955'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'pearl-court-residence', 'Pearl Court Residence', 'Apartment', 'Lagos',
  'Ikoyi', '204 Aso Street, Parkview, Onikoyi Estate, Ikoyi, Lagos', 3, false,
  0, 0, 60720, 'https://web.archive.org/web/20111212044221im_/http://pearlcourthotel.com/appres/images/rooms_icons/view3_je3kvh8etj27n6sujhxe.JPG',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Parking', 'Bar', 'Conference rooms'],
  'Pearl Court Residence sits inside Parkview Estate, one of Ikoyi''s quietest gated neighbourhoods, on Aso Street a short walk from the Lekki-Ikoyi Link Bridge. The property is built around apartment-style rooms rather than standard hotel rooms: each has a small lounge, a king-size bed, a desk and an en-suite bathroom with a bathtub, which makes it a comfortable base for stays of several days. A swimming pool, restaurant and bar and lounge cover the daytime and evenings on site, while an event hall and conference facilities handle small gatherings, and 24-hour reception and housekeeping keep things running. The location is the main draw — Ikoyi Golf Club is a few minutes'' drive away, the bridge puts Lekki within easy reach, and the estate itself is secure and residential, a world away from the traffic of the Island.',
  'unclaimed', 'HTL-R24VWF'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'the-habitat-suites-lekki', 'The Habitat Suites', 'Apartment', 'Lagos',
  'Lekki Phase 1', '20 Caroline Atuonah Street, off Durosinmi Etti Drive, Lekki Phase 1, Lagos', 3, false,
  0, 0, 110000, 'https://www.habitatsuiteslagos.com.ng/wp-content/uploads/2023/09/executive-1024x683.jpg',
  ARRAY['Free Wi-Fi', 'Parking', 'Kitchenette'],
  'The Habitat Suites brings its suites-and-apartments format to Lekki Phase 1, on Caroline Atuonah Street off Durosinmi Etti Drive. The idea is a furnished flat rather than a standard hotel room: a bedroom, a separate living area and a kitchen, with daily housekeeping, fast WiFi, a smart TV and air conditioning included. The building sits in a quiet residential street a short drive from Admiralty Way, so guests get the restaurants, shops and nightlife of Lekki Phase 1 without staying on a main road. The brand has run the same format near the airport in Ajao Estate for years, and its Lekki branch is aimed at the same kind of stay — business trips, relocations and longer visits where cooking, working and spreading out matter more than a lobby. Security runs round the clock and parking is on site. Rates start around ₦110,000 a night and move with dates and unit size, so the figure here is a guide rather than a fixed tariff.',
  'unclaimed', 'HTL-R57ACG'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'villa-angelia-ikoyi', 'Villa Angelia', 'Apartment', 'Lagos',
  'Ikoyi', '6 Okunola Martins Close, off Okotie Eboh Street, off Awolowo Road, Ikoyi, Lagos', 3, false,
  0, 0, 180000, 'https://villaangeliahotels.com/_next/image?url=%2Fvilla_angelia%2Fimages%2Fmaster-suite.jpg&w=1200&q=75',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Kitchenette'],
  'Villa Angelia began on a quiet close off Awolowo Road in Ikoyi, and the Ikoyi house is still the brand''s home base — a low-key, leafy address minutes from the business district. Alongside its classic and deluxe rooms, the house sells two proper apartment units: a One-Bedroom Apartment in Annex 1 from ₦180,000 a night, and a Two-Bedroom Maisonette in the Main Building from ₦270,000, with two king-size bedrooms, a separate living room and a kitchenette for stays of up to four people. Everything is serviced around the clock, and the shared facilities give apartment guests more than a flat on its own — a pool and gym, the Paradise Bar, the Fusion African Restaurant, laundry, and the Villa Dome event hall next door for weddings and corporate events. Check-in is from 2pm and check-out by noon, rates include VAT, and bookings can be cancelled free up to 24 hours ahead. It suits executives and families who want Ikoyi quiet with hotel service attached.',
  'unclaimed', 'HTL-T6QR7J'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'limewood-villa', 'Limewood Villa', 'Apartment', 'Lagos',
  'Lekki Phase 1', '21A Babatunde Dabiri Street, Lekki Phase 1, Lagos', 3, false,
  0, 0, 250000, 'https://limewoodvillahotel.com/assets/images/rooms/apartment-lite-1.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Parking', 'Bar', 'Kitchenette'],
  'Limewood Villa is a boutique hotel and serviced-apartment house on Babatunde Dabiri Street in Lekki Phase 1, a short run from Victoria Island. Its six room categories cover short business stays, but the two apartments are the reason it belongs in this batch: the Lime Apartment Lite from ₦250,000 a night and the Lime Apartment Luxe from ₦350,000, both fully serviced and individually designed, with a living room, a fitted kitchen and breakfast included. The shared side of the house is generous — Woodbar restaurant for breakfast and dinner, a pool with a pool bar, a garden terrace for quiet hours and a rooftop sports bar with a pool table and big screens. High-speed WiFi runs throughout, the front desk is staffed round the clock, and the team confirms availability by phone or WhatsApp, including for stays of a few months. It fits travellers who want a flat of their own with a hotel''s restaurant, pool and front desk attached.',
  'unclaimed', 'HTL-UR53KA'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'george-residence-ikoyi', 'George Residence', 'Apartment', 'Lagos',
  'Ikoyi', '6 Olufemi Pedro Street, Parkview Estate, Ikoyi, Lagos', 3, false,
  0, 0, 250000, 'https://georgeresidence.com/wp-content/uploads/2025/08/GR-288-copy-1024x614.webp',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Gym', 'Parking', 'Kitchenette'],
  'George Residence is a serviced-apartment operator rather than a hotel, and its Ikoyi portfolio is its flagship: fully furnished two- and three-bedroom apartments and penthouses spread across central Ikoyi, Parkview Estate and Banana Island Road, from 132 square metres up to 350. Each flat comes with a private kitchen, high-speed WiFi, backup power, round-the-clock security and housekeeping, with a pool and gym for guests — the setup is built for executives, diplomats and families who need a home, not a room, near the business districts. Check-in is 3pm and check-out is noon, the minimum stay is a single night, and monthly and quarterly rates drop for longer assignments. The head office sits at 6 Olufemi Pedro Street in Parkview Estate, and the exact address of a booked apartment is shared once the booking is confirmed. Rates start at ₦250,000 a night and move with the area and the size of the flat, so the figure is a starting point rather than a fixed price.',
  'unclaimed', 'HTL-WUFCFQ'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'proof-residence', 'Proof Residence', 'Apartment', 'Lagos',
  'Lekki Phase 1', '6a Kingsley Odo Close, off Chief Collins Street, Lekki Phase 1, Lagos', 3, false,
  0, 0, 150000, 'https://proofhotels.com/mylounge/uploads/2024/10/best-oniru-hotel-deluxe-room-1.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Parking', 'Kitchenette', 'Spa'],
  'Proof Residence is the shortlet-apartment side of Proof Hotel & Lounge, tucked into Kingsley Odo Close off Chief Collins Street in Lekki Phase 1. The flats are sold by name — a Two-Bedroom Suite from ₦150,000 a night, Russet and Greige Suites for up to six guests at ₦268,750, and the Serpia Suite for solo travellers and couples — and every unit is set up for actually living in: a fully equipped kitchen, a washing machine, a private bathroom and a terrace or balcony, with uninterrupted power and high-speed WiFi for remote work. Guests also get the hotel side''s outdoor pool and spa. The pitch is aimed at digital nomads, families and longer stays, with Elegushi Beach a short drive east and the restaurants of Lekki Phase 1 close by. Pricing is presented as transparent, with a refundable security deposit and no hidden cleaning, diesel or service fees on top of the booked rate.',
  'unclaimed', 'HTL-XGCNTW'
)
on conflict (slug) do nothing;

insert into public.properties
  (slug, name, property_type, city, area, address, stars, stars_confirmed,
   rating, reviews_count, price_per_night, image, facilities, description,
   verification_status, hotel_id)
values (
  'dominion-court-apartments', 'Dominion Court Apartments', 'Apartment', 'Lagos',
  'Ojodu Berger', '19/21 Dipo Abe Street, Ojodu Berger, Lagos', 3, false,
  0, 0, 150000, 'https://dominioncourt.com.ng/wp-content/uploads/2024/08/Dominion-court-apartment-2-bedroom-apartment-1.jpg',
  ARRAY['Swimming pool', 'Free Wi-Fi', 'Restaurant', 'Gym', 'Parking', 'Bar', 'Kitchenette'],
  'Dominion Court Apartments sits on Dipo Abe Street in Ojodu Berger, a short drive from both of Lagos''s airports — about ten to fifteen minutes from either terminal. The property offers spacious apartments with kitchenettes, led by the Deluxe Apartment, a one-bedroom flat that sleeps two adults and two children, with a living area, a television, sofas and a coffee table. A restaurant, a lounge bar and a games and bush bar cover food and evenings, while a swimming pool, a gym, laundry, DSTV and air conditioning cover the rest of a stay. Security runs 24 hours, Wi-Fi is free, and airport transportation can be arranged. The location suits travellers who want to be close to the airports and the mainland business districts without paying island rates, and the apartment format suits families and longer stays better than a standard hotel room.',
  'unclaimed', 'HTL-Y94DNJ'
)
on conflict (slug) do nothing;
