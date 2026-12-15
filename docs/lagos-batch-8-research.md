# RoomFinder batch 8 — research (11 Dec 2026)

25 new Lagos listings: 15 hotels + 10 apartments, ids 1149–1173, directory
total 148 → 173 once batches 5, 6, 7 and 8 are all live (live directory is
still 78; batches 5–7 are staged, awaiting Joel's go-ahead to process the
fresh clone — see the batch log in `docs/lagos-hotel-registry.md`).

## Part A — method

- Every property was verified from at least two independent sources
  (official website/socials + an aggregator or guide such as Plistbooking,
  CrystalBeds, LagosMove, Trip.com, Google Hotels, Agoda, Nigeria Property
  Centre or an editorial feature). Duplicate check ran against all 148
  existing slugs (78 live, ids 1001–1078; 22 batch-5 staged, ids
  1079–1100; 23 batch-6 staged, ids 1101–1123; 25 batch-7 staged, ids
  1124–1148) plus the registry's alias/rename warnings. Two discovery
  candidates (Westside Beach Resort, Haven Lagos Yaba) were dropped as
  already-listed under variant slugs.
- Prices are quoted naira nightly rates ("from ₦…"). Where sources
  disagreed, the current booking-platform rate is used as the from-price
  and the conflict is noted. Properties with USD/GBP-only rates were held
  back, not listed. The full daily batch verified this round — several
  batch-7 holds cleared (Best Western Plus Ambience, Serena, Suru Express
  Plus Ikorodu, Providha, La Vintage Apartelle).
- Star ratings are shown only where confirmed: Best Western Plus Ambience
  (4-star, official site + bestwestern.com) is the batch's only confirmed
  rating. Every other figure is aggregator-reported or disputed, so
  `starsConfirmed` is false (0 where no rating is confirmed at all).
- Check-in/out only where confirmed on an official site (Best Western Plus
  Ambience, Providha, George Residence Lekki). Phone/email/website only
  where verified on official pages; directory-only contacts are omitted.
- Facilities are only those confirmed for that property. No pool is listed
  unless confirmed — Villa Toscana's pool is omitted because listings and
  guest reviews disagree. CrystalBeds' identical site-wide amenities list
  and house rules are a template, not property facts, and were never
  copied into a listing.
- Images: official-site photos only, each verified HTTP 200 with an image
  content-type on 11 Dec 2026, downloaded and hosted in-repo at
  `public/images/hotels/<slug>.jpg` (17 properties; George Residence Lekki
  and DOMO came from their official sites' og:image). Where no official
  photo could be verified for the specific property, a unique generated
  stand-in is hosted at the same path and must be replaced with a real
  photo at claim time (8 properties). No new `remotePatterns` hosts
  (cap 50, currently 39).
- Descriptions and guide paragraphs are written in our own words; no
  sentences were copied from any source.

## Part B — the 25 properties (fact base)

### Hotels

#### 1. Caritas Inn Igbobi — id 1149, HTL-4JGSSZ, slug `caritas-inn-igbobi`

- Area/address: Yaba (Igbobi); Igbobi College Road, WAEC Bus Stop, beside
  First Bank, Yaba, Lagos 101245. Type: Budget. Stars: not confirmed
  (Traveloka 2.5 aggregator-only; an Agoda "5-star" claim is implausible —
  disputed, never show).
- From price: ₦40,000/night Standard (Plistbooking Dec 2026 calendar;
  Classic ₦45,000, Executive ₦55,000). Conflict: official-site schema
  ₦53,900–₦71,900. Current booking-platform rate used.
- Website http://igbobi.caritasinn.com/ · phone +234 812 695 5544 ·
  email info@caritasinnigbobihotel.com (all official site). Check-in/out
  not confirmed on official site.
- Facilities: restaurant, bar, gym, Wi-Fi, free parking, air conditioning,
  elevator, complimentary breakfast, smart TV. No pool.
- Image: official https://igbobi.caritasinn.com/assets/HERO-BakhYrnv.jpg
  (HTTP 200, image/jpeg, 11 Dec 2026), downloaded in-repo.
- Separate branch from Caritas Inn Yaba (batch 7, row 130) — never merge.

#### 2. Best Western Plus Ambience Hotel Ikeja — id 1150, HTL-0IN1N4, slug `best-western-plus-ambience-hotel-ikeja`

- Area/address: Ikeja GRA; 12 Allen Avenue, Ikeja GRA, Lagos. Type:
  Luxury. Stars: 4, CONFIRMED (official site "4★ Upper Midscale" +
  bestwestern.com) — the batch's only `starsConfirmed: true`.
- From price: ₦294,000/night Superior (official rooms page; categories to
  ₦1,120,000 presidential). Aggregators quote USD/GBP only ($142+, £135);
  the official quoted naira tariff clears the batch-6/7 hold. FLAG:
  re-check before publishing — it sits well above the USD aggregator rates.
- Website https://bestwesternplusambienceikeja.com/ · phone
  +234 916 000 6350 · email info@bestwesternplusambienceikeja.com
  (official site; bestwestern.com's phone differs in the last digits).
  Check-in 2 PM / out noon (official FAQ + bestwestern.com).
- Facilities: outdoor pool (6am–6pm), Essence Wellness & Spa, 24-hour gym,
  four dining/bar outlets, five event spaces, business centre, room
  service, Wi-Fi. Rooms: 71.
- Image: official https://bestwesternplusambienceikeja.com/img/pool.jpeg
  (HTTP 200, image/jpeg), downloaded in-repo. (The official "Our Story"
  page uses Unsplash stock — avoided.)
- Not Ambience Hotel & Resort, Magodo — a different property.

#### 3. Serena Hotel & Suites — id 1151, HTL-NVJ5WJ, slug `serena-hotel-and-suites-surulere`

- Area/address: Surulere (Ijesha); 48 Asoge Street, off Cele Bus Stop, by
  Okota/Itire Link Bridge, Ijesha Road, Surulere, Lagos. Type: Budget.
  Stars: 3 (Google Hotels + Traveloka, aggregator-only).
- From price: ₦35,000/night Classic (official website; Deluxe ₦38,000,
  Super Deluxe ₦40,000, Luxury Suite ₦65,000). Clears the batch-7 hold.
  A June 2023 ₦12,000 figure is stale, disregarded.
- Website http://www.serenahotelandsuites.com.ng/ (official). Phone is
  directory-only — omitted. Check-in/out not confirmed on official site.
- Facilities: restaurant, room service, breakfast, free Wi-Fi, free
  parking, laundry, airport pick-up/drop-off, 24/7 security, spa. No pool.
  Rooms: 24.
- Image: official
  https://serenahotelandsuites.com.ng/wp-content/uploads/2026/11/FRONT-768x512.jpeg
  (HTTP 200, image/jpeg), downloaded in-repo.

#### 4. Suru Express Plus Ikorodu — id 1152, HTL-ETQWSD, slug `suru-express-plus-ikorodu`

- Area/address: Ikorodu (Ogolonto); 1 Omologede Street, off Oba Sekunmade
  Road, Ogolonto, Ikorodu, Lagos 100211. Type: Budget. Stars: not
  confirmed.
- From price: ₦27,500/night Standard with one breakfast (Plistbooking Dec
  2026 calendar). A second Plistbooking listing shows ₦31,878 — conflict
  noted; lowest current calendar rate used. Clears the batch-7 hold.
- Website https://www.suruexpress.com/suru-express-plus-ikorodu/ · phone
  +234 905 393 4640 · email reservations@suruexpress.com (official site).
  Check-in/out not confirmed on official site.
- Facilities: bar/restaurant, gym, breakfast included, free Wi-Fi, free
  parking, air conditioning, 24-hour room service, car hire, 24-hour
  power, CCTV. No pool. Rooms: 92.
- Image: official
  https://www.suruexpress.com/wp-content/uploads/2022/04/DJI_0504-scaled.jpg
  (HTTP 200, image/jpeg), downloaded in-repo.
- Separate from Suru Express Plus GRA Ikeja (batch 7) and BeeSprings
  Surulere (formerly Suru Express Surulere, still held back).

#### 5. Providha Hotel & Suites — id 1153, HTL-WQSLJN, slug `providha-hotel-and-suites-ikeja`

- Area/address: Ikeja; 795 Mobolaji Bank Anthony Way, Ikeja, Lagos 100271.
  Type: Luxury. Stars: not confirmed (official site itself warns against
  confusing it with a verified five-star hotel — show no stars).
- From price: ₦105,000/night Standard (official published rates to
  ₦250,000 Premium Suite). Independent corroboration (grey.co guide)
  clears the batch-7 single-source hold.
- Website https://providha.ng/ (providha.ng, not provida.ng) · phone
  +234 813 597 2087 (official site). Check-in 2 PM / out noon (official
  site, 24-hour front desk).
- Facilities: swimming pool (guest access), Back Porch Restaurant, De
  Plate Cafeteria, arcade, conference facilities, room service, Wi-Fi,
  free parking, air conditioning. Eight room categories.
- Image: official https://providha.ng/assets/pillars/stay-hero.jpg
  (HTTP 200, image/jpeg), downloaded in-repo.

#### 6. Villa Toscana Hotel Lagos — id 1154, HTL-KS54X1, slug `villa-toscana-hotel-lagos`

- Area/address: Oniru, Victoria Island Extension; 22 Oba Yussuf Way,
  Oniru, Victoria Extension, Maroko, Lagos 101003. Type: Boutique. Stars:
  4 (Google Hotels + MyTravaly, aggregator-only; the brand's "5-star
  experience" line is marketing).
- From price: ₦80,500/night (MyTravaly Lagos listing, range to ₦500,000;
  official brand homepage rooms ₦80,000–₦300,000 corroborate the floor but
  are not branch-labelled).
- Website http://www.villatoscanahotels.com/ · phone +234 806 264 2068 ·
  email info@villatoscanahotels.com (official site, Lagos branch).
  Check-in/out not confirmed on official site.
- Facilities: restaurant, rooftop bar/lounge, event/conference centre,
  complimentary breakfast, free parking, Wi-Fi, air conditioning, room
  service. POOL OMITTED: Google/brand pages list pools, guest reviews say
  no pool / not functional — unconfirmed, do not list. No gym confirmed.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo. The official
  brand homepage mixes Asaba/Enugu/Lagos/Port Harcourt imagery and the
  branch in unlabelled official-domain photos cannot be identified.
  Replace with a real Lagos-branch photo at claim time.

#### 7. GTA Hotel Amore — id 1155, HTL-Y4NZVE, slug `gta-hotel-amore-ikeja`

- Area/address: Ikeja; 3 Amore Street, off Toyin Street, Allen, Ikeja,
  Lagos 101233. Type: Luxury. Stars: not confirmed (aggregators 4/4.5;
  official "5★ Service Rating" is a service claim — show no stars).
- From price: ₦164,450/night (CrystalBeds listing).
- Website https://www.gtahotelikeja.com/ · phone +234 809 164 1111 ·
  email bookings@gtahotelikeja.com (official site). Check-in/out not
  confirmed on official site.
- Facilities: rooftop infinity pool, gym, spa, rooftop terrace, buffet/à
  la carte restaurant, rooftop bar and grill, room service, conference/
  banquet facilities, 24-hour front desk, laundry, Wi-Fi, secure parking.
  Rooms: 62.
- Image: official https://www.gtahotelikeja.com/gtaIkeja/gtahotel13.jpg
  (HTTP 200, image/jpeg), downloaded in-repo.
- GTA Hotel Amore = "GTA Hotel Ikeja" (same property). Separate from
  God's Touch Apartments RFK and God's Touch Apartments Signature
  (this batch, apartment 7).

#### 8. The Colossus Lagos — id 1156, HTL-7T4PP4, slug `the-colossus-lagos-opebi`

- Area/address: Opebi, Ikeja; 4/5 Sheraton-Opebi Link Road, Opebi, Ikeja,
  Lagos. Type: Boutique. Stars: 4 (Plistbooking/Traveloka/Trip.com,
  aggregator-only).
- From price: ₦120,750/night Standard (official rates via LagosMove,
  updated 7 Dec 2026, matched by Plistbooking Dec 2026 calendar; suites
  to ₦350,750).
- Website https://www.thecolossuslagos.com/ (official). Phone unverified
  on official pages and email spelling conflicts (reservation@ vs
  reservations@) — both omitted; verify before publishing. Check-in/out
  not confirmed on official site.
- Facilities: rooftop pool, gym, spa, restaurant, Wi-Fi, free parking,
  24-hour power, 24-hour room service, laundry, conference/event
  facilities. Eight room categories.
- Image: official
  https://www.thecolossuslagos.com/wp-content/uploads/2021/01/standardroom-768x1024.webp
  (HTTP 200, image/webp, portrait), downloaded in-repo as JPG.
- Some directories give a Maryland address — likely a mapping error; use
  Opebi, never list twice. Not De-Colossus Hotels, Bogije.

#### 9. LimeRidge Signature Hotel — id 1157, HTL-VRFSWN, slug `limeridge-signature-hotel-ikeja-gra`

- Area/address: Ikeja GRA; 30 Ladoke Akintola Street, GRA Ikeja, Lagos
  101233. Type: Luxury. Stars: not confirmed (aggregators conflict 4 vs 5).
- From price: ₦145,000/night Classic, breakfast included (official site;
  categories to ₦550,000 City View apartment).
- Website https://limeridgesignaturehotel.com/ · phone +234 902 830 9397
  · email reservation@limeridgesignaturehotel.com (official site).
  Check-in/out not confirmed.
- Facilities: swimming pool, gym, restaurant, Jamel Hall event space (200
  guests), garden, airport pick-up by arrangement, 24/7 guest service,
  Wi-Fi. Seven room/apartment categories.
- Image: official https://limeridgesignaturehotel.com/images/dsc-2391.jpg
  (HTTP 200, image/jpeg), downloaded in-repo.
- Separate from LimeRidge Hotels Ikoyi (Osborne Foreshore Estate).

#### 10. Beni Gold Hotel, Ikoyi — id 1158, HTL-AO3TZV, slug `beni-gold-hotel-ikoyi`

- Area/address: Ikoyi (Parkview Estate); 9 Agodogba Avenue, Parkview
  Estate, Ikoyi, Lagos. Type: Boutique. Stars: not confirmed (Google's
  3-star belongs to the sister Victoria Island branch — do not transfer).
- From price: ₦100,000/night Classic (official site; Deluxe ₦120,000,
  Executive ₦150,000, Royal ₦200,000).
- Website https://benigoldikoyi.com/ · phone +234 903 862 4532 · email
  reservation@benigoldikoyi.com (official site). Check-in/out not
  confirmed.
- Facilities: swimming pool, gym, indoor restaurant (Continental, Asian,
  local), kitchenette in every room, air conditioning, satellite TV, free
  Wi-Fi, 24/7 security. Rooms: 72.
- Image: official
  https://benigoldikoyi.com/storage/uploads/2026/11/252c06d5-4f06-4b92-9cef-3dbd7661d675.webp
  (HTTP 200, image/webp), downloaded in-repo as JPG.
- Separate from Beni Gold Hotel VI (Adeleke Adedoyin Street) and from the
  listed Beni Apartments, Victoria Island.

#### 11. Benny Hotel — id 1159, HTL-0M2J1E, slug `benny-hotel-festac`

- Area/address: Festac Town; Plot 641 1st Avenue, Festac Town, Lagos
  102102. Type: Budget. Stars: not confirmed.
- From price: ₦34,050/night (bookhotels.ng current listing). Conflict:
  official site Standard ₦37,000 (categories to ₦60,000). Current
  booking-platform rate used; re-check before publishing.
- Website https://bennyhotel.ng/ · phone +234 803 781 1054 · email
  bennyhotelnigeria@gmail.com (official site). Check-in/out not confirmed.
- Facilities: outdoor pool, 24-hour gym, restaurant, coffee shop,
  bar/lounge, 24-hour room service, complimentary continental breakfast,
  business centre, elevator, free parking, free Wi-Fi. Rooms: 35.
- Image: official
  https://bennyhotel.ng/_next/static/media/hero-bg-2.930904ba.jpg
  (HTTP 200, image/jpeg), downloaded in-repo.
- First Festac listing since Festival Hotel (batch 2).

#### 12. Parkview Astoria Hotel — id 1160, HTL-KFRTR3, slug `parkview-astoria-hotel-ikoyi`

- Area/address: Ikoyi (Parkview Estate); 18/19 Prince Tayo Adesanya
  Street, Parkview Estate, Ikoyi, Lagos 101233. Type: Boutique. Stars: 4
  (Google Hotels official-rating field, aggregator-only).
- From price: ₦127,504/night (LagosMove dated booking snapshot checked
  6 Dec 2026 for 7–8 Dec 2026). Older guide ranges ₦50,000–₦90,000 are
  superseded; re-check before publishing — the figure is date-specific.
- Website https://parkviewastoriahotels.com/ · phone +234 816 496 9009 ·
  email info@parkviewastoriahotels.com (official site). Check-in/out not
  confirmed on official site.
- Facilities: outdoor pool (newly upgraded), gym, restaurant, main bar,
  lounge and pool bar, complimentary breakfast, free Wi-Fi, free parking,
  meeting hall/event spaces, convenience store, billiards, 24/7 room
  service, airport shuttle (extra charge). Rooms: 37.
- Image: official
  https://parkviewastoriahotels.com/wp-content/uploads/2026/01/PAH-139-1024x768.jpg
  (HTTP 200, image/jpeg), downloaded in-repo.

#### 13. Isglo Hotel Ikoyi — id 1161, HTL-OQPD7B, slug `isglo-hotel-ikoyi`

- Area/address: Ikoyi; 17b Femi Okunnu Street, off Oloto and Glover Road,
  Ikoyi, Lagos (official contact page via LagosMove). CONFLICT:
  CrystalBeds/MyTravaly give 17b Cooper Road, Ikoyi 106104 — verify the
  street address with the hotel before publishing; never list twice.
  Type: Luxury. Stars: 4 (MyTravaly, aggregator-only).
- From price: ₦154,963/night (CrystalBeds current listing). Conflict:
  official website Classic ₦185,000 (checked 6 Dec 2026 via LagosMove;
  categories to ₦380,000). Current booking-platform rate used.
- Website https://isglohotels.com/ · phone +234 913 066 4168 · email
  reservation@isglohotels.com (official contact page as reported by
  LagosMove — re-verify at claim time). Check-in/out not confirmed.
- Facilities: restaurant, swimming pool, gym, spa, meeting facilities,
  free Wi-Fi, parking. Five room grades.
- Image: official https://isglohotels.com/wp-content/uploads/2022/04/pool-top-view.jpg
  (HTTP 200, image/jpeg, small 388×240), downloaded in-repo.

#### 14. De Baylux Hotel & Suites — id 1162, HTL-O70Z9M, slug `de-baylux-hotel-and-suites-lekki`

- Area/address: Lekki (Jakande Estate); 7B Lekki Beach Road, off Jakande
  Roundabout, Jakande Estate, Lekki, Lagos 106104. Type: Luxury. Stars:
  not confirmed.
- From price: ₦65,000/night Classic (official rate card; categories to
  ₦143,000 two-bedroom apartment). No conflicting naira rate found.
- Website https://www.debayluxhotels.com/ · phone +234 707 353 7563 ·
  email debayluxhotel@gmail.com (official site). Check-in/out not
  confirmed.
- Facilities: swimming pool, spa, gym, rooftop bar, restaurant,
  complimentary breakfast, Wi-Fi, 24-hour power, 5-a-side football pitch,
  basketball and lawn tennis courts, conference facilities.
- Image: official https://www.debayluxhotels.com/images/banner1.jpg
  (HTTP 200, image/jpeg), downloaded in-repo.

#### 15. Golden Six Hotel & Restaurant — id 1163, HTL-NUAO7R, slug `golden-six-hotel-and-restaurant-lekki`

- Area/address: Lekki Phase 1; Plot 2, Block 99, Omorinre Johnson Street,
  Lekki Phase 1, Lagos 105102. Type: Boutique. Stars: not confirmed
  (Google 3-star vs guides claiming 5 — disputed, never show).
- From price: ₦45,000/night Standard (official reservation page;
  Superior ₦52,000, Premium ₦57,000, Deluxe ₦75,000), corroborated by
  LagosMove's 6 Dec 2026 check.
- Website https://www.goldensixhotel.com/ · phone +234 806 996 2526 ·
  email info@goldensixhotel.com (official site). Check-in/out not
  confirmed.
- Facilities: restaurant, lounge, breakfast, Wi-Fi, smart TV, air
  conditioning, security. (Spa/bar/free parking appear in directories
  only — omitted.) Four room grades; total count conflicts, unpublished.
- Image: official
  https://www.goldensixhotel.com/wp-content/uploads/2026/11/goldensix-84816-optimized.webp
  (HTTP 200, image/webp), downloaded in-repo as JPG.

### Apartments

#### 16. George Residence Lekki — id 1164, HTL-OEX2QW, slug `george-residence-lekki`

- Area/address: Lekki Phase 1, off Admiralty Way, Lagos (exact apartment
  address shared on booking confirmation, per official site; directory
  listings give 16B Admiralty Road — unverified against the official
  site, so not published as the address). Type: Apartment. Stars: not
  confirmed.
- From price: ₦250,000/night (official site, studio to 3-bedroom
  penthouse). An older ₦145,000 guide figure is superseded.
- Website https://georgeresidence.com/lekki/ · phone +234 907 788 9944 ·
  email info@georgeresidence.com (official site). Check-in 3 PM / out
  noon (official site).
- Facilities: 24/7 electricity, high-speed Wi-Fi, 24/7 security/CCTV,
  fully furnished kitchen, housekeeping (laundry extra), pool and gym
  access, secure gated parking, 24-hour digital concierge, airport
  pickup on request.
- Image: official Lekki page og:image
  https://georgeresidence.com/wp-content/uploads/2025/08/bay-parlour-copy-1024x683.webp
  (HTTP 200, image/webp), downloaded in-repo as JPG. FLAG: the Lekki page
  covers both the TLC hotel and the apartments — confirm the photo shows
  an apartment unit at claim time.
- Fourth George Residence location: separate from George Residence Ikoyi
  (live), Banana Island (batch 7) and the TLC hotel (batch 7); never merge
  with The George hotel, Ikoyi.

#### 17. Nigus House Lekki — id 1165, HTL-0WTSFC, slug `nigus-house-lekki`

- Area/address: Lekki Phase 1; 35 Shakiru Anjorin Street, Lekki Phase 1,
  Lagos 106104. Type: Apartment. Stars: not confirmed (3 vs 3.5 conflict).
- From price: ₦118,910/night (CrystalBeds; official site + Trip.com
  corroborate identity/address/units).
- Website http://www.nigusproperties.com/ · phone +234 908 756 7837
  (official site). Check-in/out not confirmed.
- Facilities: 24-hour electricity, unlimited internet, purified tap
  water, 24-hour security, cable TV, fully equipped kitchen, daily
  cleaning, landscaped courtyard, air conditioning; private chef,
  laundry and airport transfers on request. No pool confirmed.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo (official-site
  images exposed no verifiable direct URL). Replace at claim time.

#### 18. DOMO by Design Union — id 1166, HTL-ZTZEIZ, slug `domo-by-design-union-lekki`

- Area/address: Ikate, Lekki; 12/14 Meadow Hall Way, Ikate, Lekki
  Peninsula II, Lagos 106104. Type: Apartment. Stars: not confirmed
  (4.8/5 is a guest rating, not a class).
- From price: ₦175,000/night one-bedroom pool view (official site;
  garden view ₦195,000, 2-bed ₦295,000, 3-bed ₦325,000; weekly −10%,
  monthly −20%; breakfast/pool/gym/sauna/steam included). A guide's
  converted ≈₦163,800 differs — official rate used.
- Website https://domo.com.ng/ · phone +234 809 720 6844 · email
  reservations@domo.com.ng (official site). Check-in/out not confirmed.
- Facilities: Edó restaurant (Nigerian-Japanese), Ehima Cave Spa
  (sauna/steam), swimming pool, gym, meeting hall, gardens, event hosting.
- Image: official social image
  https://domo.com.ng/assets/social-image-CmymGcC6.png (HTTP 200,
  image/png; verified visually as the building exterior at dusk),
  downloaded in-repo as JPG.
- Design Union group — separate from Eden Heights (already listed).

#### 19. The Muse by LVG — id 1167, HTL-8X5GNO, slug `the-muse-by-lvg-lekki-phase-1`

- Area/address: Lekki Phase 1; Plot 12, Block 58b Hunponu-Wusu Road,
  Lekki Phase 1, Lagos. Type: Apartment. Stars: not confirmed.
- From price: ₦126,500/night (CrystalBeds; ThisDay exhibition coverage +
  Meraki restaurant review corroborate the property).
- No official website/phone/email verified for the apartments (the Meraki
  restaurant's contacts are not published as the apartments').
  Check-in/out not confirmed.
- Facilities: living area, lounge, kitchen, workspace, private balcony
  per room, Meraki on Muse restaurant. Nine rooms + three 3-bedroom
  apartments. No pool confirmed.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo. Replace at claim
  time.

#### 20. The Bryan Residence — id 1168, HTL-CMHDA7, slug `the-bryan-residence-lekki-phase-1`

- Area/address: Lekki Phase 1; 42 Olanrewaju Ninalowo Crescent, off
  Kafayat Abdulrazak Street, Lekki Phase 1, Lagos. Type: Apartment.
  Stars: not confirmed.
- From price: ₦240,350/night (CrystalBeds; Google Hotels corroborates).
- No official contacts verified (Google Hotels phone is directory-only).
  Check-in/out not confirmed.
- Facilities: swimming pool (in the property-specific description, not
  only the CrystalBeds template — re-confirm at claim time), free
  parking, free Wi-Fi, air conditioning, kitchens, 24-hour concierge and
  housekeeping, meeting/event spaces.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo. Replace at claim
  time.

#### 21. La Vintage Apartelle — id 1169, HTL-UQBDLP, slug `la-vintage-apartelle-sangotedo`

- Area/address: Sangotedo, Ajah; 4 Gbemisola Close, Vintage Estate,
  Sangotedo, Lekki, Lagos. Type: Apartment. Stars: not confirmed.
- From price: ₦50,000/night studio (official site; 1-bedroom ₦70,000;
  longer stays cheaper; ₦20,000 refundable caution fee). Nigeria Property
  Centre (₦70,000/day) + Expedia corroborate. Clears the batch-7 hold —
  it now has an official website with naira rates.
- Website https://vintageapartelle.com/ · phone +234 816 933 3932 ·
  email info@vintageapartelle.com (official site). Check-in/out not
  confirmed.
- Facilities: 24/7 power, 24/7 security in gated estate, Wi-Fi, smart TV
  (Netflix/Prime), free parking, washing machine, furnished kitchenette,
  chef on request. No pool.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo (official site
  exposed no verifiable direct image URL; its og:image is a logo).
  Replace at claim time.
- "Vintage Lags" at the same address is the same operator — alias, never
  a second row.

#### 22. God's Touch Apartments Signature — id 1170, HTL-43PPAW, slug `gods-touch-apartments-signature-ikeja-gra`

- Area/address: Ikeja GRA; 75 Oduduwa Crescent, GRA Ikeja, Lagos. Type:
  Apartment. Stars: not confirmed (4-star booking-derived; group "5★
  Service Rating" is a service claim).
- From price: ₦98,175/night (LagosMove dated snapshot checked 6 Dec 2026
  for 7–8 Dec 2026 — indicative, not a fixed tariff).
- Website https://www.gtahotelikeja.com/about · phone +234 809 938 6111 ·
  email reservations.godstouch@gmail.com (official site). Check-in/out
  not confirmed.
- Facilities: swimming pool and pool bar, gym, restaurant, board room,
  banquet hall, laundry, free parking, free Wi-Fi; apartments with fitted
  kitchens. 41 units.
- Image: official
  https://www.gtahotelikeja.com/_next/image?url=%2FgtaOduduwa%2Fgta-oduduwa-front-view.jpg&w=3840&q=60
  (HTTP 200, image/jpeg), downloaded in-repo (no remotePatterns entry
  needed once hosted in-repo).
- One of three GTA properties — separate from God's Touch RFK (Remi
  Fani-Kayode Street; future candidate) and GTA Hotel Amore (this batch).

#### 23. Vivee Aura Service Apartment — id 1171, HTL-IVGI15, slug `vivee-aura-service-apartment-ikeja`

- Area/address: Orile Oshodi, Ikeja; 10 Eyinogun Street, Orile Oshodi,
  Ikeja, Lagos 102214. Type: Apartment. Stars: 3 (Trip.com classification,
  aggregator-only).
- From price: ₦189,750/night (CrystalBeds nearby-apartments listing;
  Trip.com corroborates address, opened 2025, 3 rooms).
- No official contacts verified — viveeaura.com is an EXPIRED domain, do
  NOT publish it. Check-in/out not confirmed.
- Facilities: restaurant, sauna, free/private parking, terrace, free
  in-room Wi-Fi, private bathroom. No pool; breakfast not provided.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo. Replace at claim
  time.

#### 24. LV-21 Apartments — id 1172, HTL-SABOS8, slug `lv-21-apartments-ajao-estate`

- Area/address: Ajao Estate; 21 Adewunmi Abudu Street, off Osolo Way,
  Ajao Estate, Lagos 100246. Type: Apartment. Stars: not confirmed.
- From price: ₦156,860/night (CrystalBeds nearby-apartments listing;
  operator Airbnb listing + Google Travel corroborate).
- No official contacts verified. Check-in/out not confirmed (flexible
  smart-lock self check-in, no fixed times).
- Facilities: smart-lock self check-in, 24/7 power with backup, high-speed
  Wi-Fi, smart TV (Netflix), air conditioning, fully equipped kitchen,
  work desk, visitor waiting room, daily cleaning, free secured parking.
  No pool confirmed.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo (Airbnb photos
  are not official). Replace at claim time.

#### 25. Sunny Service Apartment — id 1173, HTL-5PQWKS, slug `sunny-service-apartment-abule-egba`

- Area/address: Abule Egba; 6 Victoria Onipede Close, Abule Egba, Lagos
  102213. Type: Apartment. Stars: not confirmed.
- From price: ₦126,500/night (CrystalBeds nearby-apartments listing;
  Google Travel/Booking-derived listing + allvacationrentals corroborate
  address/amenities).
- No official contacts verified. Check-in/out not confirmed.
- Facilities: terrace, balcony, free private parking, free Wi-Fi, air
  conditioning, flat-screen TV, dry cleaning, private entrance, equipped
  kitchen. One 2-bedroom unit, max occupancy 3. No pool confirmed.
- Image: NO OFFICIAL PHOTO — generated stand-in in-repo. Replace at claim
  time.
- Thinnest verification in the batch (single unit, aggregator-only
  sources) — re-check its details at claim time.

## Part C — investigated but held back (renames, substitutions, reserves)

### Hotels held back

- **BeeSprings Hotel, Surulere** (formerly Suru Express Hotel Surulere) —
  still no current naira rate (official site lists rooms without prices;
  aggregators USD-only; only naira figure is June 2023 under the old
  name). Official image ready. Unblock by phoning the hotel. Never list
  Suru Express Surulere and BeeSprings as two properties.
- **The Lilygate Lagos** (Lekki Phase 1) — USD-only rates; naira figures
  found are explicit dollar conversions, not quoted tariffs.
- **The Providence Hotel, Ikeja GRA** — USD-only; only naira figure is a
  2019 penthouse rate. No official website found.
- **Jamacous Luxury Hotel & Suites, Ajah** — no nightly rate in any
  currency; official site firewall-blocked.
- **Joygate Hotel & Suites, Ajao Estate** — no clearly labelled current
  naira rate; address/phone conflicts; official site firewall-blocked.
- **Starfire Hotel (Best Western Starfire), Ikeja GRA** — USD-only current
  prices; stars conflict (3/4/5).
- **House of Splendor, Ikeja GRA** — guide range is not a quoted tariff;
  aggregators USD-only.
- **Mercure The Moorhouse Ikoyi, The Art Hotel Lagos, Pearlwort Alausa,
  Solitude Yaba** — USD-only or no published rate card.
- **Karma Hotel, Apapa** — official site failed to fetch; re-verify.
  Apapa remains uncovered beyond the listed Rockview.
- **Oriki City Hotel, Epe** — no official website/phone/postcode. Epe
  remains uncovered beyond the listed Epe Resort and Spa.
- **Emerald Cove VI, Black Diamond VI** — irreconcilable price conflicts,
  no official websites. **Wingate Signature Ikorodu** — exact address
  unpublished. **Badagry** — no quoted naira rates or official sites.
- **Reserves ready for batch 9** (verified naira rates, minor blockers):
  The GuestHouse Ikoyi (₦190,000 official; price-to-room mapping
  ambiguous — verify, then it can lead), Esporta Suites Ikeja GRA,
  Watercress Hotels Allen, Pearl Wood Ikeja, Temple Cottage VI, The Snug
  Yaba, Opera Classic Suite Festac, Grand Churchill Surulere, City End
  Ikorodu, Cromwell Courtyard Ikeja GRA.
- **Dropped as duplicates:** Westside Beach Resort and Haven Lagos Yaba
  both verify but are already listed (`westside-beach-resort-hotel`,
  `haven-lagos-yaba`). Best Western The Island Hotel VI = listed BWC
  Hotel VI.

### Apartments held back

- **Platinum Nest, Ikoyi** — single source (jollof.com only).
- **The Metropolis Lekki** — nightly rates foreign-currency only; only
  naira figure is a 7-night Christmas total. First candidate to revisit
  if a naira nightly quote appears.
- **Rockwood Homes** — official site publishes no prices.
- **Lexy Integrated, Escalade Homes** — official naira rates but
  single-source, no street address.
- **Paradise Apartments Magodo** — no published rates, single source.
- **De Grandeur Tower Apartment** — still USD-only current pricing; naira
  rates are ~3 years stale.
- **Clayhall by SRS, Ikoyi** (reserve) — address conflict (Temple Road vs
  Olu Holloway Road) and a 20-night minimum makes ₦1,000,000/night a
  long-stay rate. Official image verified.
- **Seattle Residences / Pier Harbour (SRS, VI)** — weak or conflicting
  naira rates, no official quote.
- **Metro Apartments VI** (reserve) — CrystalBeds ₦442,750 is for a
  3-bedroom unit specifically; no property-wide from-price confirmed.
- **The EDEN Lekki, Granary Cubic Ikoyi, Oge Luxury Homes Chevron** —
  CrystalBeds only, no second source.
- **Somerset Suites Ikoyi** — identity confusion with the Surulere
  property of the same name; Ikoyi address unconfirmed.
- **Castle Luxury Shortlet Ogba** — no second source; possible Ibadan
  mis-location.
- **Fraser Suites** — no operating Lagos property (Abuja only).
  **Ocean Parade / 1004 Estate** — individual agent shortlets, no single
  operator or from-price. **Kingsway Tower** — offices, not apartments.

## Part D — open flags (need Joel or the hotel)

1. **Push blocked (same as batches 5–7):** batches 5, 6, 7 and now 8 are
   staged awaiting Joel's go-ahead to process the fresh clone. Push order:
   batch 5 (ids 1079–1100), batch 6 (1101–1123), batch 7 (1124–1148),
   batch 8 (1149–1173). Directory goes 78 → 100 → 123 → 148 → 173.
2. **Database backlog:** migrations 007, 008, 009, 010, 011 and now 012
   will all await manual Supabase SQL Editor runs once pushed (DB still
   35 rows; apply-migrations workflow still not in the repo — PAT lacks
   `workflow` scope — and its SUPABASE_DB_URL secret is not set).
3. **Price re-checks before publishing:** Best Western Plus Ambience
   (₦294,000 official vs $142+ aggregators), Caritas Inn Igbobi (₦40,000
   vs ₦53,900+ official schema), Suru Express Plus Ikorodu (₦27,500 vs
   ₦31,878), Benny (₦34,050 vs ₦37,000 official), Parkview Astoria
   (₦127,504 dated snapshot), Isglo (₦154,963 vs ₦185,000 official),
   God's Touch Signature (₦98,175 dated snapshot), Villa Toscana
   (₦80,500; official rates not branch-labelled).
4. **Address/contact checks:** Isglo street address (Femi Okunnu vs
   Cooper Road); The Colossus email spelling and unverified phones;
   Best Western Plus Ambience phone last digits; Serena phone
   (directory-only); Isglo contacts secondhand via LagosMove; George
   Residence Lekki street address (16B Admiralty Road is directory-only).
5. **Stand-in images to replace at claim time (8):** Villa Toscana, Nigus
   House, The Muse by LVG, The Bryan Residence, La Vintage Apartelle,
   Vivee Aura, LV-21, Sunny Service Apartment. Confirm the George
   Residence Lekki photo shows an apartment unit (shared Lekki page).
6. **Coverage gaps:** Epe and Apapa still uncovered beyond one listed
   property each; Festac gains its second listing (Benny).
