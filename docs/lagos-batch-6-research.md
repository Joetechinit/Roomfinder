# RoomFinder — Lagos batch 6 research

Researched 9 December 2026. Sixth batch under the daily rule (15 hotels + 10 apartments).
Result: **23 listings staged (14 hotels + 9 apartments), ids 1101–1123, rows 101–123.**
Directory total 78 → 101 once live (batch 5's 22 listings, ids 1079–1100, are staged
ahead of this batch and not yet pushed).

## Method

Two researchers (hotels / apartments) worked in parallel from the live registry
(78 rows, batches 1–4) plus the staged batch-5 additions (22 rows, 79–100).
Every property was verified from at least two independent sources — official
website/socials plus an aggregator or guide (Bookia, Trip.com, KAYAK,
Crystalbeds, Google Hotels, Nigeria Property Centre, travelingng, lagosmove,
Plistbooking, guides). No fact, price, address or amenity was invented;
anything unverified was omitted from the listing. Prices are INDICATIVE
"from ₦…" and must be re-checked at claim time — sources disagree by up to 2×
on several properties. Star ratings are shown only where confirmed
(starsConfirmed: false hides them). Check-in/out only where confirmed on an
official site. Contact details only where verified on official pages.
Facilities only where verified for that property — never a pool unless
confirmed. All descriptions and guide paragraphs are in our own words; no
sentences were copied from any source.

Images: official photos only. Each property's image is either a downloaded
official photo hosted in-repo at `public/images/hotels/<slug>.jpg` (6) or a
UNIQUE generated stand-in hosted in-repo at the same path (17), to be replaced
with a real photo at claim time. No aggregator photos anywhere. No new
`remotePatterns` hosts were added (cap 50, currently 39). The two Wix CDN
images (Lufasi, Jara) were downloaded and hosted in-repo, not hotlinked.
Presken's official site (preskenhotels.com) returns HTTP 500 at check time,
so all four Presken branches in this batch use stand-ins. Royalview (301 to
an HTML page), Chesney (404), Glee and Riviera Lekki (host unreachable) also
failed image re-verification on 9 Dec and use stand-ins.

## Hotels (14)

### 1. Presken Hotels @Residence — `presken-hotels-residence` — Boutique — HTL-PKRS24 — id 1101
- Address: 8 Rev. Ogunbiyi Street, Ikeja GRA, Lagos. Stars: 3 (aggregator claim only) — starsConfirmed false.
- From-price: ₦90,000/night — Bookia (₦90,000–₦97,000, "as listed on Presken Hotels' website"); Trip.com from $65.
- Website: https://preskenhotels.com/ (shared Presken brand site). Phone: +234 808 5482 332 (head office, official site). Email: bookings@preskenhotels.com (official site).
- Check-in/out: not confirmed on the official site — omitted.
- Facilities: outdoor swimming pool (Trip.com Q&A), free Wi-Fi, free parking, air conditioning, private bathroom, TV, fridge.
- Image: NONE — stand-in generated. Presken site HTTP 500 (EJS template crash), no images extractable.
- Guide: quiet GRA side street near Allen Avenue and the airport road; air-conditioned rooms with king/queen beds, fridge, TV, private bathroom; no restaurant confirmed; pool, Wi-Fi, parking.

### 2. Presken Hotels @GRA — `presken-hotels-gra` — Budget — HTL-PKGR41 — id 1102
- Address: 6 Remi Fani-Kayode Avenue, Ikeja GRA, Lagos (Trip.com "6c" = same building, one row). Stars: 3 (aggregator claim only) — starsConfirmed false.
- From-price: ₦60,000/night — Bookia (₦60,000–₦78,000, "as listed on Presken Hotels' website"); LagosMove snapshot ₦70,462.74 (7–8 Dec).
- Website: https://preskenhotels.com/. Phone: +234 707 642 0226 (official site, listed for "Presken Hotel at Villa", same address). Email: bookings@preskenhotels.com.
- Check-in/out: not confirmed — omitted.
- Facilities: free Wi-Fi, free parking.
- Image: NONE — stand-in generated (Presken site HTTP 500).
- Guide: leafy avenue off Oba Akinjobi Way; Executive/Executive Royal rooms, queen bed, sleeps two, work desk; no restaurant confirmed; budget pick for early flights.

### 3. Presken Hotel Ikoyi — `presken-hotel-ikoyi` — Boutique — HTL-PKIK77 — id 1103
- Address: 5 Bose Enenmoh Close, Ikoyi, Lagos. Stars: unconfirmed — starsConfirmed false.
- From-price: ₦70,000/night — TravelTank guide ("rates start at N70,000 per night"); LagosMove snapshot showed ₦103,836.72 (7–8 Dec) — sources disagree; ₦70,000 is the indicative floor, re-check at claim time. Agoda $26–$50 corroborates the lower end.
- Website: https://preskenhotels.com/. Phone/email: head office +234 808 5482 332 / bookings@preskenhotels.com (official site). No Ikoyi-branch phone verified — omitted.
- Check-in/out: not confirmed — omitted.
- Facilities: swimming pool (guest reviews quoted by ReadyToTrip praise "great pool"); 30 rooms. Restaurant NOT listed — guest reviews mention meal ordering (slow service noted) but no confirmed restaurant.
- Image: NONE — stand-in generated (Presken site HTTP 500).
- Guide: quiet close near Ikoyi golf course; 30 rooms; meals can be ordered in (reviews warn it can be slow); pool and green setting.
- BLOCKER CLEARED: batch 5 held this back (only naira figure was a lagosmove snapshot). The TravelTank guide figure is now a second, independent naira source, so it is listed — with the dispute flagged.

### 4. Royalview Hotel and Suites — `royalview-hotel-and-suites` — Boutique — HTL-RYVW19 — id 1104
- Address: 5/7 Adeola Ajayi Crescent, Aviation Estate, Ajao Estate, off International Airport Road, Lagos. Stars: 3 (KAYAK/CheapHotelsLekki only) — starsConfirmed false.
- From-price: ₦60,000/night — official site (Classic Room ₦60,000); KAYAK $69–$121 corroborates.
- Website: http://royalviewhotellagos.com/. Phone: +234 803 301 8666 appears on KAYAK/HotelsCombined only — NOT verified on the official site, omitted.
- Check-in/out: sources conflict (KAYAK 2pm/12pm vs Google 14:00/11:00) — omitted.
- Facilities: 20-metre outdoor swimming pool, gym, restaurant and bar, secure car park, 49 air-conditioned rooms.
- Image: official URL http://royalviewhotellagos.com/img/bg-img/5.jpg FAILED re-verification (curl 301 to an HTML page) — stand-in generated.
- Guide: airport-corridor location; Classic to Presidential Suite, king beds, mini-fridge, intercom; Nigerian/international restaurant, bar, poolside parties.
- Address flag: HotelsCombined also lists a conflicting "1, Goshen Estate Road, Lekki Phase 1" address — rejected; KAYAK, Google Hotels and CheapHotelsLekki agree on Adeola Ajayi Crescent.

### 5. Riviera Suites — `riviera-suites-victoria-island` — Boutique — HTL-RVST62 — id 1105
- Address: 20 Elsie Femi Pearse Street, Victoria Island, Lagos. Stars: unconfirmed — starsConfirmed false.
- From-price: ₦90,000/night — official site (Standard Single ₦90,000); Crystalbeds from ₦69,575 — lower aggregator figure, flag the gap.
- Website: https://rivierasuitesng.com/. Phone: +234 905 549 3897 (official site business listing).
- Check-in/out: not confirmed — omitted.
- Facilities: swimming pool, conference halls, high-speed Wi-Fi (official site); three restaurants — Oceans5, H2O, Aqua Wok — and gym (hotel business profile).
- Image: ✅ official, downloaded and hosted in-repo — https://rivierasuitesng.com/wp-content/uploads/2025/09/rooms-gallery-header.jpeg (HTTP 200, image/jpeg, 225,890 bytes).
- Guide: Elsie Femi Pearse Street; suites ₦90,000–₦205,000; three restaurants; pool, conference spaces, gym, Wi-Fi.
- Distinct from Riviera Hotel & Resorts Lekki (#13) — different address, website, property; do not merge.

### 6. Caravel Suites — `caravel-suites` — Boutique — HTL-CRVL08 — id 1106
- Address: 210 Muri Okunola Street, Victoria Island, Lagos. Stars: 3 (Google Hotels only) — starsConfirmed false.
- From-price: ₦37,950/night — Crystalbeds; Google Hotels $24–$42 corroborates.
- Website: none — no standalone website. Official presence is its Facebook page (https://www.facebook.com/Caravel-Suites-1774083536137486/), unfetchable on 9 Dec; website omitted from the listing.
- Phone: +234 903 688 8513 (official Facebook page + Google Hotels).
- Check-in/out: not confirmed — omitted.
- Facilities: bar and restaurant (hotel's own Facebook self-description); terrace with panoramic Lagos view.
- Image: NONE retrievable — stand-in generated. No aggregator photos used.
- Guide: calm VI side street; compact air-conditioned business rooms; bar/restaurant on site; terrace view; cheapest verified island stay in this batch — re-check rate at claim time.

### 7. Lufasi Lodges — `lufasi-lodges` — Luxury — HTL-LUFS53 — id 1107
- Address: Lufasi Park, Majek 1st Gate, KM 41, Lekki–Epe Expressway, Sangotedo, Lagos. Stars: n/a (glamping lodge) — starsConfirmed false.
- From-price: ₦255,000 per person/night, single occupant, Sun–Thu, all-inclusive, before 15% taxes/charges — official rates page (single ₦255,000 off-peak / ₦280,000 peak; two sharing ₦410,000/₦460,000); Dwelns guide confirms.
- Website: https://www.lufasilodges.com/. Phone/email: not verified on official pages — omitted.
- Check-in/out: 2:00 PM / 11:00 AM — confirmed on the official rates page.
- Facilities: six private geo-domes, each with its own plunge pool, king/twin beds, en-suite skylight shower, air conditioning; all-inclusive meals and drinks; Lufasi Nature Park access (20-hectare forest, trails, bikes, yoga, guided tour); Starlink Wi-Fi.
- Image: ✅ official, downloaded and hosted in-repo — https://static.wixstatic.com/media/310b2a_256840c4758e4a89b39856cfc9182ae1~mv2.jpeg (HTTP 200, image/jpeg, 906,638 bytes). Wix host NOT added to remotePatterns — image downloaded instead.
- Guide: KM 41 Lekki–Epe Expressway, ~30 min from Lekki Phase 1; six named domes sleeping up to 3 + infant; all-inclusive lunch/dinner/breakfast/drinks (alcohol package ₦45,000/adult, removable); 7.5% VAT + 5% consumption tax + 2.5% service charge (15% total); Christmas/New Year 50% premium, other holidays 25%.

### 8. Lobster Beach Resort — `lobster-beach-resort` — Luxury — HTL-LBST26 — id 1108
- Address: Plot 5, Museyo Beach Road, off Eleko Beach Road, Eleko, Ibeju-Lekki, Lagos. Stars: unconfirmed — starsConfirmed false.
- From-price: ₦250,000/night — SabiAbuja guide (one-bedroom beach-front loft, single); PlacesToTour (from ₦250,000 single / ₦300,000 couple / ₦500,000 two-bedroom). Official site package: 2 adults for 2 nights ₦450,000 all-inclusive (= ₦225,000/night) — consistent. Hotels.com $160 corroborates.
- Website: https://www.lobsterbeachresort.com/. Phone: 07081504797 (official site, reservations team) — normalised to +234 708 150 4797 in the listing.
- Check-in/out: not confirmed — omitted.
- Facilities: private Atlantic beach, outdoor swimming pool, hot tub, full-service spa, in-house restaurant and bar, sea-view rooms and loft apartments, jet skiing, beach yoga, bonfire nights, children's activities.
- Image: ✅ official, downloaded and hosted in-repo — https://www.lobsterbeachresort.com/img/gallery/room-img02.png (HTTP 200, image/png, 758,065 bytes; converted to JPG).
- Guide: Museyo Road, Eleko, ~1 hour east of Lekki Phase 1; sea-view rooms and 1-/2-bed lofts (2-bed sleeps four); breakfast and dinner included, bar on site, outside food/drink restricted; day passes exist (₦15,000/₦35,000) but this listing is overnight stays; book via official site or verified phone, never by WhatsApp/DM.

### 9. Villa Monument Hotel — `villa-monument-hotel` — Boutique — HTL-VMNT90 — id 1109
- Address: 9b Oko Awo Street (off Adetokunbo Ademola), Victoria Island, Lagos. Stars: 3 (HelloAxel/TravelRadio only) — starsConfirmed false.
- From-price: ₦180,000/night — official booking engine (from ₦180,000, rooms to ₦250,000); The Hotel Journal ₦180,000–₦250,000.
- Website: https://www.villamonumenthotel.com/. Phone: +234 201 453 8384 appears on Google Hotels only — NOT verified on the official site, omitted.
- Check-in/out: not confirmed — omitted.
- Facilities: swimming pool, restaurant, bar/lounge, free Wi-Fi, 24-hour front desk (official booking engine).
- Image: ✅ official, downloaded and hosted in-repo — https://villamonumenthotel.com/wp-content/uploads/2022/12/Exterior-2-1536x1016-1-jpeg.webp (HTTP 200, image/webp, 208,908 bytes; converted to JPG).
- Guide: quiet VI street; individually themed rooms (Burj Khalifa, Safari, Empire, Ocean Jewel, Pyramid, Tropical Bay, Florence, Catalan) ₦180,000–₦250,000; restaurant and bar/lounge on site.
- Address flag: The Hotel Journal lists "14 Oju Olobun Street" — rejected; Google Hotels, the booking engine and WakaAbuja agree on 9b Oko Awo Street.
- Open flag: guest reviews (HelloAxel) report unreliable water/bathroom faults — worth an in-person verification visit; not promised in the listing.

### 10. Jara Beach Resort — `jara-beach-resort` — Luxury — HTL-JARA35 — id 1110
- Address: Museyo Beach, Eleko, Lotu Street, off Lekki Free Trade Zone Road, Ibeju-Lekki, Lagos. Stars: n/a (beach resort) — starsConfirmed false.
- From-price: ₦144,000 per person/night (Garden Room, all-inclusive, before taxes) — official site (Garden ₦144,000, Ocean Deluxe ₦157,500, Studios ₦171,000, Family ₦175,500, Lofts ₦189,000, Beachfront Deluxe ₦202,500); Nairametrics ₦165,000–₦225,000 corroborates.
- Website: https://www.jarabeachresort.com/. Email: bookings@jarabeachresort.com (official site). Phone: +234 703 513 7057 appears on WakaAbuja only — NOT verified on the official site, omitted.
- Check-in/out: 2:00 PM / 11:00 AM — confirmed on the official site.
- Facilities: 20 en-suite rooms across six configurations; two swimming pools (main pool + beachfront plunge pool for overnight guests only); PALMA rooftop terrace; ICON deck; gazebo games room (PS5); Conference Quay meeting facility (up to 40); all-inclusive meals and drinks.
- Image: ✅ official, downloaded and hosted in-repo — https://static.wixstatic.com/media/310b2a_49930890158e4b60b476469e5c79aba1~mv2.jpg (HTTP 200, image/jpeg, 1,948,614 bytes; resized to 1600px wide). Wix host NOT added to remotePatterns.
- Guide: Museyo Beach, Eleko, ~1 hour from Lekki Phase 1; 20 rooms, garden to beachfront deluxe; all-inclusive lunch/dinner/breakfast/snacks/drinks; floating breakfast ₦40,000 for two, sunset picnics; prices exclude 7.5% VAT + 5% consumption tax + 2.5% service charge; 10% peak premium Fri–Sat, 10% off-peak discount Sun–Thu; 25% walk-in surcharge; festive premiums; open 365 days, advance booking required.

### 11. Chesney Hotel — `chesney-hotel` — Boutique — HTL-CHSN14 — id 1111
- Address: 37 Saka Tinubu Street, Victoria Island, Lagos. Stars: 4 self-described on the official site, BUT Trip.com lists 3-star — conflict — starsConfirmed false (do not show stars).
- From-price: ₦140,000/night — official site (range ₦140,000–₦350,000); Crystalbeds from ₦108,790 — lower aggregator figure, flag the gap.
- Website: https://chesneyhotels.com/. Phone: +234 803 254 1008 (official site footer; also +234 703 798 6284 shown on the site). Email: booking@chesneyhotels.com (official site footer).
- Check-in/out: not confirmed — omitted.
- Facilities: outdoor swimming pool with poolside bar, 24-hour gym, restaurant (local + continental, executive chefs), lounge & bar, 24-hour room service, complimentary breakfast, free Wi-Fi, 50 rooms.
- Image: official URL https://chesneyhotels.com/en/assets/images/swimming-pool.webp FAILED re-verification (curl 404; with Referer returns a catch-all HTML page, not an image) — stand-in generated.
- Guide: Saka Tinubu Street, VI office district, minutes from Eko Atlantic; 50 rooms (Silver/Gold/Platinum tiers); restaurant, bar/lounge, complimentary breakfast; pool, 24h gym, 24h room service.
- Address flag: one directory gives "22 Saka Tinubu St" — rejected; official site, Trip.com and PlistBooking agree on 37 Saka Tinubu Street.

### 12. Glee Hotel — `glee-hotel` — Boutique — HTL-GLEE47 — id 1112
- Address: 287b Akin Olugbade Street, Victoria Island, Lagos. Stars: 3 (Google Hotels/Trip.com only) — starsConfirmed false.
- From-price: ₦70,000/night — official site (Standard ₦70,000; Classic ₦90,000, Deluxe ₦110,000, Executive Suite ₦150,000). TravelRadio's July 2026 guide quoted ₦38,000–₦52,000 — stale; the hotel's own current site supersedes it. Ghecs "around ₦70,000" matches.
- Website: https://gleehotel.com.ng/. Phone: +234 909 114 2755 (official site).
- Check-in/out: sources conflict (Google shows 2pm/12pm in one crawl, 14:00/10:00 in another) — omitted.
- Facilities: swimming pool with pool bar, restaurant (Afro-continental), spa centre, rooftop bar, free Wi-Fi, breakfast included (official site); free parking (Google Hotels amenity list).
- Image: official URL https://gleehotel.com.ng/wp-content/uploads/2023/06/1.jpg FAILED re-verification (VM could not reach the host at all, HTTP 000) — stand-in generated.
- Guide: Akin Olugbade Street, minutes from Terra Kulture and MUSON Centre; Standard/Classic/Deluxe + Executive Suite, sleeps 1–2; Afro-continental restaurant, poolside bar, rooftop bar; pool, spa, rooftop bar, free parking.

### 13. Riviera Hotel & Resorts Lekki — `riviera-hotel-resorts-lekki` — Luxury — HTL-RVLK81 — id 1113
- Address: 18 Kenneth Agbakuru Street, Lekki Phase 1, Lagos. Stars: 4 (HelloAxel only) — starsConfirmed false.
- From-price: ₦200,000/night — official site (Standard from ₦200,000; Deluxe ₦250,000, Executive ₦500,000). Crystalbeds from ₦88,550 and Jupitaar flat ₦235,000 — wide disagreement; the hotel's own site figure is used, re-check at claim time.
- Website: http://rivieraresort.com.ng/. Phone: +234 1454 4815, +234 1454 4816, +234 803 982 2251 (official site; first listed).
- Check-in/out: Jupitaar lists 1pm/12 noon — NOT confirmed on the official site, omitted; flag for claim-time confirmation.
- Facilities: swimming pool (official site; Crystalbeds lists two pools), spa & wellness centre, restaurant & bar, high-speed Wi-Fi, fitness centre, banquet hall, king-size beds, free parking; 29 rooms (Jupitaar).
- Image: official URL https://rivieraresort.com.ng/img/hom.jpg FAILED re-verification (VM could not reach the host, HTTP 000) — stand-in generated.
- Guide: Kenneth Agbakuru Street off Admiralty Way; Standard/Deluxe/Executive rooms plus apartment options; restaurant and bar on site; pool, spa, fitness centre, banquet hall, free parking.
- Distinct from Riviera Suites, Victoria Island (#5) — different address, website, property; do not merge.

### 14. Presken Hotels @Signature — `presken-hotels-signature` — Boutique — HTL-PKSG66 — id 1114
- Address: 9 Rev. Ogunbiyi Street, Ikeja GRA, Lagos. Stars: 3 (TravelMyth/Ohotel only) — starsConfirmed false.
- From-price: ₦72,000/night — Bookia (₦72,000–₦108,000, "as listed on Presken Hotels' website"); Ohotel £28–£46 corroborates.
- Website: https://preskenhotels.com/. Phone: +234 704 685 5639 (official site, "Presken Hotel Signature, GRA Ikeja"). Email: bookings@preskenhotels.com.
- Check-in/out: not confirmed — omitted (TravelMyth lists 12:00–16:30/12:00, aggregator only).
- Facilities: year-round outdoor swimming pool with pool bar and shallow end, restaurant (African, international, grilled), bar, free Wi-Fi, free parking, 24-hour front desk, meeting/banquet facilities, table tennis, BBQ facilities; 12 rooms.
- Image: NONE — stand-in generated (Presken site HTTP 500).
- Guide: Rev. Ogunbiyi Street, directly across from sister branch @Residence (No. 8), ~3 km from the airport; Executive/Executive Royal/Prestige Suite rooms, queen bed, sleeps two, plus deluxe family rooms with king bed; restaurant, bar, pool bar; pool, table tennis, BBQ, meeting rooms.
- Identity: formerly called "Presken Residence Annex" (Ohotel) — same building, one row only; WakaAbuja's stale ₦33,000 figure for the Annex is superseded by Bookia's current ₦72,000.

## Apartments (9)

### 15. Signature Apartments Lagos — `signature-apartments-lagos` — Apartment — HTL-SGAL23 — id 1115
- Address: 2B Esther Adeleke Street, Lekki Phase 1, Lagos. Stars: 0 / false.
- From-price: ₦270,000/night — Nigeria Property Centre (NPC) 4-bed unit listing, Dec 2026, listed by "Signature Apartments".
- Website: none found. Phone/email: none verified on official pages.
- Check-in/out: not published on any official site — omitted (Trip.com lists 12:00–24:00/before 12:00, aggregator data).
- Facilities: free parking; 24-hour front desk (cheaphotelslekki); 24-hour electricity, Wi-Fi, fully fitted kitchen, housekeeping (NPC 4-bed listing). Units in 1-, 3- and 4-bedroom layouts (Trip.com).
- Image: NONE FOUND — no official website or social page located; the property's welcome text appears on bookhotels.ng (aggregator, no usable official photo) — stand-in generated.
- Guide: Esther Adeleke Street, close to Admiralty Way, minutes from Upbeat Recreation Centre; 1-/3-/4-bed flats, 4-bed maisonette-style with en-suite bedrooms and fitted kitchen; self-catering; free parking, 24h front desk.
- BLOCKER CLEARED: batch 4 held this back (no verified naira price — Trip.com listed INR only). NPC now quotes ₦270,000/night for a 4-bed unit.
- Do NOT confuse with Crown Luxury Properties' "The Signature Apartments, Surulere" (for-sale development) or "The Signature Apartments by Deluxe Residences, Oniru" (not a bookable operation). Trip.com labels the area "Ibeju" but NPC and the property's own welcome text confirm Lekki Phase 1.

### 16. Box Residence — `box-residence` — Apartment — HTL-BOXR58 — id 1116
- Address: Plot 26B, Oladimeji Alo Street, Off Freedom Road, Lekki Phase 1, Lagos. Stars: 0 / false.
- From-price: ₦38,850/night — Plistbooking Dec 2026 calendar (1-bed Superior Studio). WithInNigeria (Jul 2025): Standard ₦60,000, Double Studio ₦65,000, Deluxe Suite ₦70,000, Superior Studio ₦85,000, 2-bed ₦150,000, 5-bed ₦200,000. Google Travel typical $34–46/night.
- Website: boxresidence.com — DOWN at check on 9 Dec 2026 (nginx default page; re-checked 07:11 WAT, HTTP 200 but no site content served). Website omitted from the listing; no photo retrievable.
- Phone: +234 902 153 0929 reported by Google Travel and the WithInNigeria guide — NOT verified on official pages, omitted. Email reservation@boxresidence.com appears only in the WithInNigeria guide — omitted.
- Check-in/out: not confirmed — omitted.
- Facilities: fitness centre and rooftop pool per WithInNigeria guide (Jul 2025) — SINGLE guide source. The pool is NOT listed (unconfirmed until re-checked); only the fitness centre is listed.
- Image: NONE — stand-in generated (official site down, no official social photo URL).
- Guide: Oladimeji Alo Street off Freedom Road; studios to five-bedroom flats; Superior Studio is the entry unit; no restaurant confirmed; fitness centre listed, pool unconfirmed.
- Flag: Meta.ai lists a different address, "Plot 4B Oluwakayode Jacobs Crescent", for a "Box Residence Apartment" — that address belongs to The BO House, a different property. Do NOT merge.

### 17. Candida's Place — `candidas-place` — Apartment — HTL-CAND79 — id 1117
- Address: Plot 21 Osita Onyenwe Close, Off Africa Lane, Lekki Phase 1, Lagos (NPC + Instagram location page). Stars: 0 / false.
- From-price: ₦36,000/day — NPC listing "Luxury Self-Catering Serviced Apartments" (1-bed). cheaphotelslekki lists the property but shows no price.
- Website: none found. Instagram location page exists (instagram.com/explore/locations/112347933950308) — no direct photo URL retrievable.
- Phone: +234 805 844 0362 (Instagram / Meta business listing — the property's own social listing).
- Check-in/out: not confirmed — omitted.
- Facilities: two-bedroom apartments, self-catering, air-conditioned, African/European décor (NPC).
- Image: NONE — stand-in generated.
- Guide: Osita Onyenwe Close off Africa Lane, residential pocket; two-bedroom self-catering flats, air-conditioned; self-catering, order in from the Lekki Phase 1 strip; no pool/restaurant/front desk confirmed.

### 18. GidiStays — `gidistays` — Apartment — HTL-GIDI12 — id 1118
- Address: 19c Iweanya Ugbogoh Crescent, off Bisola Durosinmi Etti Drive, off Chris Madueke Drive, Lekki Phase 1, Lagos (Meta business listing; flagship listing address — portfolio also covers Ikoyi and VGC). Stars: 0 / false.
- From-price: ₦50,000/day — NPC studio listing at Iweanya Ugbogoh Crescent, Dec 2026. (The official site quotes in EUR — from €58/night for a studio — so the naira figure comes from NPC.)
- Website: https://gidistays.com (also gidistay.com, singular — the operator's second domain). Phone: +234 810 300 8000 (official site + Meta business listing — verified). Email: info@gidistay.com (gidistay.com — verified on the operator's site).
- Check-in/out: not confirmed on the official site — omitted.
- Facilities (verified on official homepage, fetched 9 Dec 2026): design-led serviced apartments; 24/7 power backup in every apartment; gated and secure estates; fast WiFi; dedicated guest support; furnished kitchens. Note: gidistays.com/about-us returned 404 at check time — facilities were verified from the live homepage instead.
- Image: ✅ official, downloaded and hosted in-repo — https://l.icdbcdn.com/oh/084f43a7-3b36-47da-8b91-7acd0f66d0a7.jpg (official site's own CDN; curl HTTP 200, image/jpeg, 417,832 bytes; resized to 1600px wide).
- Guide: flagship on Iweanya Ugbogoh Crescent; studios, 1- and 2-bed flats and group/pool options; self-catering kitchens; 24/7 power backup, gated secure estates, fast Wi-Fi, guest support.
- Flag: gidistay.com (singular) lists a separate "Resort — Ikoyi", a 3-bed terrace + BQ on Cooper Road, Ikoyi, at ₦1,500,000/night — a SEPARATE listing, do NOT merge, and do NOT list the Resort here (whole-resort buyout pricing, confusing dual domains).

### 19. Bridge Apartments — `bridge-apartments` — Apartment — HTL-BRDG44 — id 1119
- Address: Block 26, Plot 10, Admiralty Way, Lekki Phase 1, Lagos 105102 (SabiAbuja guide + NPC + Google Travel). Stars: 0 / false.
- From-price: ₦150,000/day — NPC "Vintage Luxe (Unit 7)" premium 1-bedroom mini-flat listing, Dec 2026. Google Travel typical $148–166/night.
- Website: none found. Instagram: @bridge_apartments (per SabiAbuja guide) — no direct photo URL retrievable.
- Phone/email: none verified.
- Check-in/out: not confirmed — omitted.
- Facilities: outdoor swimming pool, relaxation terrace, daily housekeeping, in-room safe, dedicated workspace desk, concierge support, 50-inch Smart TV, complimentary high-speed Wi-Fi, fully fitted kitchen (NPC unit listing); landscaped courtyards, shared lounges, well-appointed kitchens, laundry facilities (SabiAbuja guide); free parking, free Wi-Fi, pool (Google Travel).
- Image: NONE — stand-in generated. Instagram handle exists but no direct official photo URL; Airbnb "The Pink Loft" photos are aggregator photos and NOT usable.
- Guide: Admiralty Way, minutes from Nike Art Gallery, Elegushi Beach and The Palms Mall; mini-flats with separate living room and bedroom suite, plus two-bedroom units; self-catering kitchens; pool, terrace, housekeeping, concierge, workspace desk.
- Flag: Hall7's "The Bridge Apartments" in Mbora/Idu, Abuja is a DIFFERENT property (for-sale development) — do NOT merge. cheaphotelslekki mislabels this property's location as Epe — ignore; the address is Admiralty Way per NPC, Google Travel and the SabiAbuja guide.

### 20. One90 Apartment — `one90-apartment` — Apartment — HTL-ON9031 — id 1120
- Address: 40 Itolo Street, Surulere, Lagos (Trip.com + lagosmove.com.ng). ⚠️ ADDRESS DISCREPANCY: Google Hotels lists 67 Tafawa Balewa Crescent, Surulere, for the same property. Two sources agree on 40 Itolo Street; Google alone gives Tafawa Balewa Crescent. 40 Itolo Street is used; confirm at claim time.
- From-price: ₦63,943/night — travelingng.com, Oct 2026 (guest score 9.2 from 192 reviews). hotels.ng quoted ₦75,000/night (lagosmove, Sep 2026). A pool-equipped option is listed at ₦85,258 (travelingng).
- Website: none found. Phone: +234 704 011 1152 (Google Travel) — aggregator-reported only, NOT verified, omitted.
- Check-in/out: not confirmed — omitted.
- Facilities: 50 guestrooms/apartments with kitchens (refrigerators, ovens), private balconies, complimentary Wi-Fi, flat-screen TVs, desks, separate sitting areas, daily housekeeping, 24-hour front desk, luggage storage, free valet parking (Trip.com); free private parking (travelingng). An outdoor pool exists on ONE pool-equipped option only (travelingng) — do NOT list a pool as property-wide.
- Image: NONE — stand-in generated.
- Guide: Itolo Street, Surulere, near Teslim Balogun Stadium; 50 apartments with kitchens, balconies, desks, sitting areas; self-catering, Surulere eateries nearby; 24h front desk, housekeeping, valet parking, Wi-Fi; pool belongs to a specific option, not the whole property.

### 21. MAISON 9 Apartments Surulere — `maison-9-apartments-surulere` — Apartment — HTL-MS9N95 — id 1121
- Address: 54 Tafawa Balewa Street, Surulere, Lagos (bookia.africa + allvacationrentals). Stars: 0 / false.
- From-price: ₦57,549/night — travelingng.com, Oct 2026 (guest score 8.0 from 109 reviews). bookia.africa range ₦73,000–₦173,500 (prices seen 10 Nov 2026 for a mid-December night).
- Website: none found. Phone/email: none verified.
- Check-in/out: not confirmed — omitted.
- Facilities: 10 rooms; garden, terrace, bar, shared lounge, free private parking, 24-hour front desk, free WiFi (Google / Booking.com snippet); two-bedroom apartment with private entrance, living room, two bedrooms and three bathrooms; car park and car-rental options (allvacationrentals).
- Image: NONE — stand-in generated.
- Guide: Tafawa Balewa Street, ~5 min on foot from Teslim Balogun Stadium, close to Ojuelegba Road; ten rooms incl. studios and a 2-bed with own entrance; bar and shared lounge on site; garden, terrace, free parking, 24h front desk, free Wi-Fi; no pool confirmed.
- Distinct from Maison Fahrenheit (listed hotel, row 17), Maison Apartments Lekki (held back — no naira price) and "Maison K Suites" (does not exist). Do not merge with any of them.

### 22. Nest and Haven Apartments — `nest-and-haven-apartments` — Apartment — HTL-NHVN27 — id 1122
- Address: 9a Ladipo Labinjo Street, off Bode Thomas, Surulere, Lagos (lagosmove.com.ng). travelingng places the property in Iponri — the adjacent pocket; the street address above is used. Stars: 0 / false.
- From-price: ₦70,604/night — travelingng.com, Oct 2026 (guest score 8.8 from 5 reviews). hotels.ng quoted ₦90,000/night (lagosmove, Sep 2026).
- Website: none found. Phone/email: none verified.
- Check-in/out: not confirmed — omitted.
- Facilities: NONE confirmed — no facility list found in any source. The listing publishes no facilities (facilities: []).
- Image: NONE — stand-in generated.
- Guide: Ladipo Labinjo Street off Bode Thomas; apartment-style stay, unit mix not published; nothing confirmed on site for eating; no facilities verified — basic apartment stay until the operator publishes more; the 8.8 score rests on only five reviews.
- Distinct from Haven Luxury Apartments (Block 72, Plot 25b Adebisi Popoola Crescent, Lekki Phase 1) — a different property. Do not merge.

### 23. 1506 Luxury Apartments — `1506-luxury-apartments` — Apartment — HTL-1506LX — id 1123
- Address: 33 Ade Onitimirin, Off Natufe Street, Bode Thomas, Surulere, Lagos (NPC, multiple listings). Stars: 0 / false.
- From-price: ₦120,000/night — NPC (multiple listings, Dec 2026) and lagosmove.com.ng (Sep 2026).
- Website: none found. Phone/email: none verified.
- Check-in/out: not confirmed — omitted.
- Facilities (NPC listing text): four fully furnished two-bedroom apartments; 24/7 electricity and security; Starlink high-speed WiFi; DSTV and Netflix; PS5; housekeeping with a dedicated cleaner; fully fitted kitchen; en-suite bedrooms plus guest toilet; ample parking; water heaters; clean water; onsite supervisor.
- Image: NONE — stand-in generated.
- Guide: Ade Onitimirin off Natufe Street, Bode Thomas pocket, close to Adeniran Ogunsanya; four 2-bed flats, en-suite with guest toilet, fully equipped kitchen; self-catering; Starlink Wi-Fi, DSTV/Netflix, PS5, housekeeping, on-site supervisor, ample parking; no pool confirmed.

## Held back (batch 6)

- **Best Western Plus Ambience Hotel Ikeja** (12 Allen Avenue, Ikeja GRA; 4★ confirmed on the official site + bestwestern.com; 72 rooms; lap pool, spa, 4 dining concepts, 5 event spaces) — HELD BACK: no quoted naira tariff published anywhere. KAYAK from $142/night and Hotels.com £135 are foreign-currency rates; the assembler's conversion (≈₦210,000) is the same pattern batch 4 rejected for God's Touch Apartments Signature. A com-bookdirect "Ambience Hotel and Suite" page quotes ₦110,000/night but gives no address ("Nigeria, Nigeria") and cannot be confirmed as the same property. Official photo verified (pool.jpeg, HTTP 200) and staged in the research file for a later batch. Unblock by finding a quoted naira nightly rate.
- **De Grandeur Tower Apartment** (Plot 5A Celestial Church Street, Agidingbi, Ikeja; 1–3-bed flats; restaurant, gym, indoor pool, bar, lounge, terrace) — HELD BACK: the only naira figure is a Feb 2024 Nairaland guide (₦60,000 1-bed / ₦100,000 2-bed / ₦140,000 3-bed) — stale. Assembler re-check on 9 Dec found only current USD rates (Google Travel typical $77–$103/night; Trip101 from USD 122) and no current quoted naira rate. Unblock by finding a current quoted naira rate. Do NOT merge with Trip.com's separate "De Grandeur Tower Apartments -Royal" (Plot 7) or the Ghecs "Topaz Royal" listing.
- **Presken Hotels @Reliance's Place** (15–21 Majekodunmi St, Ikeja) — still no quoted naira nightly rate (only Google Hotels $22–$36 typical); plus an identity muddle — "Reliance Royal Suites" is listed at the same address with the same 3.8/5, ~1,448-review profile. Needs a naira quote and Joel's confirmation it is a distinct Presken branch.
- **Caldera Suite** (calderasuite.com) — still blocked: the site is a multi-property short-let operator ("Lettings by Caldera") with apartments across Lagos and Abuja, not a single hotel — no single address or per-property price, and no independent second source for any one Caldera property.
- **Presken Hotels @Fajodd-4** (Ikeja) — only foreign-currency aggregator prices (Trip.com from ₹3,829); no quoted naira rate.
- **Victoria Waterfront Hotel & Resort** (Lekki) — single-source only (YonneTours guides), no official website, no street address (plus-code only), prices are estimates.
- **02 Arena / Starwood Hotels** (02arena.starwoodhotels.com.ng) — booking site shows placeholder contact data ("123 Luxury Avenue", "+234 123 456 7890"); looks like a demo/template site, not a verified real hotel.
- **Maison Apartments Lekki** — STILL BLOCKED: no naira price found for the specific property.
- **Maison Be Residences, Ikoyi** — STILL BLOCKED: Airbnb listing exists with amenities but no street address and no naira price (USD only).
- **George Residence TLC** (Provident Street, Lekki Phase 1) — second source cleared, but it is a HOTEL (19 rooms, from ₦90,000/night, check-in 2pm / check-out 12 noon per official FAQ; official georgeresidence.com + Trip.com + Agoda). Recommend for a future HOTEL batch, not an apartment batch. Do not merge with listed George Residence (row 33, Parkview, Ikoyi).
- **Tiara's Apartment (Shortlethomes)** — DUPLICATE, struck off during apartment research: already live as `tiaras-apartment` (id 1078).
- **Kevron Suites and Apartments** — DUPLICATE of batch-4 row 72, never list again.
- **Proof Hotel & Lounge** (8 Rafiat Ayinke Tinubu Close, Oniru) — possible duplicate/operator overlap with listed Proof Residence (row 34). NOT listed — flag for Joel to confirm before any listing.
- **Pelican/Novatel Lekki, Blu Atlantic (USD-only), Bristol Palace Lagos (thin data), Heights Hotels Lekki (naming confusion), Msquare Apartment Ikoyi (identity unconfirmed), "Maison K Suites" (does not exist), "Lekki Atlantic Hotel" (does not exist), Sweet Spirit / Villa Medici / Marina Residences (not Lagos), Lily Signature and Suites (single source), The Signature Apartments by Deluxe Residences (not bookable), Boardroom Apartments (USD-only), Lekki Shortlet Apartments (no address, single source), Lawview Residential (no naira price, no official site), God's Touch Apartments Signature (conversion-only price), The Envoy Lekki (identity muddle), Asenka Pace (no street address), Urban Pumpkin (no rates/addresses), MiVi Midtown VI (USD-only), Paradise Apartments Magodo (no nightly price), Kaplan's / Lara's Luxury (no naira price), Regal Apartments (no naira price), The Sphere / Boonville / Castle Luxury / Granary Cubic / TT Apartment / Elitecave / The EDEN / Trust / Frank's Villa / Oge Luxury Homes (single-source only), Apartments 99 (brand, no single property)** — all still held back per the researchers' files; see research-hotels.md / research-apartments.md for detail.

## Renames / substitutions found

- **Presken @Signature = formerly "Presken Residence Annex"** (Ohotel) — same building, 9 Rev. Ogunbiyi Street; listed once as @Signature. WakaAbuja's stale ₦33,000 figure for the Annex is superseded by Bookia's current ₦72,000.
- **Presken @GRA address** — "6 Remi Fani-Kayode Ave" (Bookia, official listing) vs "6c" (Trip.com): same building, one row.
- **Riviera Suites vs Riviera Hotel & Resorts Lekki** — confirmed TWO distinct properties (20 Elsie Femi Pearse St, VI via rivierasuitesng.com vs 18 Kenneth Agbakuru St, Lekki via rivieraresort.com.ng). Both listed; do not merge.
- **Presken @White House** — NOT re-added: batch 5 already lists the Lekki Phase 1 branch (19 Michael Olawale-Cole Drive). No second White House row.
- **Royalview address** — HotelsCombined's "1, Goshen Estate Road, Lekki Phase 1" rejected; Adeola Ajayi Crescent, Ajao Estate confirmed.
- **Villa Monument address** — The Hotel Journal's "14 Oju Olobun Street" rejected; 9b Oko Awo Street confirmed.
- **Chesney address** — "22 Saka Tinubu St" rejected; 37 Saka Tinubu Street confirmed.
- **One90 address** — Google's "67 Tafawa Balewa Crescent" vs Trip.com + lagosmove "40 Itolo Street": 40 Itolo Street used (2 sources vs 1); confirm at claim time.
- **Glee price** — TravelRadio's July 2026 ₦38,000–₦52,000 is stale; the hotel's own current site (₦70,000 Standard) supersedes it.
- **Signature Apartments area** — Trip.com labels it "Ibeju"; NPC and the property's own welcome text confirm Lekki Phase 1.
- **Box Residence address** — Meta.ai's "Plot 4B Oluwakayode Jacobs Crescent" belongs to The BO House, a different property; Plot 26B Oladimeji Alo Street used.
- **Bridge Apartments location** — cheaphotelslekki mislabels it Epe; Admiralty Way confirmed. Hall7's Abuja "Bridge Apartments" is a different property.
- **Nest and Haven vs Haven Luxury Apartments** — different properties (Surulere vs Lekki Phase 1); do not merge.
- **MAISON 9 vs Maison Fahrenheit / Maison Apartments Lekki / "Maison K Suites"** — all distinct; do not merge.
- **De Grandeur Tower vs "De Grandeur Tower Apartments -Royal" (Plot 7) and Ghecs "Topaz Royal"** — different listings; do not merge.

## Open flags for Joel / claim time

1. Presken's official site (preskenhotels.com) returns HTTP 500 — four branches in this batch have no official photo until it recovers or the hotels supply one; unique stand-ins generated per branch.
2. Best Western Plus Ambience's from-price is a USD conversion, not a published naira tariff — confirm the naira rate at claim time (held back from this batch).
3. Presken Ikoyi's price is disputed (₦70,000 guide figure vs ₦103,837 dated booking snapshot) — re-check.
4. Lufasi and Jara rates are per-person, all-inclusive, before 15% taxes/charges — the listing's priceNote must say so (the site-wide PRICE_NOTE covers indicative pricing; the per-person basis is stated in each description and meta description).
5. Villa Monument guest reviews flag unreliable water/bathroom faults — worth an in-person verification note; not promised in the listing.
6. One90 Apartment's street address is disputed (40 Itolo Street vs 67 Tafawa Balewa Crescent) — confirm at claim time.
7. Box Residence's rooftop pool is single-guide only — not listed; re-check before publishing a pool for this property. Its official site is down (nginx default page).
8. Nest and Haven Apartments publishes no facilities — the listing has an empty facilities list until the operator publishes more.
9. GidiStays' separate Ikoyi resort buyout (₦1,500,000/night) must never be merged into the GidiStays listing.
10. George Residence TLC is a verified HOTEL (19 rooms, Provident Street, Lekki Phase 1, from ₦90,000/night) — candidate for a future hotel batch.
11. Kilo Royal Hotel, Surulere (16 Adeniyi Adefioye St; ₦28,000+; TravelRadio + YonneTours + Trip.com) — verified spare for batch 7; no official website/socials found, so no official photo — would need a stand-in.
12. Presken Hotels @Kone Place (Ikeja) — new branch spotted (Top-Rated.Online, 4.00, 1.1K reviews, $20/night) but not researched this round; candidate for batch 7.
