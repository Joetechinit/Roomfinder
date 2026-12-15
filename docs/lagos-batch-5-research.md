# RoomFinder — Lagos Batch 5 Research (Daily 25: 14 Hotels + 8 Apartments = 22 listings)

**Date checked:** 8 December 2026
**Purpose:** Fact base for the fifth batch under Joel's standing daily rule (2026-12-05): add 15 hotels + 10 apartments = 25 new property listings every day, Lagos first. Every new listing goes in as an UNCLAIMED directory listing — "Not yet bookable", no booking flow — and becomes bookable only when its owner claims it and the RoomFinder team verifies it in person.
**Status:** RESEARCH + STAGED BUILD (8 Dec 2026). Data entries staged at `~/workspace/goals/roomfinder-hotel-booking-platform/hidden_files/batch5/data-batch5-entries.txt` (ids 1079–1100), inserts in staged `009_batch_5_directory.sql` (run AFTER 001–008). NOT YET PUSHED: the fresh clone failed an execution-risk check this run, so no files inside the clone were edited and no push was made — the batch is fully staged and awaits Joel's go-ahead to process the clone (edit + push via push_roomfinder.py). See STATUS.md in the same folder.

## Why 22, not 25

Three candidates were researched but **held back**:

- **Presken Hotel Ikoyi** (5 Bose Enenmoh Close, Ikoyi) — identity, address, facilities and stars all verify, but the ONLY naira figure is a lagosmove booking-search snapshot (₦103,836.72 for 7–8 Dec 2026). That is the same pattern batch 4 rejected for God's Touch Apartments Signature: a third-party site's displayed conversion of a USD platform rate, not a naira rate quoted by the property or an OTA. Agoda ($26–$50), readytotrip ($91.78–$93.97) and Trip.com (Rs 21,502) are all non-naira. Held back on price alone, same standard as God's Touch. Unblock by finding a quoted naira nightly rate (e.g. a Bookia page — Bookia lists other Presken branches in naira but no Ikoyi page was found).
- **Caldera Suite** (Plot 14, Chief Yesufu Abiodun Oniru Road, Victoria Island) — real, live official site (calderasuite.com) with unit pages, prices from ₦85,000, address, phones and email, and a verified official image. Held back: NO independent second source could be found — the site claims listings on Airbnb, Booking.com, Vrbo and TravelNest, but no Caldera-branded listing was found on any of them in searches on 8 Dec 2026 (only generic Oniru listings). Same bar as batch 3 (Novara/House 4 held back for single-source). Unblock by finding one independent listing or guide that confirms the operation.
- **Kevron Suites and Apartments** — DUPLICATE, not a new property. The apartments researcher listed it as verified, but it is already listed as batch-4 row 72 (slug `kevron-suites-and-apartments`, id 1074). Caught at assembly by the registry/slug check; the duplicate was dropped and the researcher file corrected. No second Kevron row must ever be added.

The batch-4 held-back five were re-checked where possible: **God's Touch Apartments Signature, Signature Apartments Lagos, Maison Apartments Lekki** all STILL blocked (no quoted naira rate; lagosmove/travelingng naira figures are third-party conversions of USD rates — rejected again). **Maison Be Residences, Lawview** were not re-checked; blockers unchanged per batch 4. None of the five was unblocked.

## Method and rules applied

- Every property verified from at least two independent sources (official website/socials + aggregator/guide). Where no official site exists, the listing rests on two independent aggregators/guides and is marked so; where the only second source is the operator's own ads on a second platform (Avinell), it is flagged as weaker.
- All prices are **INDICATIVE** as of 8 Dec 2026 — they change by date, room type and channel, and sources disagree widely. Listings show "from ₦…" with a "prices change — confirm with hotel" note.
- No fact, price, address or amenity was invented. Anything that could not be verified from two sources is marked **unverified**.
- No sentences or descriptions were copied from any source — facts only, in our own words.
- Images: the property's OWN official website or official social pages ONLY. Never aggregator photos. Every downloadable official photo was verified by the assembler with curl/file on 8 Dec 2026 (HTTP 200 + JPEG image bytes) and is staged for in-repo hosting at `public/images/hotels/<slug>.jpg`. Where no official photo could be obtained, a UNIQUE generated stand-in image was made for that property only, staged in the same folder, to be replaced with a real photo at claim time. No new `remotePatterns` hosts were added (Next.js cap 50, currently 39) — see image notes.
- Star ratings only where confirmed. Self-described ratings (hotel's own site only, no independent classification) are NOT displayed. Conflicting ratings are NOT displayed. Stars confirmed true this batch: Presken @Alade (3, Google Hotels + IMPT), Presken @International Airport Road (3, Bookia + Google Hotels + Priceline), Villa Maria Hotel (3, Google Hotels + PilotPlans), Blue Apple Hotel (3, Google Hotels + Traveloka), ibis Lagos Lekki (3, Accor classification per TripAdvisor + Google Hotels), Crystal Court Lekki (3, Google Hotels + TripAdvisor Giata).
- Check-in/out only where confirmed on an official site: Citilodge (2:00 PM / 12:00 PM), Westside (2:00 PM / 12:00 PM), Blue Apple (12:00 PM / 12:00 PM), ibis Lekki (3:00 PM / 11:00 AM, Accor page), 7th Rest (2:00 PM / 11:00 AM). Contact details only where verified on official pages — aggregator-sourced phones are OMITTED from listings (all Presken branches, Villa Maria, Lekki Waterside) and recorded here.
- Duplicate check: none of the 22 names or slugs repeats any batch-1/2/3/4 property, any other batch-5 property, or any retired demo slug. All 22 slugs were grep-checked against data/real-hotels.ts (no collisions) and all 22 hotelIds are new (checked against the 78 existing HTL- codes). The Presken branches stay separate rows; ibis Lekki stays separate from ibis Ikeja and ibis Airport; The George vs George Residence stay distinct.

## Image notes (assembler-verified 8 Dec 2026)

- **Downloaded official photos hosted in-repo (11):** Main Avenue Residence (official site homepage image, 860×324), Emerald Harbour Apartments (official site image, 1079×879), 7th Rest Apartments (official site hero, compressed 2560×1707 → 1600×1066), Presken @Alade (branch's own gallery image — Booking.com-CDN hosted, 400×300, small), Presken @International Airport Road (brand-site pool photo, compressed 2560×2175 → 1600×1359), Presken @White House (brand-site front-office photo, compressed 4032×3024 → 1600×1200; EXIF GPS stripped), Presken @Freedom Way (brand-site room photo, compressed 4000×3000 → 1600×1200, was 7.1 MB), Westside Beach Resort (official-site aerial, 1600×900), Lekki Waterside Hotel (official-site exterior, 852×567), Blue Apple Hotel (official-site dusk exterior, 1920×1280), Carlson Hotel (official-site room photo, compressed 4608×3456 → 1600×1200). All 11 verified as JPEG image bytes. The three Presken brand photos are generic brand photos, NOT branch-specific — flagged per entry; the Alade photo is branch-specific but small.
- **Stand-in images (11, generated, unique per property, staged in-repo):** The Nordic Hotel Lagos (official sites JS-rendered, no image URL retrievable), GrandBee Suites (official-site images are 230×100 px thumbnails), Citilodge Hotel (official photo URL header-verified but the site returns an HTML page to file downloads; no Wayback capture of the image exists), Villa Maria Hotel (no official site/socials), ibis Lagos Lekki (Accor photos JS-loaded), Crystal Court Lekki (no official site; Facebook page photo not retrievable), Haute ApartHotel, The Breeze Apartment, Ikeja Airport View Apartments, Avinell X Cantagali Apartment, Keffi Suite (no official website/socials for any of the five). Each is a distinct photographic stand-in at `/images/hotels/<slug>.jpg`; replace with real photos from the properties at claim time.
- **New `remotePatterns` hosts added (0 this batch):** none — see the batch-4 build fix. All batch-5 photos are hosted in-repo, so the allowlist stays at 39 entries and the build cannot fail on the 50-entry cap.

## Renames and substitutions found during research — read before building

1. **Kevron Suites and Apartments is a DUPLICATE — NOT a new row.** The apartments researcher verified it as a candidate, but it is batch-4 row 72 (slug `kevron-suites-and-apartments`). Dropped at assembly.
2. **Presken White House — branch location question.** This batch lists the Lekki Phase 1 branch (19 Michael Olawale-Cole Drive), corroborated by Bookia, Trip.com and Google Hotels. The batch-3 registry note listed a "White House" among Presken's Ikeja branches. Confirm at verification whether these are the same branch or two branches sharing the name; do NOT add a second White House row without that check.
3. **Presken Hotels @Residence (Ikeja GRA)** — NEW branch found in this round's searches (Rev. Ogunbiyi Street, Ikeja GRA; Bookia from ₦90,000). NOT in this batch — candidate for a later batch. Presken @ G.R.A. Ikeja (6 Remi Fani Kayode Avenue) and Presken @ Reliance's Place (15–21 Majekodunmi Street) also remain later-batch candidates (prices unverified).
4. **Pelican Hotel Lekki — rename chain.** Guest reviews say formerly Bellissimo → Pelican → now Novatel; Trip.com lists Pelican and Novatel separately, Agoda still lists Pelican. Held back (identity muddle + no naira price). Record the Bellissimo → Pelican → Novatel chain.
5. **Blu Atlantic Hotel is the real property behind "Lekki Atlantic Hotel".** No hotel of the exact name "Lekki Atlantic Hotel" was found. Blu Atlantic (7 The Rock Drive, Lekki Phase 1) is held back — USD-only prices.
6. **"Maison K Suites" does not exist** (re-confirmed). The real property is Maison Apartments Lekki, still held back on price.
7. **Proof Hotel & Lounge (8 Rafiat Ayinke Tinubu Close, Oniru)** — possible duplicate/operator overlap with listed Proof Residence (row 34). NOT listed. Flag for Joel to confirm before any listing.
8. **George Residence TLC** (Provident Street, Lekki Phase 1; George Residence's own 19-room hotel) — held back: needs a second independent source and a clear distinction note vs listed George Residence (row 33, Parkview, Ikoyi).
9. **Carlson Hotel is independent** and unrelated to the Radisson/Carlson Rezidor brand.
10. **Bristol Palace Lagos vs Bristol Palace Kano** — the famous Bristol Palace is in Kano (54 Guda Abdullahi Road, Farm Centre), not Lagos. The Lagos listing (59 Mafoluku Road) is thin data with no price — held back.

## Flags that need Joel or the hotel (open items)

- **The Nordic Hotel Lagos — price conflict.** Bookia ₦498,000 (citing the official booking page) vs The Hotel Journal approx ₦250,000–₦350,000. Bookia's figure is used. Star rating conflicts (4★ vs 5) — none shown. Check-in/out not confirmed on the official site.
- **GrandBee Suites — star conflict** (3-star Google/TripAdvisor Giata vs 4-star Expedia/cheaphotelslekki/Travelocity) — none shown. Check-in/out not confirmed and aggregators disagree.
- **Citilodge Hotel — email masked** on the official site, so only the phone is listed. Star conflict (KAYAK 4-star vs affordable-hotels 3-star) — none shown. Official pool image URL returns HTML, not an image — reception photo was the verified one, but it cannot be downloaded (see image notes), so a stand-in is used.
- **Presken @Alade — branch photo is small (400×300)** and CDN-hosted; two other sampled branch-site images 404. Replace with a better official photo at claim time.
- **Presken @International Airport Road — lift flagged.** One guest review notes the lift has been out of service for a while — re-check at claim time.
- **Presken @White House — Wi-Fi free/not-free conflict** (Bookia says free, Google Hotels says not free) — Wi-Fi is not claimed as free. Room count conflicts across Trip.com pages (20/15/13) — no count claimed. Guest reviews complain about slow restaurant service and late breakfast.
- **Presken @Freedom Way — star rating from Google Hotels only** — none shown.
- **Villa Maria Hotel — no official website/email/socials** — phone is aggregator-corroborated only and is not published. Name clash with Italian "Villa Maria" hotels — verify the Lekki address at claim time.
- **Westside Beach Resort & Hotel — weekend rate higher.** Deluxe is ₦85,000 Monday–Thursday and ₦110,000 Friday–Sunday; the listing shows the weekday from-price. Email is a Gmail address (westsidebeach0@gmail.com) per the official site. No star rating found anywhere.
- **Lekki Waterside Hotel — price re-check flag.** The CrystalBeds page was firewall-blocked on re-check, so the from-price stands from the earlier verified read plus Axel's corroborating $52/night.
- **Blue Apple Hotel — room-count conflict** (official site 51, Trip.com 90, readytotrip 10) — official 51 used. No email published — WhatsApp is the booking channel.
- **ibis Lagos Lekki — from-price is derived.** ₦128,000/night comes from a dated weekly naira total (₦895,523 for 24–31 Dec 2026, TheRadar/Booking.com snapshot), not a published nightly tariff — re-check before publishing. Axel lists the hotel as 4-star; the Accor classification used here is 3-star. Web-user ratings on the Accor page are mixed (notably low scores for rooms and Wi-Fi).
- **Crystal Court Lekki — address conflict.** Google Hotels and the official Facebook page say 39 Shakiru Anjorin Street; Plistbooking and IMPT say 3. The 39 figure is used. Pool is listed by Google Hotels and My Guide Nigeria but omitted by Plistbooking — confirm at verification.
- **Carlson Hotel — address conflict.** Official domain page and Google Hotels say 13 Royal Palm Drive; CrystalBeds and Trip.com say Plot 14. The 13 figure is used. Email is listing-sourced, not official-site confirmed — none published. Agoda carries a strongly negative recent guest review (dirty pool, kitchen and power issues) — re-check pool/service at verification.
- **Main Avenue Residence — phone omitted.** The number comes from the Google listing, not the official site. No email found. No check-in/out times published on the official site.
- **Emerald Harbour Apartments — no numbered street address.** The address is the estate name and corridor only — kept on the resort precedent (Inagbe, La Campagne, Whispering Palms were listed the same way). Check-in/out times come from Google Hotels, not the official site — none published. Do not list a pool: nearby Lakowe villa listings with pools are different properties.
- **7th Rest Apartments — December rates higher** than the from-price (₦200,000 2-bed / ₦250,000 3-bed Las Vegas suite). A Google Business entry lists an alternate phone — the official site's number is used.
- **Haute ApartHotel — no official website.** Phone and email come from the property's self-description on an Instagram place page, not an official page — neither is published. The property's own older "from ₦15,000" line is superseded by the Plistbooking December 2026 calendar (₦35,000).
- **The Breeze Apartment — aggregators only.** No official website, phone, email or official photo. Check-in/out times come from Google Hotels, not an official page — none published.
- **Ikeja Airport View Apartments — Bookia only, no official presence.** Price and facts come from Bookia, with Traveloka confirming the property's existence and name. No check-in/out times published. Booking runs through Bookia; guests pay Bookia directly.
- **Avinell X Cantagali Apartment — second source is weaker than ideal.** Both price sources are the operator's own ads (Nigeria Property Centre and Nairaland); the operator's own website has no page for this apartment. Phone and email come from operator listings, not the official site — neither is published. Check-in/out (2 PM / 11 AM) comes from the Nairaland ad, not an official page — none published.
- **Keffi Suite — no house number.** No house number is published by any source, so the address is "off Awolowo Road, Falomo" only — kept because five or more independent agent listings agree on name, area, price band and facilities, and the gap is flagged here rather than hidden. No official website, phone, email or photo exists. "Oak & Ivory" is a unit name inside Keffi Suite, not a separate property — do not list it separately.

---

## PART B — The 22 properties (batch 5)

Suggested slugs are given per property. All prices INDICATIVE, checked 8 Dec 2026.

### Hotels (14)

#### 1. The Nordic Hotel Lagos — `the-nordic-hotel-lagos` — HTL-NRD1C7
- Area: Victoria Island. Address: 258 Kofo Abayomi Street, Victoria Island, Lagos. Stars: 4, starsConfirmed false (Readytotrip 4★ vs refinedboutiquehotels/Booking.com 5). From-price: ₦498,000 (Bookia, quoting the hotel's official booking page, flexible rate with breakfast, seen 10 Nov 2026 for 2–3 Dec; Readytotrip $305.96/night in the same band; The Hotel Journal approx ₦250,000–₦350,000 treated as a guide figure).
- Type: Boutique. Facilities (verified only): Rye Restaurant (seats 60), outdoor swimming pool (green Balinese tiles), gym, meeting venues Helsinki (80), Copenhagen (45), Stockholm boardroom (14), Oslo boardroom (6), 24-hour front desk, free high-speed Wi-Fi, laundry service.
- Phone: +234 909 677 6766; +234 807 589 4266 (official site footer). Email: info@nordichotelsnigeria.com (official site). Website: https://nordichotellagos.com (also nordichotelsnigeria.com). Check-in/out: omit (not confirmed on an official page).
- Image: NO usable official photo — generated stand-in, staged in-repo at /images/hotels/the-nordic-hotel-lagos.jpg. Both official sites are JavaScript-rendered and expose no direct image URL.
- Sources: nordichotelsnigeria.com/about; nordichotellagos.com; Bookia; The Hotel Journal; Readytotrip; Naija Directory.

#### 2. GrandBee Suites — `grandbee-suites` — HTL-GRB337
- Area: Ikeja GRA. Address: 31A Joel Ogunnaike Street, Ikeja GRA, Ikeja, Lagos. Stars: 3, starsConfirmed false (Google Hotels + TripAdvisor Giata 3-star vs Expedia/cheaphotelslekki/Travelocity 4-star). From-price: ₦95,000 (official room page via lagosmove guide 6 Dec 2026: Standard ₦95,000, Deluxe ₦105,000, Executive ₦125,000, Business Suite ₦150,000, Presidential ₦250,000; KAYAK from-$47 and Google Hotels $43–$56 band corroborate).
- Type: Boutique. Facilities (verified only): swimming pool, dining/restaurant, gym, lounge, bar, board room, conference hall, fast Wi-Fi, spa, free parking, 24/7 front desk, room service, airport shuttle (surcharge), laundry service, business centre.
- Phone: +234 817 775 4040; +234 201 448 2370 (official site). Email: info@grandbeesuites.com (official site). Website: https://grandbeesuites.com. Check-in/out: omit (not confirmed on the official site; aggregators disagree).
- Image: NO usable official photo — generated stand-in, staged in-repo at /images/hotels/grandbee-suites.jpg. Official-site images are 230×100 px thumbnails.
- Sources: grandbeesuites.com (official); lagosmove guide (6 Dec 2026); KAYAK; Google Hotels; TripAdvisor (Giata 3-star); iTravel Holidays; Expedia.

#### 3. Citilodge Hotel — `citilodge-hotel` — HTL-CTL0D6
- Area: Lekki Phase 1. Address: 1 Goshen Estate Road, Lekki Phase 1, Lagos. Stars: 4, starsConfirmed false (KAYAK 4-star vs affordable-hotels.com 3-star). From-price: ₦60,000 (official site: Deluxe from ₦60,000, Superior from ₦70,000, Executive from ₦80,000, breakfast for one included; Yonnetours' older "From ₦41,934" superseded; Axel $31–$38 band corroborates).
- Type: Budget. Facilities (verified only): pool terrace, fitness centre, rooftop bar, breakfast room, high-speed Wi-Fi, 24/7 power, air conditioning, cable TV, in-room safe, daily housekeeping.
- Phone: +234 902 045 5554 (official site). Email: masked on the official site — omitted. Website: https://lagos.citilodgehotel.com. Check-in 2:00 PM, check-out 12:00 PM (official site).
- Image: NO downloadable official photo — generated stand-in, staged in-repo at /images/hotels/citilodge-hotel.jpg. The official reception.jpg URL was header-verified (HTTP 200, image/jpeg) but returns an HTML page to file downloads; the pool.jpg URL also returns HTML; no Wayback capture of the image exists.
- Sources: lagos.citilodgehotel.com (official); Yonnetours; Axel; KAYAK; affordable-hotels.com.

#### 4. Presken Hotels @Alade — `presken-hotels-alade` — HTL-PAL4D3
- Area: Ikeja (Alade Avenue, off Obafemi Awolowo Way). Address: 17 Alade Avenue (17a), off Obafemi Awolowo Way, Ikeja, Lagos. Stars: 3, starsConfirmed true (Google Hotels 3-star + IMPT 3-star). From-price: ₦60,000 (Bookia: ₦60,000–₦91,000).
- Type: Boutique. Facilities (verified only): fitness centre, outdoor swimming pool, restaurant, bar, lounge, lift, 24-hour front desk, free on-site parking, free Wi-Fi, family rooms.
- Phone: +234 813 040 4233 (Google/IMPT — NOT official-site confirmed, omitted from listing). Email: bookings@preskenhotels.com (Presken brand site, official). Website: https://preskenhotelsaladeavenue.com (branch site); brand site https://preskenhotels.com. Check-in/out: omit.
- Image (OFFICIAL, DOWNLOADED): branch's own gallery image, https://cf.bstatic.com/xdata/images/hotel/max400/741794494.jpg (Booking.com-CDN hosted, 400×300 px, 26,359 bytes) — staged in-repo at /images/hotels/presken-hotels-alade.jpg. Two other sampled branch-site image URLs 404'd. Fallback brand pool photo: https://preskenhotels.com/assets/img/pool.jpeg.
- Sources: preskenhotelsaladeavenue.com (official branch site); preskenhotels.com (official brand site); Bookia; Google Hotels; IMPT.

#### 5. Presken Hotels @International Airport Road — `presken-hotels-international-airport-road` — HTL-PKAP27
- Area: Ajao Estate, Ikeja (Airport Road). Address: 50 International Airport Road, Ajao Estate, Ikeja, Lagos. Stars: 3, starsConfirmed true (Bookia, Google Hotels and Priceline all 3-star). From-price: ₦93,500 (Bookia: ₦93,500–₦100,500).
- Type: Boutique. Facilities (verified only): outdoor swimming pool, on-site restaurant, two bars/lounges, continental breakfast, shared lounge, 24-hour front desk, free Wi-Fi, free parking, room service, meeting/banquet facilities, fitness centre.
- Phone: +234 704 692 1293 (Google Hotels — NOT official-site confirmed, omitted from listing). Email: bookings@preskenhotels.com (brand site, official). Website: https://preskenhotels.com (brand site; no branch-specific site found). Check-in/out: omit (Google Hotels lists 14:00/12:00, not official).
- Image (OFFICIAL, DOWNLOADED): brand-site pool photo, https://preskenhotels.com/assets/img/pool.jpeg (HTTP 200, image/jpeg, 768,847 bytes) — staged in-repo at /images/hotels/presken-hotels-international-airport-road.jpg. Generic brand photo, NOT branch-specific.
- Sources: Bookia; Priceline; KAYAK; Google Hotels; preskenhotels.com (official brand site).

#### 6. Presken Hotels @White House — `presken-hotels-white-house` — HTL-PKWH18
- Area: Lekki Phase 1. Address: 19 Michael Olawale-Cole Drive, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed false (Google Hotels + affordable-hotels 3-star vs MyTravaly + readytotrip 4-star). From-price: ₦85,000 (Bookia: ₦85,000–₦109,000; MyTravaly ₦90,500 onwards; lagosmove dated snapshot ₦89,476.46 — same band).
- Type: Boutique. Facilities (verified only): year-round outdoor swimming pool, on-site restaurant (African, local and barbecue grill dishes), bar, terrace, complimentary breakfast, free parking, 24-hour front desk, room service, full-service laundry, airport shuttle (extra charge), smoke-free property. Wi-Fi is listed — Bookia says free, Google Hotels says not free, so "free" is NOT claimed.
- Phone: +234 903 469 1958 (Google/IMPT — NOT official-site confirmed, omitted from listing). Email: bookings@preskenhotels.com (brand site, official). Website: https://preskenhotels.com (brand site; no branch-specific site found). Check-in/out: omit.
- Image (OFFICIAL, DOWNLOADED): brand-site front-office photo, https://preskenhotels.com/assets/img/frontoffice.jpg (HTTP 200, image/jpeg, 2,015,061 bytes; compressed to 1600×1200) — staged in-repo at /images/hotels/presken-hotels-white-house.jpg. Generic brand photo, NOT branch-specific.
- Sources: Bookia; Trip.com; Google Hotels; MyTravaly; affordable-hotels.com; lagosmove guide (6 Dec 2026); preskenhotels.com (official brand site).

#### 7. Presken Hotels @Freedom Way — `presken-hotels-freedom-way` — HTL-PKFW55
- Area: Lekki Phase 1. Address: 200 Freedom Way, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed false (Google Hotels 3-star only — no second independent source for the rating). From-price: ₦72,000 (Bookia: ₦72,000–₦132,000, noting prices are as listed on Presken Hotels' website and change by date).
- Type: Boutique. Facilities (verified only): year-round outdoor swimming pool, restaurant (African, seafood and international dishes), bar, 24-hour front desk, room service, free Wi-Fi, free parking, complimentary breakfast, business centre, meeting rooms, full-service laundry.
- Phone: +234 803 927 9540 (Google Hotels — NOT official-site confirmed, omitted from listing). Email: bookings@preskenhotels.com (brand site, official). Website: https://preskenhotels.com (brand site; no branch-specific site found). Check-in/out: omit (Google Hotels lists 1:00 PM / 12:00 PM, not official).
- Image (OFFICIAL, DOWNLOADED): brand-site room photo, https://preskenhotels.com/assets/img/room.jpg (HTTP 200, image/jpeg, 7,126,522 bytes; compressed to 1600×1200) — staged in-repo at /images/hotels/presken-hotels-freedom-way.jpg. Generic brand photo, NOT branch-specific.
- Sources: Bookia; Google Hotels; preskenhotels.com (official brand site).

#### 8. Villa Maria Hotel — `villa-maria-hotel` — HTL-VM8R1A
- Area: Lekki Phase 1. Address: 3 John Chuks Nnadi Drive, off African Lane, off Admiralty Way, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed true (Google Hotels 3-star + PilotPlans 3-star). From-price: ₦69,575 (CrystalBeds: from ₦69,575/night).
- Type: Boutique. Facilities (verified only): outdoor swimming pool, restaurant, bar/lounge, rooftop terrace, free Wi-Fi, free self-parking, 24-hour front desk, conference space, room service, dry cleaning, elevator, wheelchair accessible (including accessible pool, fitness centre and restaurant).
- Phone: +234 805 351 8881 (IMPT and PilotPlans agree — NO official website exists to confirm against, omitted from listing). Email: none found. Website: none found. Check-in/out: omit.
- Image: NO official photo exists — generated stand-in, staged in-repo at /images/hotels/villa-maria-hotel.jpg. No official website or official social pages were found (searches return only the Italian hotels of the same name).
- Sources: CrystalBeds; PilotPlans; Google Hotels; IMPT; EventsNigeria (conference hall listing).

#### 9. Westside Beach Resort & Hotel — `westside-beach-resort-hotel` — HTL-WS1D3B
- Area: Okun Ajah, Lekki. Address: 34 Mopo Akindele Road, Okun Ajah, by Coaster Road, Lekki, Lagos. Stars: none found, starsConfirmed false. From-price: ₦85,000 (official site rooms page: Deluxe ₦85,000 Monday–Thursday, ₦110,000 Friday–Sunday; homepage range ₦110,000–₦200,000 across the six room categories — the listing shows the weekday from-price).
- Type: Boutique. Facilities (verified only): private beach, swimming pool (plus kids' pool), restaurant, rooftop bar, pool bar, beach bar, kids' playground, event centre, secure parking, free Wi-Fi, complimentary breakfast, king-size beds, smart TV, Netflix (selected rooms), cabanas (small/medium/big for hire), horse rides on the beach.
- Phone: +234 912 333 2228 (official site). Email: westsidebeach0@gmail.com (official site — Gmail address). Website: https://westsidebeach.com. Check-in 2:00 PM, check-out 12:00 PM (official site).
- Image (OFFICIAL, DOWNLOADED): https://westsidebeach.com/img/ws/front-view.jpg (HTTP 200, image/jpeg, 220,577 bytes, 1600×900) — staged in-repo at /images/hotels/westside-beach-resort-hotel.jpg. Official-site aerial photo.
- Sources: westsidebeach.com (official — homepage, rooms page, FAQ, blog guides 30 Nov 2026); africabz reviews; My Guide Nigeria; Lagos Metropolitan guide; Trip.com.

#### 10. Lekki Waterside Hotel — `lekki-waterside-hotel` — HTL-LW7T2R
- Area: Lekki Phase 1. Address: 2B Wole Olateju Crescent, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed false (Axel 3-star only). From-price: ₦50,600 (CrystalBeds: from ₦50,600/night; Axel $52/night checked 6 Dec 2026 corroborates the band. Note: the CrystalBeds page was firewall-blocked on re-check 8 Dec 2026, so the price stands from the earlier verified read).
- Type: Boutique. Facilities (verified only): restaurant, 24-hour room service, conference room, free parking. No pool confirmed — do not list one.
- Phone: +234 809 815 6472 (Google — NOT official-site confirmed, omitted from listing). Email: none found on the official site. Website: https://lekkiwatersidehotel.com. Check-in/out: omit.
- Image (OFFICIAL, DOWNLOADED): https://lekkiwatersidehotel.com/wp-content/uploads/2022/11/Hotel-Exterior-iii.jpg (HTTP 200, image/jpeg, 147,312 bytes, 852×567) — staged in-repo at /images/hotels/lekki-waterside-hotel.jpg. Official-site exterior photo.
- Sources: lekkiwatersidehotel.com (official); CrystalBeds; Axel.

#### 11. Blue Apple Hotel — `blue-apple-hotel` — HTL-BAP3L2
- Area: Awoyaya, Ibeju-Lekki. Address: 4 Alh. Raheem Ifayabale Street, opposite Mayfair Garden Estate, Awoyaya, Ibeju-Lekki, Lagos. Stars: 3, starsConfirmed true (Google Hotels 3-star + Traveloka 3.0-star). From-price: ₦60,000 (official site: Premium Deluxe ₦60,000, Business Class ₦70,000, Executive Suite ₦80,000, Diplomatic Suite ₦100,000, taxes included; Plistbooking ₦55,000–₦56,925 Dec 2026 corroborates).
- Type: Boutique. Facilities (verified only): swimming pool (outdoor, with sun terrace), restaurant & bar (Nigerian and continental), fast free Wi-Fi, free secure on-site parking, 24-hour front desk, 24-hour room service, laundry service, airport pick-up (by arrangement), 24-hour security (CCTV), garden & terrace, shared lounge, family rooms.
- Phone: +234 906 600 5928 (official site). Email: none published — bookings go via WhatsApp. Website: https://www.blueapplehotels.com. Check-in from 12:00 PM, check-out by 12:00 PM (official site).
- Image (OFFICIAL, DOWNLOADED): https://www.blueapplehotels.com/assets/hero-DYB-sVcV.jpg (HTTP 200, image/jpeg, 335,350 bytes, 1920×1280) — staged in-repo at /images/hotels/blue-apple-hotel.jpg. Official-site dusk exterior photo.
- Sources: blueapplehotels.com (official); Google Hotels; Traveloka; Plistbooking.

#### 12. ibis Lagos Lekki — `ibis-lagos-lekki` — HTL-IBL3K1
- Area: Lekki Phase 1. Address: Plot 3, Block 94, The Providence Street, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed true (Accor classification per TripAdvisor + Google Hotels 3-star; Axel lists it as 4-star — the Accor 3-star is used). From-price: ₦128,000 — DERIVED: TheRadar (3 Dec 2026, Booking.com snapshot): superior king room ₦895,523/week ≈ ₦128,000/night. USD band $80–$90/night (Travelocity/CheapTickets) corroborates the range. Flagged: derived from a dated weekly total, not a published nightly tariff — re-check at build time.
- Type: Budget. Facilities (verified only): swimming pool, restaurant (Spice It Kitchen — local, Indian and Western dishes, live kitchen, breakfast/lunch/dinner buffets), bar, fitness centre, Wi-Fi, breakfast, meeting rooms, room service, shuttle (additional charge, on call), wheelchair accessible, 100% non-smoking property.
- Phone: +234 201 226 3522 (Accor official page). Email: HB8M1@accor.com (Accor official page). Website: https://all.accor.com/hotel/B8M1. Check-in from 3:00 PM, check-out up to 11:00 AM (Accor official page).
- Image: NO retrievable official photo — generated stand-in, staged in-repo at /images/hotels/ibis-lagos-lekki.jpg. The Accor hotel page's photos are JavaScript-loaded and no direct image URL is retrievable.
- Sources: all.accor.com/hotel/B8M1 (official Accor page, crawled 5 Dec 2026); TheRadar (3 Dec 2026 Booking.com snapshot); Travelocity; CheapTickets; TripAdvisor; Google Hotels. Distinct from ibis Lagos Ikeja and ibis Lagos Airport — never merge.

#### 13. Crystal Court Lekki — `crystal-court-lekki` — HTL-CRY5T1
- Area: Lekki Phase 1. Address: 39 Shakiru Anjorin Street, off Admiralty Road, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed true (Google Hotels 3-star + TripAdvisor Giata 3-star). From-price: ₦100,000 (Plistbooking Dec 2026 calendar: ₦100,000/night; one-bedroom suite ₦103,500; Google Hotels $81–$103/night band corroborates).
- Type: Boutique. Facilities (verified only): restaurant, bar/lounge, fitness facilities, meeting rooms, conference room (20 persons, projector and AV), parking garage, Wi-Fi, laundry and dry cleaning, doorman, car rental, 24-hour electricity, security, mini convenience shop, on-site ATM, 24-hour front desk, luggage storage, free breakfast (Google Hotels). Swimming pool: Google Hotels and My Guide Nigeria both list a pool; Plistbooking's facility list omits it — pool is listed with that caveat.
- Phone: +234 903 667 8629 (Google Hotels and the official Facebook page — the hotel's only official presence). Email: none found. Website: none — official presence is the Facebook page https://www.facebook.com/CrystalCourt.Lekki/ (used as the website link). Check-in/out: omit (Google Hotels lists 14:00/12:00, not official).
- Image: NO retrievable official photo — generated stand-in, staged in-repo at /images/hotels/crystal-court-lekki.jpg. No official website; the official Facebook page exists but no direct image URL is retrievable.
- Sources: Plistbooking; Google Hotels; TripAdvisor (Giata 3-star); Trip.com (23 rooms); My Guide Nigeria; Facebook page (facebook.com/CrystalCourt.Lekki/).

#### 14. Carlson Hotel — `carlson-hotel` — HTL-CARL88
- Area: Ikoyi (Osborne Foreshore Phase II). Address: 13 Royal Palm Drive, Osborne Foreshore Phase II, Ikoyi, Lagos. Stars: 3, starsConfirmed false (Google Hotels 3-star vs Axel 4-star vs Agoda's "4-star gem"). From-price: ₦56,925 (CrystalBeds: from ₦56,925/night; Axel $35–$47/night Nov–Dec 2026 corroborates).
- Type: Boutique. Facilities (verified only): outdoor swimming pool, restaurant (Carlson Restaurant & Bar — traditional African cuisine with a modern twist), bar, spa & wellness centre, fitness centre/gym, free Wi-Fi, free continental breakfast, 24-hour room service (suites), boardroom, banquet hall, elevator, free parking, laundry service.
- Phone: +234 908 830 3344 (Google Hotels and the official domain page — included, flagged: not confirmed in the hotel's own site text). Email: info@carlson-hotel.com (per an omadaily listing — NOT confirmed on the official site, omitted). Website: https://carlson-hotel.com. Check-in/out: omit (Google Hotels 2:00 PM / 12:00 PM vs Agoda "from 6:00 PM" — aggregators conflict).
- Image (OFFICIAL, DOWNLOADED): https://carlson-hotel.com/images/carlson-room-2.jpg (HTTP 200, image/jpeg, 1,889,627 bytes; compressed to 1600×1200) — staged in-repo at /images/hotels/carlson-hotel.jpg. Official-site room photo. (Also verified: spa.jpg; carlson-rest-1.jpg.)
- Sources: carlson-hotel.com (official); CrystalBeds; Google Hotels; Axel; Trip.com (22 rooms, opened 2019, renovated 2024); Travelocity; Agoda. Independent hotel, unrelated to the Radisson/Carlson Rezidor brand.

### Apartments (8)

#### 15. Main Avenue Residence — `main-avenue-residence` — HTL-MA1N4V
- Area: Ajao Estate (Oshodi-Isolo, near the airport). Address: 5 Seriki Abass Crescent, Ajao Estate, Oshodi-Isolo, Lagos 102214. Stars: 0, starsConfirmed false. From-price: ₦150,000 (official site/blog: ₦150,000–₦200,000/night for 2- and 3-bedroom apartments; Nigeria Property Centre: "The Luxe 2 Bedroom Apartment" at ₦150,000/day — matches the low end).
- Type: Apartment. Facilities (verified only): outdoor pool lounge, fitness gym, Avenue Café, wine bar and lounge, restaurant (local and international dishes), 24/7 electricity, secure environment, WiFi; Nigeria Property Centre adds free buffet, private balcony, free WiFi, top-level security; Agoda confirms free Wi-Fi, pool with view, free parking, 24-hour front desk, fitness centre, restaurants, bar, pool (kids).
- Phone: +234 814 609 4601 — via Google listing, NOT confirmed on the official site — omitted from listing. Email: none found. Website: https://www.mainavenueresidence.com/ (official). Check-in/out: omit (not found on the official site).
- Image (OFFICIAL, DOWNLOADED): https://www.mainavenueresidence.com/wp-content/uploads/2026/11/IMG_9081_.jpg (HTTP 200, image/jpeg, 40,976 bytes, 860×324) — staged in-repo at /images/hotels/main-avenue-residence.jpg. Homepage image from the official site.
- Sources: mainavenueresidence.com (official site and blog); Nigeria Property Centre; Google Hotels; Agoda.

#### 16. Emerald Harbour Apartments — `emerald-harbour-apartments` — HTL-EMH4RB
- Area: Lekki (Lakowe). Address: Lakowe Lakes Golf & Country Estate, Lekki–Epe Expressway corridor, Lekki, Lagos — no numbered street address published (see flag). Stars: 0, starsConfirmed false. From-price: ₦250,000 (official site: "From N250,000 per night"; Google Hotels/Travel: 1-bedroom $197–$241/night via Bluepillow — corroborates the same range).
- Type: Apartment. Facilities (verified only): garden, bar, shared lounge, airport pickup on request, in-room massage. No pool confirmed — nearby villa listings are different properties and were not used.
- Phone: +234 706 159 4027 (official site). Email: reservations@emeraldharbourapartments.com (official site). Website: https://emeraldharbourapartments.ng/ (official). Check-in/out: 2:00 PM / 12:00 PM per Google Hotels — NOT on the official site, omitted.
- Image (OFFICIAL, DOWNLOADED): https://emeraldharbourapartments.ng/wp-content/uploads/2026/03/Emerald-Harbour-Apartments-offers-a-perfect-blend-of-comfort-style-and-convenience-in-the-serene-environment-of-Lakowe-Lakes-Golf-Resort-Lagos-1.jpeg (HTTP 200, image/jpeg, 88,198 bytes, 1079×879) — staged in-repo at /images/hotels/emerald-harbour-apartments.jpg. Official-site image.
- Sources: emeraldharbourapartments.ng (official site); Google Hotels/Travel; Airbnb listing ("Lakowe Lakes golf & country estate Lekki (Emerald)"); Africonomy article, 3 Dec 2026 (confirms location, phone, email, in-room massage, airport pickup).

#### 17. 7th Rest Apartments — `7th-rest-apartments` — HTL-7RST99
- Area: Egbeda (Shasha), Alimosho — Mainland Lagos. Address: 2 Akinrele Close, Egbeda (Shasha), Lagos 102213. Stars: 0, starsConfirmed false (cheaphotelslekki.online calls it 3-star; the property itself claims no star rating). From-price: ₦150,000, all fees included (official site: from ₦150,000/night. December rates published on the site: 2-bedroom ₦200,000; 3-bedroom Las Vegas suite ₦250,000).
- Type: Apartment. Facilities (verified only): high-speed Starlink Wi-Fi, 24/7 concierge and front desk, fully equipped kitchens, business centre / private workspaces, SUV Executive Concierge, airport transfers, laundry and dry cleaning, paramedics on call, daily housekeeping, secure card access, cashless payment, in-house restaurant and bar, complimentary breakfast, bottle of wine daily. No pool mentioned anywhere — do not list one.
- Phone: +234 911 922 2222 (official site). Email: info@7threstapartments.com (official site). Website: https://www.7threstapartments.com/ (official); Instagram/Facebook @7threstluxuryapartments. Check-in 2:00 PM, check-out 11:00 AM (official site; 1-hour grace period stated).
- Image (OFFICIAL, DOWNLOADED): https://www.7threstapartments.com/images/home/hero-bg.jpg (HTTP 200, image/jpeg; compressed 2560×1707 → 1600×1066) — staged in-repo at /images/hotels/7th-rest-apartments.jpg. Homepage hero image from the official site.
- Sources: 7threstapartments.com (official site); cheaphotelslekki.online; Traveloka "popular Ikeja apartments" list; Google Business place entry.

#### 18. Haute ApartHotel — `haute-aparthotel` — HTL-HAUT32
- Area: Ikeja. Address: 9 Alade Avenue, Ikeja, Lagos 100282. Stars: 0, starsConfirmed false (readytotrip.com labels it 4-star and an Instagram place page shows a 4.0 review score from 1 review; the property itself claims no star rating). From-price: ₦35,000 (Plistbooking.com Dec 2026 calendar: Standard Room ₦35,000/night; Deluxe Room ₦40,000/night. The property's own self-description (Instagram place page) says "prices are from N15,000 per night negotiable" — older and lower; the Plistbooking December 2026 calendar is the current figure used).
- Type: Apartment. Facilities (verified only): self-catering apartments with kitchens and balconies, lounge and bar, free WiFi, valet parking, continental breakfast daily 7:00–11:00 AM (Google Hotels), 24-hour power (45kva generator), air conditioning, satellite TV / DStv, en-suite bathrooms, on-site dry-cleaning and ironing, ample parking, doorman, non-smoking rooms.
- Phone: +234 808 889 4487 — from the property's own self-description on its Instagram place page (NOT an official page — omitted from listing). Email: hauteaparthotel@gmail.com — same source, omitted. Website: none found. Check-in/out: omit.
- Image: NO official photo — generated stand-in, staged in-repo at /images/hotels/haute-aparthotel.jpg. No official website or official social account with usable photos was found (only an Instagram place/location page, which is not the property's own account).
- Sources: Instagram place page (property's own self-description); Plistbooking.com (Standard and Deluxe room pages, Dec 2026 calendars); Google Hotels/Travel; readytotrip.com; aparthotelshq.com (Ikeja apart-hotels list); Traveloka "popular Ikeja apartments" list.

#### 19. The Breeze Apartment — `the-breeze-apartment` — HTL-BRZ4P7
- Area: Ikeja (Adeniyi Jones). Address: 26 Alhaji Jimoh Street, Adeniyi Jones, Oba Akran, Ikeja, Lagos 100282. Stars: 0, starsConfirmed false (cheaphotelslekki.online calls it 4-star; the property claims no star rating). From-price: ₦113,850 (CrystalBeds: "Starting From ₦113,850 / night"; Google Hotels/Travel shows $179/night for nearby dates — consistent).
- Type: Apartment. Facilities (verified only): 3-bedroom duplex, balcony, exclusive outdoor lounge for guests only, fully fitted kitchen with modern cooking utensils, 24/7 housekeeping, 24/7 power supply, smart TVs in all rooms, WiFi, Netflix, YouTube, premium DStv, 24/7 security personnel, 24/7 CCTV surveillance.
- Phone/email/website: none found. Check-in/out: 4:00 PM / 11:00 AM per Google Hotels — NOT on an official page, omitted.
- Image: NO official photo — generated stand-in, staged in-repo at /images/hotels/the-breeze-apartment.jpg. No official website or official social account found; the only photos sit on aggregator pages.
- Sources: CrystalBeds listing (address, from-price, description); Google Hotels/Travel listing ("Alluring 3 Bedroom Duplex"); cheaphotelslekki.online listing; Traveloka "popular Ikeja apartments" list.

#### 20. Ikeja Airport View Apartments — `ikeja-airport-view-apartments` — HTL-IAV2K8
- Area: Ikeja (off Medical Road, near Computer Village). Address: 6 Olaide Tomori Street, off Medical Road, Ikeja, Lagos. Stars: 0, starsConfirmed false. From-price: ₦72,000 (Bookia: price range ₦72,000–₦114,000 for the property).
- Type: Apartment. Facilities (verified only): rooftop lounge and bar, conference centre (meetings up to 25 people), rooms and apartments with private bathrooms, free airport transfer with Bookia bookings, about 1 km from the local airport and 3 km from the international airport, next to Computer Village.
- Phone/email/website: none found. Check-in/out: not published — Bookia states check-in/out times and house rules are included in the written booking confirmation, so they are omitted here.
- Image: NO official photo — generated stand-in, staged in-repo at /images/hotels/ikeja-airport-view-apartments.jpg. No official website or official social account found.
- Sources: Bookia listing (address, price range, room types, facilities, airport distances, booking terms); Traveloka "popular Ikeja apartments" list (lists "IKEJA AIRPORT VIEW APARTMENT" among Ikeja's most popular apartments).

#### 21. Avinell X Cantagali Apartment — `avinell-x-cantagali-apartment` — HTL-AVN3L1
- Area: Ikoyi (Turnbull Road). Address: 36 Turnbull Road, Ikoyi, Lagos. Stars: 0, starsConfirmed false. From-price: ₦95,000 (Nigeria Property Centre listing, fully furnished 1-bedroom, 36 Turnbull Road: ₦95,000 per day; Nairaland ad, same operator, same address: ₦95,000/night).
- Type: Apartment. Facilities (verified only): fully furnished 1-bedroom apartment, 24-hour uninterrupted power, high-speed Wi-Fi, regular housekeeping, laundry services, 24-hour on-site security, 1 dedicated parking space. No pool, no gym — do not list either.
- Phone: 0704 834 0394 — appears on the operator's Nigeria Property Centre listings; NOT confirmed on the official site — omitted from listing. Email: lease@avinell.com — same provenance, omitted. Website: https://avinell.com/ (operator group site — official, but a corporate real-estate advisory site with no page for this apartment). Check-in/out: not found — omitted (the Nairaland ad says 2 PM / 11 AM, not an official page).
- Image: NO official photo — generated stand-in, staged in-repo at /images/hotels/avinell-x-cantagali-apartment.jpg. The operator's site carries only generic corporate imagery.
- Sources: Nigeria Property Centre (multiple operator listings for this apartment and other Avinell X Cantagali properties, all giving 36 Turnbull Road and ₦95,000); Nairaland ad (same address and price); avinell.com (official operator site — confirms "Avinell × Cantagali, the Group operating business in Lagos"). Flag: both price sources are the operator's own ads, so the second source is weaker than ideal.

#### 22. Keffi Suite — `keffi-suite` — HTL-KFF1S7
- Area: Ikoyi (Falomo). Address: Keffi Suite, off Awolowo Road, Falomo, Ikoyi, Lagos — NO house number published anywhere (see flag). Stars: 0, starsConfirmed false. From-price: ₦175,000 (Nigeria Property Centre agent listings, several independent agents: 1-bedroom ₦175,000–₦180,000/night; December rates quoted higher, ₦210,000–₦340,000 depending on agent and unit; 2-bedroom ₦230,000–₦450,000).
- Type: Apartment. Facilities (verified only): swimming pool, rooftop lounge / terrace, elevator, 24/7 power, 24/7 security, WiFi, Netflix, smart TVs, housekeeping, parking, CCTV, fully equipped kitchen, washing machine. Consistent across five or more independent agent listings.
- Phone/email/website: none found. Check-in/out: not found — omitted.
- Image: NO official photo — generated stand-in, staged in-repo at /images/hotels/keffi-suite.jpg. No official website or official social account found.
- Sources: Nigeria Property Centre — five or more independent agent listings (Halla.ng Services, Novialuxuryhomes, Obi Battalion, Dynastyhomes, J7 Real Estate, Miraomahomes) agreeing on the name, Falomo location, price band and facilities. Flag: no house number is published by any source — the "full street address" rule is not met in the strict sense, but the listing is kept because five-plus independent agents agree on everything else and the gap is flagged here and in the listing guide rather than hidden. "Oak & Ivory" is a unit name inside Keffi Suite, not a separate property.

---

## Candidates held back (do not list)

### Held back this round — new checks

- **Presken Hotel Ikoyi** (5 Bose Enenmoh Close, Ikoyi; 30 rooms; pool, gym, restaurant, bar, garden; 3-star Axel + readytotrip) — held back: the only naira figure is the lagosmove dated snapshot (₦103,836.72, 7–8 Dec 2026) — the same third-party-display pattern batch 4 rejected for God's Touch. Unblock by finding a quoted naira nightly rate.
- **Caldera Suite** (Plot 14, Chief Yesufu Abiodun Oniru Road, Victoria Island; official site calderasuite.com; from ₦85,000; +234 813 537 5750; hello@calderasuite.com) — held back: official site only, no independent second source found (claimed Airbnb/Booking.com/Vrbo/TravelNest listings not found). Unblock by finding one independent listing or guide.
- **Kevron Suites and Apartments** — DUPLICATE of batch-4 row 72, already listed. Never add a second row.
- **Colonades Hotel** (21 Alfred Rewane Road, Ikoyi; 100 rooms; pool + gym) — held back: only naira quote is nigerianprice.com "From ₦81,000", last updated 1 Nov 2023 (stale). Note the spelling "Colonades", not "Colonnade".
- **De Lankaster Hotel & Suites** (9 Africa Lane, Lekki Phase 1; official site delankaster.com; 60 rooms; pool, fitness centre, restaurant) — held back: no naira price found anywhere.
- **Pelican Hotel Lekki** (Chevy View Estate, Chevron Drive, Lekki) — held back: identity muddle (Bellissimo → Pelican → Novatel) + no naira price. Record the rename chain.
- **The Moorhouse Hotel (Mercure The Moorhouse Ikoyi)** (1 Bankole Oki Road, Ikoyi; official site themoorhousehotel.com; 90 rooms; pool, fitness centre, restaurant, wine bar) — held back: only naira quote is ₦56,000 from nigerianprice.com, tracing to the 1 Nov 2023 list (stale); current prices USD-only (~$111–$333).
- **Hotel Medallion** (Plot 61 Babatunde Anjous Avenue, Lekki Phase 1; official site hotelmedallion.com) — held back: USD-only prices; no naira quote.
- **Blu Atlantic Hotel** (7 The Rock Drive, Lekki Phase 1; official site bluatlantichotel.com; 44–48 rooms; spa, bar/restaurant, karaoke; Google says NO pool) — held back: USD-only prices ($67–$110); no naira quote. This is the real property behind "Lekki Atlantic Hotel" — no hotel of that exact name exists.
- **Atlantic Palms Suites** (1 Abolakale Lateef Arikawe Drive, Lekki Peninsula II; 35 rooms; pool, restaurant, bar/lounge, spa) — held back: USD-only prices ($36–$43); no naira quote.
- **Bristol Palace Hotel, Lagos** (59 Mafoluku Road, Lagos) — held back: thin data, no price. The famous Bristol Palace is in Kano, not Lagos.
- **Sweet Spirit Hotel & Suites** — rejected: not a Lagos hotel (Asaba and Port Harcourt).
- **Villa Medici** — rejected: no Lagos match found.
- **Hotel Seventeen** — held back: no Lagos hotel found (only a gym listing).
- **Charlton Hotels** — held back: no verifiable Lagos hotel found.
- **Hotel De Bentley** — held back: identity unclear (two different addresses surface).
- **Proof Hotel & Lounge** (8 Rafiat Ayinke Tinubu Close, Oniru; rooms from ₦95,000 on proofhotels.com) — NOT listed: possible duplicate/operator overlap with listed Proof Residence (row 34). Flag for Joel to confirm.
- **Eastgate Hotel Lekki** (4 Dreamworld Africana Way, Ogombo, Lekki; 57 apartments; restaurant, bar/lounge, business centre) — held back: naira price conflict (CrystalBeds ₦37,950 vs ToHotel ₦74,688; Google Hotels $31–$39 sits between). Re-check and list in a later batch once the price is settled.
- **Residency Hotel Lekki Phase 1** — held back: branch muddle (km 14 Lekki–Epe Expressway, Chevron/Osopa vs 13 Akin Leigh Crescent / 2 Obafemi Anibaba Street) — the two cannot be separated cleanly.
- **George Residence TLC** (Provident Street, Lekki Phase 1; George Residence's own 19-room hotel; from ₦90,000; restaurant, pool, event centre) — held back: needs a second independent source and a clear distinction note vs listed George Residence (row 33, Parkview, Ikoyi).
- **Crownedge Hotel Lagos** (Lekki Phase 1; CrystalBeds from ₦56,925) — held back: address and second source not yet verified.
- **Presken Hotel @ G.R.A. Ikeja** (6 Remi Fani Kayode Avenue, Ikeja GRA) and **Presken @ Reliance's Place** (15–21 Majekodunmi Street, Ikeja) — held back: prices not yet verified. Later-batch candidates.
- **Presken Hotels @Residence** (Rev. Ogunbiyi Street, Ikeja GRA; Bookia from ₦90,000) — found in this round's searches; NOT researched in full — later-batch candidate.
- **Westpark Luxury Apartments, Ikeja** — held back: USD-only prices (US$76–$82/night) and no confirmed street address. Note: Westpark Hotel in Ejigbo/Egbeda is a DIFFERENT property.
- **Carizma Luxury Apartment / Carizma Luxury Hotels & Suites, Ikeja** (43B Babaponmile Street, Idi Mangoro) — held back: USD-only prices ($160/night); the operator also presents itself as a hotel group, so it may belong on the hotels side.
- **Okin Apartment, Ikeja** — held back: INR-only price, no street address.
- **Baai Serviced Apartment, Ikeja** — held back: conflicting addresses, no naira price.
- **Emerald Court (emeraldays.com)** — held back: no address on the official site and no independent second source.
- **Escalade Apartment / Escalade Homes, Lekki** — held back: no street address published and no second source found.
- **Emperor Suites, 18A Jimoh Balogun Street, Ikosi-Ketu** — held back: NO published naira rate anywhere on the site.
- **Paradise Apartments (parapts.com), 22 Ogunnaike Avenue, Magodo** — held back: price range listed only as "$$$" — no naira nightly rate.
- **Lusso Court Shortlet Apartment, 5B Celestial Church Street, Agidingbi, Ikeja** — held back: USD-only prices ($285–$316/night).
- **Jade's Court Apartment, Kwara Street, Osborne Foreshore, Ikoyi** — held back: no naira price, no official site, no current booking listing.
- **Fulham Serviced Apartments (Patrick's Court), Bourdillon, Ikoyi** — held back: single source only (Dwelns blog).
- **Clayhall by SRS, Banana Island** — held back: single source only (Dwelns).
- **Eid Court, 16 Babatunde Jose Street, Victoria Island** — held back: single agent listing only.
- **Opal Suite, Magodo Phase 2** — held back: single NPC listing only.
- **Noah's Court Apartments, 5 Tesmot Close, Lekki Phase 1** — still held back (single-source, no official presence; also held back in batch 4).
- **Staywell Suites** — held back: app-template site with no prices shown.
- **Bourdillon Court, Chevron Drive, Lekki** — an estate, not a single bookable property; The Double H (row 51) already operates units there.
- **Falomo Court / Gerald Court / Turnbull Court** — no distinct bookable property found under these names.
- **Sovereign Serviced Apartments / Deluxe Residences Lekki / Coral Bay Residences / Lekki Pearl Residences / The Address Apartments / Ikoyi Court** — no distinct named bookable operation found.
- **Ocean Parade Towers, Banana Island** — real residential estate, but for sale/rent only — no verified naira nightly shortlet rate.
- **Bluewaters Apartments (Bluewater, Oniru, Victoria Island)** — an estate with many independent agent shortlets; no single operator or official site.
- **Marina Residences** — the Lagos found in search is Lagos, Portugal; no Marina Residences in Lagos, Nigeria.
- **Emperor Court** — actually "Empire Court, Ikoyi" (USD annual rents only, no nightly rate).
- **Msquare Apartment Ikoyi** (4 Ruxton Road, Ikoyi; Bookia from ₦54,000) — held back: the official Msquare site lists six branches and NO Ikoyi/Ruxton Road branch; identity not confirmed on the official site.
- **George Residence locations (Banana Island Road / Parkview / Lekki)** — George Residence is already listed once (row 33); do not add separate location rows.

### Batch-4 held-back five — re-check results, 8 Dec 2026

- **God's Touch Apartments Signature, 75 Oduduwa Crescent, Ikeja GRA** — STAYS HELD BACK. Still no naira rate quoted by the property or an OTA: travelingng shows US$74.45 → ₦99,100 (same third-party conversion batch 4 rejected); lagosmove shows ₦98,175.41 as a "displayed one-night price" — the same conversion pattern, not a quoted rate. Trip.com lists a deposit in NGN (NGN 151,585.83) but that is a deposit, not the nightly rate. Booking.com prices in USD ($60–$85).
- **Signature Apartments Lagos, 2B Esther Adeleke Street, Lekki Phase 1** — STAYS HELD BACK. Trip.com still INR only; cheaphotelslekki.online says prices are set live, check the booking page. No naira price.
- **Maison Apartments Lekki, 6 Fatai Arobieke Street, Lekki Phase 1** — STAYS HELD BACK. No new naira price found in re-check searches. Phone +234 817 987 7754 confirmed on the official site (from batch 4).
- **Maison Be Residences, Ikoyi** — NOT re-checked this round; remains held back from batch 4: no verified street address and USD-only prices ($500/night suites, $1,100/night penthouse).
- **Lawview Residential Services Apartment, Lekki** — NOT re-checked this round; remains held back from batch 4: Agoda/Google Hotels $154/night, no naira price, no official website/socials/phone/email, street address from a single thin aggregator.

---

## Verified count

**22 listings verified for batch 5 (14 hotels + 8 apartments):**

| # | Name | Area | From-price | Image |
|---|------|------|-----------:|-------|
| 1 | The Nordic Hotel Lagos | Victoria Island | ₦498,000 | Stand-in |
| 2 | GrandBee Suites | Ikeja GRA | ₦95,000 | Stand-in |
| 3 | Citilodge Hotel | Lekki Phase 1 | ₦60,000 | Stand-in |
| 4 | Presken Hotels @Alade | Ikeja | ₦60,000 | Official (downloaded) |
| 5 | Presken Hotels @International Airport Road | Ajao Estate | ₦93,500 | Official (downloaded) |
| 6 | Presken Hotels @White House | Lekki Phase 1 | ₦85,000 | Official (downloaded) |
| 7 | Presken Hotels @Freedom Way | Lekki Phase 1 | ₦72,000 | Official (downloaded) |
| 8 | Villa Maria Hotel | Lekki Phase 1 | ₦69,575 | Stand-in |
| 9 | Westside Beach Resort & Hotel | Okun Ajah | ₦85,000 | Official (downloaded) |
| 10 | Lekki Waterside Hotel | Lekki Phase 1 | ₦50,600 | Official (downloaded) |
| 11 | Blue Apple Hotel | Awoyaya | ₦60,000 | Official (downloaded) |
| 12 | ibis Lagos Lekki | Lekki Phase 1 | ₦128,000 | Stand-in |
| 13 | Crystal Court Lekki | Lekki Phase 1 | ₦100,000 | Stand-in |
| 14 | Carlson Hotel | Ikoyi | ₦56,925 | Official (downloaded) |
| 15 | Main Avenue Residence | Ajao Estate | ₦150,000 | Official (downloaded) |
| 16 | Emerald Harbour Apartments | Lekki (Lakowe) | ₦250,000 | Official (downloaded) |
| 17 | 7th Rest Apartments | Egbeda | ₦150,000 | Official (downloaded) |
| 18 | Haute ApartHotel | Ikeja | ₦35,000 | Stand-in |
| 19 | The Breeze Apartment | Ikeja | ₦113,850 | Stand-in |
| 20 | Ikeja Airport View Apartments | Ikeja | ₦72,000 | Stand-in |
| 21 | Avinell X Cantagali Apartment | Ikoyi | ₦95,000 | Stand-in |
| 22 | Keffi Suite | Ikoyi (Falomo) | ₦175,000 | Stand-in |

- **Stars confirmed (true) for 6 of 14 hotels:** Presken @Alade, Presken @International Airport Road, Villa Maria Hotel, Blue Apple Hotel, ibis Lagos Lekki, Crystal Court Lekki.
- **Images:** 11 downloaded official photos + 11 unique generated stand-ins, all staged in-repo at `/images/hotels/<slug>.jpg`. No new `remotePatterns` hosts.
