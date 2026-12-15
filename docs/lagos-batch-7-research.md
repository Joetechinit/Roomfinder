# RoomFinder batch 7 — research (10 Dec 2026)

**Batch:** 7 (seventh batch under the daily rule)
**Researched:** 10 December 2026
**Result:** 25 listings — 15 hotels + 10 apartments, ids 1124–1148, directory total 123 → 148 once batches 5+6+7 are all live. Research doc: `docs/lagos-batch-7-research.md`. Migration: `supabase/migrations/011_batch_7_directory.sql`.

## Part A — method

- Every property was verified from at least two independent sources (official website/socials + an aggregator or guide). No fact, price, address or amenity is invented — anything unverified is marked so and left out of the listing.
- Prices are quoted naira nightly "from" rates. Where sources disagreed, the current booking-platform rate is used as the from-price and the conflict is noted below. USD/GBP-only rates = held back, not listed.
- Star ratings are given only where a source reports them, and **starsConfirmed is false throughout this batch** — every star figure is aggregator-reported only, so the site hides them all. Vintano is disputed (4 vs 5 stars).
- Check-in/out times are stated only where confirmed on an official site: George Residence TLC (official FAQ), Pishon Havilah (official site), George Residence Banana Island (official site), Haven Lagos (official site). Everywhere else they are omitted.
- Phone/email/website only where verified on official pages. Kilo Royal's and Presken @Kone Place's websites are included although both returned HTTP 500 on 10 Dec — they are the hotels' official domains.
- Images: official photos only. 10 downloaded from the properties' own official sites and hosted in-repo at `public/images/hotels/<slug>.jpg`; 15 unique generated stand-ins (one per property, never reused) for properties with no usable official photo. No new `remotePatterns` hosts (cap 50, currently 39). Stand-ins must be replaced with real photos at claim time.
- CrystalBeds shows an identical amenities list and identical house rules on every property page — a site-wide template, not property facts. It was NOT used for any facility or check-in/out in this batch.
- Descriptions and guide paragraphs are written in the assembler's own words. No sentences were copied from any source.
- **Assembly change:** Lifestyle18 (Ikate Elegushi) was struck at assembly — the apartments researcher proposed it as new, but it is already live as `lifestyle18-lekki` (same address, 50 Gbangbala Street). The 10 apartments below are the remaining verified set.

## Part B — the 25 properties (fact base)

### Hotels

#### 1. George Residence TLC — id 1124, HTL-9T44PJ, slug `george-residence-tlc`
- **Type:** Boutique. **Area:** Lekki Phase 1. **Address:** The Providence Street, Lekki Phase 1, Lagos 106104.
- **Stars:** 3 (helloaxel/Axel only — unconfirmed). **From-price:** ₦90,000/night room-only / ₦100,000 with breakfast — official site (homepage, locations page and FAQ agree). Trip.com confirms it as a hotel that opened in 2025.
- **Website:** https://georgeresidence.com/ (Lekki page: https://georgeresidence.com/lekki/). **Phone:** +234 907 788 9944 (Google listing — NOT verified on official pages, omitted). **Email:** not verified.
- **Check-in/out:** 2:00 pm / 12:00 noon — confirmed on official FAQ.
- **Facilities (verified):** restaurant, swimming pool, event centre. **Rooms:** 19 (official site; Trip.com lists 41–44 inconsistently — official 19 used).
- **Image (official, downloaded):** https://georgeresidence.com/wp-content/uploads/2025/08/DSC_7707-HDR-copy-1024x684.webp — HTTP 200, image/webp, verified 10 Dec 2026. Featured image of the official Lekki location page (the Lekki site covers both the hotel and the group's Lekki apartments).
- **Notes:** distinct from the listed George Residence serviced apartments in Parkview, Ikoyi, and from the Lekki apartments at 16B Admiralty Road — a separate hotel property.
- **Sources:** https://georgeresidence.com/lekki/ · https://georgeresidence.com/our-locations/ · https://georgeresidence.com/frequently-asked-questions/ · https://in.trip.com/hotels/lagos-hotel-detail-130861763/george-residence-tlc/

#### 2. Kilo Royal Hotel — id 1125, HTL-0TSGX8, slug `kilo-royal-hotel`
- **Type:** Budget. **Area:** Surulere. **Address:** 16 Adeniyi Adefioye Street, Kilo Bus Stop, Surulere, Lagos 101241.
- **Stars:** 2 (Traveloka). **From-price:** ₦28,000/night — travelradio.live (₦28,000–₦38,000) and yonnetours.com (₦28,000+).
- **Website:** https://kiloroyalhotel.com/ — official site exists but returned HTTP 500 on 10 Dec 2026; no official photo obtainable. **Phone:** +234 810 759 2101 (directory listing only — not verified, omitted). **Email:** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** restaurant, bar/lounge, 24-hour front desk, dry cleaning/laundry, free self parking, designated smoking areas. **Rooms:** 53 (Trip.com).
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in.
- **OPEN FLAG — LASEPA sealing:** NAN reported (15 Jun 2026) that LASEPA sealed Kilo Hotel on Adeniyi Adefioye Street for non-compliance with regulatory directives (noise/air pollution enforcement; 13 establishments sealed that day). No unsealing/reopening notice was found, BUT Trip.com and Agoda still list Kilo Royal Hotel as bookable in Dec 2026. Listed on the strength of the current booking listings, with the sealing flagged here for in-person verification at claim time — confirm the hotel is operating before it goes bookable.
- **Sources:** https://travelradio.live/best-budget-hotels-in-lagos/ · https://yonnetours.com/5-affordable-hotels-in-surulere-lagos/ · https://in.trip.com/hotels/ikeja-hotel-detail-102571777/kilo-royal-hotel/ · https://www.agoda.com/kilo-royal-hotel/hotel/lagos-ng.html · https://nannews.ng/lasepa-seals-13-establishments-over-noise-air-pollution-violations/

#### 3. Presken Hotels @Kone Place — id 1126, HTL-IK28D6, slug `presken-hotels-kone-place`
- **Type:** Boutique. **Area:** Opebi, Ikeja. **Address:** 23 Sogunle Street, off Mobolaji Bank Anthony Way, Opebi, Ikeja 101233.
- **Stars:** not confirmed. **From-price:** ₦54,000/night — Bookia (₦54,000–₦84,000, stated as "as listed on Presken Hotels' website"). Google Hotels shows USD $29–38 (typical $37) as corroboration.
- **Website:** https://preskenhotels.com/ — returned an EJS template error page on 10 Dec (HTTP 500 on re-check the same day); no rates or photos retrievable. **Phone:** +234 810 800 7224 (Google Hotels listing — not verified on official pages, omitted). **Email:** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** none confirmed — room types Executive, Executive Royal and Supreme Royal (Bookia). No pool or gym listed.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in.
- **Notes:** separate property from the staged Presken branches (@Alade, @Airport Road, @White House, @Freedom Way, @Residence, @GRA, @Ikoyi, @Signature) and from Presken @Reliance's Place (held back).
- **Sources:** https://bookia.africa/hotels/lagos/ikeja/presken-hotels-bank-anthony-ikeja/ · Google Hotels entity for PRESKEN HOTELS @KONE · https://www.top-rated.online/countries/Nigeria/cities/Mafoluku+Area/all?intent=stay

#### 4. Benestar Suites — id 1127, HTL-9EP3GV, slug `benestar-suites`
- **Type:** Budget. **Area:** Surulere. **Address:** 34 Tafawa Balewa Crescent, off Adeniran Ogunsanya Street, Surulere, Lagos 101241.
- **Stars:** 3 (Google Hotels; helloaxel "simple 3-star" — unconfirmed). **From-price:** ₦30,000/night — lagosmove.com.ng; yonnetours.com and thetravelhunters.com quote ₦45,000. From-price ₦30,000 used; dispute noted in the listing.
- **Website:** https://benestarsuites.com.ng/ (HTTP 200, 10 Dec 2026). **Phone:** +234 701 457 5375. **Email:** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** restaurant, 24-hour bar, terrace, free Wi-Fi, free parking, room service, dry cleaning/laundry, luggage storage. No pool — not confirmed (an Agoda listing near Domino's mentions a pool for an adjacent property; ambiguous, not listed). **Rooms:** 12 (Trip.com).
- **Image (official, downloaded):** https://benestarsuites.com.ng/boot/img/benebar.jpg — HTTP 200, image/jpeg, verified 10 Dec 2026 (bar photo from official site).
- **Sources:** https://lagosmove.com.ng/hotels-in-surulere-lagos/ · https://yonnetours.com/5-affordable-hotels-in-surulere-lagos/ · https://benestarsuites.com.ng/ · https://helloaxel.com/en/hotels/lagos-nigeria/benestar-suites-1065177/2026-11-26/2026-11-28/2-adults

#### 5. The Safron Hotel Ikeja — id 1128, HTL-Y4AYYU, slug `the-safron-hotel-ikeja`
- **Type:** Luxury. **Area:** Ikeja GRA. **Address:** 57 Joel Ogunnaike Street, GRA Ikeja, Lagos.
- **Stars:** not confirmed (Expedia guest rating 4.5/5 is a guest score, not a star rating). **From-price:** ₦105,000/night — wakaabuja.com budget list; wakaabuja luxury list quotes ₦110,000; travelradio.live gives $135/₦205,000 — a wide spread, noted in the listing for re-check.
- **Website:** https://www.thesafronhotel.com/ (HTTP 200, 10 Dec 2026). **Phone:** +234 906 649 8862. **Email:** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** outdoor pool, gym, full-service spa, 2 restaurants, 2 bars, rooftop terrace, free parking, free Wi-Fi, 24-hour front desk, airport shuttle (USD 40/vehicle), banquet hall. BON Hotels affiliation. **Rooms:** 54; opened 21 May 2021.
- **Image:** NOT VERIFIED — official homepage image paths (e.g. https://www.thesafronhotel.com/wp-content/uploads/2022/05/BON-HOTEL-SAFRON-EXTERIOR17.jpg) return a Cloudflare "One moment, please…" challenge page (HTTP 200, text/html) instead of image bytes, even with a browser user-agent. Unique generated stand-in used. Do not hotlink the URL.
- **Sources:** https://wakaabuja.com/budget-hotels-in-ikeja-gra/ · https://travelradio.live/best-budget-hotels-in-lagos/ · https://www.thesafronhotel.com/ · https://travelingng.com/hotels-in-ikeja/

#### 6. Suru Express Plus GRA Ikeja — id 1129, HTL-1R0UZC, slug `suru-express-plus-gra-ikeja`
- **Type:** Budget. **Area:** Ikeja GRA. **Address:** 49A Joel Ogunnaike Street, GRA Ikeja, Lagos 100271.
- **Stars:** not confirmed. **From-price:** ₦40,000/night — wakaabuja.com and sabiabuja.com both quote ₦40,000.
- **Website:** https://www.suruexpress.com/ (HTTP 200, 10 Dec 2026). **Phone:** +234 703 398 8703 / +234 905 035 8028 (first listed in the data file). **Email:** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** air-conditioning, fridge, internet, reading table, room service, safes, ironing boards. **Rooms:** 32; categories Suite, Deluxe, Standard, Express Gold.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in (the GRA branch page carries no room photos; photos on the Ikorodu branch page depict that branch and must not be reused here).
- **Notes:** distinct from Suru Express Surulere (now BeeSprings Hotel) and Suru Express Plus Ikorodu — three separate properties.
- **Sources:** https://wakaabuja.com/budget-hotels-in-ikeja-gra/ · https://sabiabuja.com/budget-hotels-in-ikeja-gra/ · https://WWW.KAYAK.COM/Lagos-Hotels-Suru-Express-Hotel-Ikeja.3034175.ksp · https://lagosmove.com.ng/top-hotels-in-ikeja-2/

#### 7. Caritas Inn, Yaba — id 1130, HTL-WYOMH4, slug `caritas-inn-yaba`
- **Type:** Budget. **Area:** Yaba (Onike/Sabo). **Address:** 336 Herbert Macaulay Way, Onike, Yaba, Lagos.
- **Stars:** 3 (helloaxel/Axel, IMPT, readytotrip — unconfirmed). **From-price:** ₦52,000/night — Bookia (₦52,000–₦70,000). plistbooking lists Executive Suite at ₦58,000–₦60,030; yonnetours quotes ₦38,000–₦50,000 (older).
- **Website:** http://yaba.caritasinn.com/ (Five Clover Hotel Group property). **Phone:** +234 813 787 3855 / +234 912 264 9648 (directories only — not verified, omitted). **Email:** not verified.
- **Check-in/out:** not confirmed for Yaba. A 2pm/11am pair appears only for "Caritas Inn Igbobi" (Igbobi College Road) — a possible second Caritas branch; NOT attributed to Yaba.
- **Facilities (verified):** restaurant, bar/lounge, free Wi-Fi, concierge, dry cleaning/laundry, 24-hour front desk, desks, electric kettles, rainfall showers. **Rooms:** 52 (Trip.com).
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in (official site is a JavaScript app; no direct image URL extractable).
- **Notes:** Caritas Inn Igbobi is a candidate for a later batch, not merged with Yaba.
- **Sources:** https://bookia.africa/hotels/lagos/yaba-surulere-ilupeju/caritas-inn-yaba/ · https://plistbooking.com/properties/executive-suites-caritas-inn-yaba/ · https://helloaxel.com/en/hotels/lagos-nigeria/caritas-inn-yaba · https://pk.trip.com/hotels/lagos-hotels-list-783/zone118642568/

#### 8. Vintano Hotel — id 1131, HTL-RWGQJ2, slug `vintano-hotel`
- **Type:** Luxury. **Area:** Lekki Phase 1. **Address:** 5 Kayode Animashaun Street, Lekki Phase 1, Lagos 105102.
- **Stars:** 4 — DISPUTED (Trip.com 4-Star Select, readytotrip 4*; Google Hotels and Agoda call it 5-star). Stars 4, confirmed false.
- **From-price:** ₦198,000/night — travelradio.live ($130/₦198,000); corroborated by ToHotel "from 208,333 NGN/night" and travelingng.com "from ₦213,144". sabiabuja.com "from ₦85,000" is an outlier (415 days old) — disregarded.
- **Website:** https://vintanohotel.com/. **Phone:** +234 813 508 3826 (also +234 808 517 4306, +234 813 506 4018, per official site — first listed). **Email:** reservations@vintanohotel.com (official site).
- **Check-in/out:** 14:00 / 12:00 per Google Hotels — NOT confirmed on the official site, omitted.
- **Facilities (verified):** spa, outdoor pool(s), rooftop pool, restaurant, bar, free Wi-Fi, free breakfast, free parking, gym/fitness (Technogym), steam room, banquet hall, rooftop lounge, double-storey loft lounge, private cinema, media corner, 24/7 resident services team. **Rooms:** opened 2023 (Agoda); categories Vintano Classic, Twin, Mini Executive, Executive.
- **Image (official, downloaded):** https://i0.wp.com/vintanohotel.com/wp-content/uploads/2024/01/Rooftop.jpg — HTTP 200, image/jpeg, verified 10 Dec 2026 (rooftop photo from official site).
- **Sources:** https://vintanohotel.com/ · https://travelradio.live/best-budget-hotels-in-lagos/ · https://travelingng.com/hotels-in-lekki/ · https://tohotel.com/hotel/vintano · https://www.readytotrip.com/hotels/Nigeria/Lagos%20State/Lagos/vintano-hotel/

#### 9. Vintage Suites, Surulere — id 1132, HTL-BZ4103, slug `vintage-suites-surulere`
- **Type:** Budget. **Area:** Surulere. **Address:** 15C Akinhanmi Street, off Funsho Williams Avenue, by FO Filling Station, Surulere, Lagos 101241.
- **Stars:** not confirmed. **From-price:** ₦25,000/night — lagosmove.com.ng; travelradio.live quotes ₦26,000–₦35,000.
- **Website:** not verified (no official site found). **Phone:** +234 806 315 6424 (Google Hotels listing — not verified, omitted). **Email:** not verified.
- **Check-in/out:** 2:00 pm / 12:00 noon reported in the Wikivoyage Surulere guide (last edited Feb 2023) — old, not confirmed on any official site, omitted.
- **Facilities (verified):** 24-hour front desk, security gate.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in.
- **Sources:** https://lagosmove.com.ng/hotels-in-surulere-lagos/ · https://travelradio.live/best-budget-hotels-in-lagos/ · https://en.wikivoyage.org/wiki/Surulere

#### 10. BVK Hotel & Suites, Surulere — id 1133, HTL-MLBIJ5, slug `bvk-hotel-suites-surulere`
- **Type:** Budget. **Area:** Surulere. **Address:** 2 Okanlawon Ajayi Street, Surulere, Lagos (also listed as 2 Olusesan Adetula Street, off Okanlawon Ajayi — same property, addresses vary slightly across sources; 2 Okanlawon Ajayi used as primary).
- **Stars:** 3 (helloaxel — unconfirmed). **From-price:** ₦23,000/night — thetravelhunters.com; travelradio.live quotes ₦24,000–₦32,000.
- **Website:** https://www.bvkhotels.com.ng/. **Phone:** +234 901 785 2117. **Email:** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** restaurant, bar/lounge, free Wi-Fi, free self parking, 24-hour front desk, laundry, room service (limited hours), minibars, safes, desks, rainfall showers. **Rooms:** 29 (Trip.com).
- **Image (official, downloaded):** https://bvkhotels.com.ng/wp-content/uploads/2026/05/27370-1024x732.jpg — HTTP 200, image/jpeg, verified 10 Dec 2026 (official site).
- **Sources:** https://travelradio.live/best-budget-hotels-in-lagos/ · https://thetravelhunters.com/394-best-hotel-in-aguda-surulere · https://www.bvkhotels.com.ng/ · https://ae.trip.com/hotels/ikeja-hotel-detail-53145734/bvk-hotel/

#### 11. Golden Tulip Lekki — id 1134, HTL-RG5HUD, slug `golden-tulip-lekki`
- **Type:** Boutique. **Area:** Lekki Phase 1. **Address:** 18 Obafemi Anibaba Street, off Admiralty Way, Lekki Phase 1, Lagos 105102/106104.
- **Stars:** 3 (helloaxel, readytotrip, IMPT — unconfirmed). **From-price:** ₦170,000/night — plistbooking Deluxe, Dec 2026 calendar; Sunflower's official property page also shows ₦170,000 per lagosmove.com.ng. Discrepancies: Sunflower directory shows ₦200,000, bookmystay.io shows ₦199,000, and the Sunflower property page lists higher room categories at ₦220,000/₦250,000/₦260,000. ₦170,000 used as the from-price; dispute noted in the listing for re-check.
- **Website:** https://www.sunflowerhospitality.com.ng/properties/golden-tulip-lekki (operator: Sunflower Hospitality). **Phone:** +234 913 777 7778. **Email:** not verified.
- **Check-in/out:** 14:00 / 11:00 per bookmystay.io — NOT confirmed on the official site, omitted.
- **Facilities (verified):** outdoor pool, restaurant, bar, 24-hour front desk, free parking, dry cleaning. **Rooms:** 32 (IMPT).
- **Image (official, downloaded):** https://www.sunflowerhospitality.com.ng/storage/properties/featured/VN3DZ30Cn437Vnm0TT8VGjck6GpdWGvaLxVxcm00.jpg — HTTP 200, image/jpeg, verified 10 Dec 2026. Hero gallery image of the official Sunflower Golden Tulip Lekki property page. NOTE: other featured images on that page belong to sibling properties (Golden Tulip Ibadan, Golden Tulip Oniru) — do not use them for this hotel.
- **Notes:** distinct from Festival Hotel (formerly Golden Tulip Festac) and from Airport Golden Tulip Hotel — different properties, different locations.
- **Sources:** https://plistbooking.com/properties/deluxe-room-at-golden-tulip-lekki-lagos/ · https://lagosmove.com.ng/golden-tulip-lekki/ · https://bookmystay.io/blogs/goldentuliplekki-dining-breakfast-buffet-meal-plans-2026 · https://in.trip.com/hotels/ibeju-hotel-detail-81058431/golden-tulip-lekki/

#### 12. Airport Golden Tulip Hotel — id 1135, HTL-4D6FNV, slug `airport-golden-tulip-hotel`
- **Type:** Boutique. **Area:** Ajao Estate / Airport Road, Ikeja. **Address:** 40–42 Murtala Muhammed International Airport Road, Ajao Estate, Ikeja, Lagos 102214 (opposite Ibis Hotel Royale).
- **Stars:** 3 (Google Hotels; Tripadvisor Giata 3.0 — unconfirmed). **From-price:** ₦80,000/night (Deluxe, weekend rate) / ₦105,000 midweek; Executive ₦100,000 weekend / ₦126,000 midweek — the hotel's own published rates, republished by glotels.com from the hotel's posts.
- **Website:** https://www.airportgoldentuliphotel.com/. **Phone:** +234 815 700 3333 / +234 815 800 3333 (first listed). **Email:** not verified.
- **Check-in/out:** 2:00 pm / 12:00 pm per Google Hotels / HotelsCombined — NOT confirmed on the official site, omitted.
- **Facilities (verified):** outdoor pool, spa, fitness centre, restaurant, 2 bars, free buffet breakfast, free Wi-Fi, free parking, room service, airport shuttle (extra charge), rooftop hall. **Rooms:** 73 (HotelsCombined).
- **Image (official, downloaded):** https://www.airportgoldentuliphotel.com/_next/static/media/heroimage.3d6o91myj8n8e.jpg — HTTP 200, image/jpeg, verified 10 Dec 2026 (hero image from the official Next.js site).
- **Notes:** distinct from Golden Tulip Lekki and from Festival Hotel (formerly Golden Tulip Festac).
- **Sources:** https://www.glotels.com/NG/Ikeja/100591609470370/Airport-Golden-Tulip-Hotel · https://www.tripadvisor.ie/Hotel_Review-g8537637-d27757634-Reviews-Airport_Golden_Tulip_Hotel-Ikeja_Lagos_State.html · https://www.hotelscombined.com/Hotel/Golden_Tulip_Essential_Lagos_Airport_Hotel.htm · https://www.airportgoldentuliphotel.com/blog/your-best-stopover-hotel-near-murtala-muhammed-international-airport

#### 13. Pishon Havilah Resorts, Badagry — id 1136, HTL-9I2BPJ, slug `pishon-havilah-resorts-badagry`
- **Type:** Luxury. **Area:** Badagry. **Address:** Sea Beach, No. 1 Tosum Beach Road, Tosuvi Agonkekanmen, Agonrin, Badagry, Lagos.
- **Stars:** not confirmed. **From-price:** ₦60,000/night (Classic Room) — official site. Deluxe ₦90,000, Executive ₦100,000, Signature Suite ₦150,000, all published on the official site.
- **Website:** https://havilahbeach.com/. **Phone:** +234 701 831 2030 (directory listing only — not verified, omitted). **Email:** not verified.
- **Check-in/out:** from 3:00 pm / by 11:00 am — confirmed on official site.
- **Facilities (verified):** beach access, swimming pool, restaurant, bar & lounge, night club, games, horse rides, beach huts, spa & wellness, fitness centre, banquet hall, airport shuttle, free Wi-Fi, air conditioning, laundry, business centre, elevator, free parking, 24-hour reception, daily housekeeping. **Rooms:** 20 (5 Classic + 9 Deluxe + 4 Executive + 2 Signature).
- **Image (official, downloaded):** https://havilahbeach.com/assets/images/pool-garden.webp — HTTP 200, image/webp, verified 10 Dec 2026 (official site).
- **Sources:** https://havilahbeach.com/ · https://www.easyhotelsearch.com.ng/best-hotels-in-badagry-for-history-and-beach-weekends/

#### 14. Rosh Beach Resort, Badagry — id 1137, HTL-OI5HJ7, slug `rosh-beach-resort-badagry`
- **Type:** Luxury. **Area:** Badagry. **Address:** Sakpo, Badagry-Seme Expressway, Badagry, Lagos (Google: Suntan Beach, Lagos 103101).
- **Stars:** 3 — reported by placestotour.com ("three-star rated"); not confirmed by the official site.
- **From-price:** ₦50,000/night (Standard Rooms) — wakaabuja.com. Deluxe Suites ₦80,000, Beachfront Villas ₦120,000, Executive Cottages ₦150,000 (wakaabuja). The official site lists a Family Suite Apartment at ₦150,000/night. An older sabiabuja review (2024) lists Lodge & Cabins at ₦35,000 — stale, disregarded.
- **Website:** https://roshbeachresort.com/. **Phone:** +234 814 429 1514 (official site). **Email:** info@roshbeachresort.com (official site).
- **Check-in/out:** not confirmed on the official site. Trip.com reports after 12:00 / before 12:00; Google Hotels reports 14:00 / 12:00 — conflicting, omitted.
- **Facilities (verified):** private pools, private hot tubs, balconies, free Wi-Fi (Trip.com); beachfront access, Coco Bar, board games, nightlife, secure private party spaces, restaurant, bar, 24-hour front desk, free valet parking, luggage storage, free breakfast, game room, boutique, horse riding, nightclub (Google/Trip.com). **Rooms:** 50 (Trip.com); 8 exclusive beachfront cabins, 7 short-let cabanas and 5 tents.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in (the official homepage contains no direct image URL extractable via curl; only the site logo was retrievable).
- **Notes:** not to be confused with Suntan Beach itself (a public beach, not a hotel) or with Rosh Lounge at Suntan Beach.
- **Sources:** https://roshbeachresort.com/ · https://wakaabuja.com/rosh-beach-resort-lagos/ · https://in.trip.com/hotels/badagry-hotel-detail-127728225/rosh-beach-resort/ · https://placestotour.com/best-places-to-visit-in-badagry/

#### 15. Shoregate Hotels — id 1138, HTL-3MAOT5, slug `shoregate-hotels`
- **Type:** Luxury. **Area:** Ikeja GRA. **Address:** 29 Joel Ogunnaike Street, GRA Ikeja, Lagos 101233.
- **Stars:** 4 (Google Hotels, Agoda "4.0-star", Orbitz 4 out of 5 — unconfirmed). **From-price:** ₦140,000/night (Deluxe) — plistbooking, Dec 2026 calendar. Conflicting older figure: intertransport.com.ng lists ₦60,000–₦80,000/night (2025, stale). Hotels.com lists £98. ₦140,000 used as the from-price as the current booking-calendar rate; re-check before publishing.
- **Website:** not verified — no working official hotel website could be found (lagosmove.com.ng and hodrac.com both confirm this). **Phone:** +234 808 226 6325 (Google Hotels and directories; lagosmove.com.ng advises confirming it — treated as unverified, omitted). **Email:** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** outdoor pool, gym, rooftop patio, restaurant, bar, free Wi-Fi, free parking/valet, 24-hour front desk, 24-hour room service, laundry/dry cleaning, meeting rooms, business centre, concierge, luggage storage. **Rooms:** 76 across 6 floors; categories Superior, Deluxe, Executive, Twin Bed, Executive Suite, Diplomatic, Penthouse Suites.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in (no official website found).
- **Sources:** https://plistbooking.com/properties/deluxe-room-in-shoregate-hotel-in-ikeja-gra-2/ · https://lagosmove.com.ng/top-hotels-in-ikeja-2/ · https://www.agoda.com/en-gb/shoregate-hotels-limited-h92035508/hotel/lagos-ng.html · https://ngbookings.com/resorts-in-lagos · https://www.hodrac.com/blog/where-to-stay-in-lagos-for-detty-december

### Apartments

#### 16. George Residence Banana Island — id 1139, HTL-NXBZSZ, slug `george-residence-banana-island`
- **Type:** Apartment. **Area:** Banana Island, Ikoyi. **Address:** Banana Island Road, Ikoyi, Lagos (exact address shared when a booking is confirmed).
- **From-price:** ₦250,000/night — official site ("from ₦250,000/night"). Travelocity lists it in dollars ($578/night) as a second source.
- **Website:** https://georgeresidence.com/banana-island/. **Phone:** +234 907 788 9944 (official site). **Email:** info@georgeresidence.com (official site). Head office: 6 Olufemi Pedro, Parkview, Ikoyi.
- **Check-in/out:** 3:00 PM / 12:00 noon — confirmed on official site.
- **Facilities (verified):** private kitchen, high-speed WiFi, backup power, 24-hour security, housekeeping, swimming pool and gym access for guests (official site).
- **Units:** two- and three-bedroom apartments and penthouse suites of 155–350 m², sleeping 4–6. Named units: Ormonde, Clover, Burdock, Kava, Filbert, Rosewood I & II. Minimum stay one night.
- **Image (official, downloaded):** https://georgeresidence.com/wp-content/uploads/gr/gr-ormonde.webp — HTTP 200, image/webp, 53,104 bytes, verified 10 Dec 2026 (the page's og:image).
- **Notes:** same operator as the already-listed George Residence (Parkview, Ikoyi, slug `george-residence-ikoyi`). Banana Island Road is a genuinely separate location with its own page and a distinct unit set — a separate property; the relationship is stated in the listing. George Residence also has a Lekki location (from ₦250,000) — NOT proposed here.
- **Sources:** https://georgeresidence.com/banana-island/ · Travelocity listing "George Residence Banana Island"

#### 17. Marie's Court — id 1140, HTL-9UTBW8, slug `maries-court-ikeja-gra`
- **Type:** Apartment. **Area:** Ikeja GRA. **Address:** 15/17 Reverend Ogunbiyi Street, Ikeja GRA, Lagos.
- **From-price:** ₦30,000/night (lowest, standard studio; executive 1-bedroom ₦90,000; 2-bedroom ₦150,000/day) — Nigeria Property Centre (studios ₦30,000–₦55,000/day; 1-bedroom ₦60,000–₦90,000/day) and African Land (executive 1-bedroom ₦90,000/day).
- **Website / phone / email:** not verified (no official website found). **Operator:** Bellisconie Concept (named on both sources).
- **Check-in/out:** not confirmed.
- **Facilities (verified):** 24-hour power, unlimited/high-speed internet, Smart TV with Netflix, housekeeping, swimming pool, washing machine, secured estate (both sources agree).
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in. No official website or official social page found (searched for Bellisconie Concept / Marie's Court Instagram, 10 Dec 2026).
- **Sources:** https://african.land/real-estate/short-term-rental-properties/executive-fully-serviced-1-bedroom-short-let-apartment-in-ikeja-gra-lagos_i2222 · https://nigeriapropertycentre.com/for-rent/short-let/flats-apartments/lagos/ikeja/showtype

#### 18. Bluerock Residences (Victoria Island) — id 1141, HTL-SKGK5D, slug `bluerock-residences-victoria-island`
- **Type:** Apartment. **Area:** Victoria Island. **Address:** 64 Kofo Abayomi Street, Victoria Island, Lagos.
- **From-price:** ₦480,000/night (1-bedroom luxury suite; 2-bedroom ₦830,000; 4-bedroom penthouse ₦1,800,000/day) — Nigeria Property Centre / E&J Property Hub listing; antv.com December shortlet guide lists "BLUEROCK Residences, Victoria Island" at 64 Kofo Abayomi Street.
- **Website / phone / email (property's own):** not verified.
- **Check-in/out:** not confirmed (TheSquare lists 14:00 / 12:00 — aggregator figure, not confirmed against an official site).
- **Facilities (verified):** swimming pool, restaurant, lounge, bar, gym (NPC/E&J listing); hotel-style reception, en-suite bathrooms, free internal parking, laundry, air conditioning (TheSquare listing "Blue Rock Apartment"). Café Blu inside the complex.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in. No official site or official social page found; TheSquare images are aggregator photos.
- **Notes:** a separate Bluerock Residences building exists at 17 Ayodele Odubiyi Street, Lekki Phase 1 (12 rooms; Trip.com/ReadyToTrip from $83–$149/night) — same brand name, different building. ONLY the Victoria Island building is listed; the Lekki one is held back (USD-only rates).
- **Sources:** https://www.thesqua.re/lagos/serviced-apartments/blue-rock-apartment-5906179148611584 · https://antvt.com/article/best-shortlet-apartments-lagos · https://www.eatdrinklagos.com/roll-call/2026/7/2/5-brunch-spots-you-should-try-in-lagos

#### 19. Haven Lagos — id 1142, HTL-GCZYEW, slug `haven-lagos-yaba`
- **Type:** Apartment. **Area:** Yaba (Abule Ijesha). **Address:** 21 Amusa Street, Abule Ijesha, Yaba, Lagos.
- **From-price:** ₦80,000/night (rooms to ₦150,000 for Signature suites) — official site (rooms from ₦80,000/night); sabiabuja.com review (2026-10-06) quotes ~₦60,000–₦150,000/night, same address.
- **Website:** https://www.havenlagos.com/. **Phone:** +234 812 886 8067 (official site). **Email:** havenbylustro@gmail.com (official site). **Instagram:** @havenlagos_restaurant.
- **Check-in/out:** 2:00 PM / 12:00 noon — confirmed on official site.
- **Facilities (verified):** restaurant, cocktail bar and shisha lounge, spa, gym, fast Wi-Fi, 24/7 concierge, airport pickup, daily housekeeping (official site). Named rooms: Serville, Sora Mira, Maison Nusa, Veloura, Ayra Cove, Eden Bali. 12 rooms, every one with a kitchenette.
- **Image (official, downloaded):** https://www.havenlagos.com/og/home.jpg — HTTP 200, image/jpeg, 107,645 bytes, verified 10 Dec 2026 (the site's og:image).
- **Notes:** describes itself as a boutique hotel with apartment-style rooms (every room has a kitchenette). Listed as an apartment because of the kitchenettes; it was NOT also proposed in the hotel batch, so there is no duplicate.
- **Sources:** https://www.havenlagos.com/ · https://sabiabuja.com/haven-lagos-bistro-restaurant-a-review/ · Traveloka listing (Haven Lagos, Yaba)

#### 20. The SafeHouse CIIFA — id 1143, HTL-56SYTV, slug `safehouse-ciifa-ikoyi`
- **Type:** Apartment. **Area:** Ikoyi (Parkview Estate). **Address:** 4B Onikoyi Lane, Parkview Estate, Ikoyi, Lagos.
- **From-price:** ₦45,000/night (Standard ₦45,000–₦50,000; Master ₦55,000–₦65,000) — official site (rooms from ₦45,000/night); meta.ai place listing confirms the address and category.
- **Website:** https://ciif.africa/safehouse.html. **Phone:** 0701 734 1434 (official site). **Email:** info@ciif.africa (official site).
- **Check-in/out:** not confirmed (site says "Prices are confirmed when you book").
- **Facilities (verified):** air conditioning, WiFi, clean linens, en-suite master rooms, three recording studios, meeting room, lawn (official site). Rooms sleep 2–5 guests.
- **Image (official, downloaded):** https://ciif.africa/assets/img/og-card.jpg — HTTP 200, image/jpeg, 40,697 bytes, verified 10 Dec 2026 (the page's og:image).
- **Sources:** https://ciif.africa/safehouse.html · meta.ai place listing (4b Onikoyi Ln, Parkview Estate, Ikoyi) · wetinuneed.com event listing at CIIFA Safehouse

#### 21. Bamgbose Apartments — id 1144, HTL-QEMHH8, slug `bamgbose-apartments-surulere`
- **Type:** Apartment. **Area:** Surulere (Aguda). **Address:** No. 6 Hassan Idowu Street, Surulere, Aguda, Lagos.
- **From-price:** ₦101,200/night — CrystalBeds ("Starting From ₦101,200 / night"); ReadyToTrip from $85.07/night as corroboration.
- **Website / phone / email (property's own):** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** air conditioning, balcony, free WiFi, parking (IMPT listing, which also confirms the address); 2-bedroom units, 5 rooms (ReadyToTrip). CrystalBeds' long amenities list is the site-wide template and was NOT used.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in. CrystalBeds photos are aggregator photos; no official site found.
- **Sources:** https://crystalbeds.com.ng/apartments/bamgbose-apartments/h6MkcCn · https://www.cheaphotelslekki.online/hotels/nigeria/lagos/bamgbose-apartment-21207405/ · ReadyToTrip listing (Bamgbose Apartments, Surulere)

#### 22. Eddie's Court — id 1145, HTL-UZER2B, slug `eddies-court-chevron`
- **Type:** Apartment. **Area:** Chevron (Bera Estate), Lekki. **Address:** 6a Wale Hammed Street, Chevron Bera Estate, Lekki, Lagos (Lekki Phase II).
- **From-price:** ₦75,000/night — African Land, ref AL-2307 (stylish 1-bedroom serviced apartment, ₦75,000/day); Nigeria Property Centre lists the same unit at ₦78,350/day and the listing text itself states "Daily 75k, Weekly 70k, Monthly 65k".
- **Website / phone / email (property's own):** not verified.
- **Check-in/out:** not confirmed.
- **Facilities (verified):** 24-hour power (generator + solar + inverter), air conditioning, high-speed WiFi, Smart TV, Netflix, DStv, washing machine, housekeeping, self-check-in, security gate, perimeter fencing, security personnel, parking, fitted kitchen, en-suite bedroom with bathtub (both sources agree).
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in. NPC/African Land photos are aggregator photos; no official site or social page found.
- **Notes:** "Eddie's Court" appears as the operator name on NPC; the listing is a single 1-bedroom unit at a fixed address, presented as one property. A different Bera Estate unit at ₦135,000/day ("Bera Unit") is a separate listing and is NOT this property.
- **Sources:** https://african.land/real-estate/short-term-rental-properties/stylish-furnished-1-bedroom-serviced-apartment-with-modern-amenities-in-chevron-bera-estate-lekki_i2307 · https://nigeriapropertycentre.com/for-rent/short-let/flats-apartments/mini-flats/serviced/lagos/lekki/showtype?n=bera+estate

#### 23. Class Apartments — id 1146, HTL-YZ91E4, slug `class-apartments-opebi-ikeja`
- **Type:** Apartment. **Area:** Opebi, Ikeja. **Address:** 8 Omodara Street, off Ajanaku Street, off Salvation Road, Opebi, Ikeja, Lagos.
- **From-price:** ₦31,625/night — CrystalBeds ("Starting From ₦31,625 / night"); Trip.com confirms the same address, 3 km from Ikeja Train Station, 5 km from Murtala Muhammed International Airport.
- **Website / phone / email (property's own):** not verified.
- **Check-in/out:** not confirmed (Trip.com lists after 14:00 / before 12:00 — aggregator figure, not confirmed against an official site).
- **Facilities (verified):** none confirmed beyond the description. CrystalBeds' template amenities list was NOT used; Trip.com lists no amenities.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in. No official site or social page found.
- **Sources:** https://crystalbeds.com.ng/apartments/class-apartments/jk3Dq26 · https://in.trip.com/hotels/lagos-hotel-detail-88774765/class-apartments/

#### 24. Madiba Court — id 1147, HTL-J7TGHJ, slug `madiba-court-ikate-elegushi`
- **Type:** Apartment. **Area:** Ikate Elegushi, Lekki. **Address:** 68 Kusenla Road, Eti-Osa, Lagos (Ikate Elegushi area).
- **From-price:** ₦63,250/night — CrystalBeds ("Starting From ₦63,250 / night"); BellaNaija (2019) and The Alvin Report (2021) confirm the property as a block of furnished short-let apartments in Ikate Elegushi.
- **Website / phone / email (property's own):** not verified (same operator group as Lifestyle18).
- **Check-in/out:** not confirmed.
- **Facilities (verified):** fully en-suite rooms (The Alvin Report); 3-bedroom flats and studio rooms (BellaNaija). No further facilities confirmed.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in. No official site or social page found for Madiba Court itself.
- **Notes:** sister property of Lifestyle18 (already live as `lifestyle18-lekki`) — same operator group, different building and address. Do not merge the two.
- **Sources:** https://crystalbeds.com.ng/apartments/madiba-court/hFKHAXP · https://www.bellanaija.com/2019/11/lifestyle-18-luxury-spot/?ia_markup=1 · https://thealvinreport.com/lifestyle18-hotel-take-time-out-to-relax-in-a-home-away-from-home/

#### 25. Noah's Court Apartments — id 1148, HTL-LR23EA, slug `noahs-court-apartments-lekki-phase-1`
- **Type:** Apartment. **Area:** Lekki Phase 1. **Address:** 5 Tesmot Close, Castle and Temple Drive, Lekki Phase 1, Lagos.
- **From-price:** ₦253,000/night — CrystalBeds ("Starting From ₦253,000 / night"); top-rated.online "Places to stay in Ikota" lists "Noah's Court Apartments, Serviced accommodation, 4.40 (409 reviews)" as the second source.
- **Website / phone / email (property's own):** not verified.
- **Check-in/out:** not confirmed (CrystalBeds house-rules template says 3:00 PM / 11:00 AM — site-wide template, unverified against an official site).
- **Facilities (verified):** secure parking, 24-hour security, housekeeping services (CrystalBeds property-specific description text). The template amenities list was NOT used.
- **Image:** NO OFFICIAL PHOTO — unique generated stand-in. No official site or social page found.
- **Notes:** thinnest verification in the batch — the second source is a review-directory listing rather than an editorial feature. It independently confirms the property exists as serviced accommodation. Re-check its details at claim time.
- **Sources:** https://crystalbeds.com.ng/apartments/noahs-court-apartments/ws3b9eq · https://www.top-rated.online/countries/Nigeria/cities/Ikota/all/our-rank?intent=stay

## Part C — renames, substitutions and duplicates found

- **Lifestyle18 — DUPLICATE, struck at assembly.** Already live as `lifestyle18-lekki` (id in the 1036–1078 range, 50 Gbangbala Street, Ikate-Elegushi). A batch-7 apartments draft proposed it again; caught at assembly, never list again.
- **George Residence group — three separate properties, never merge:** George Residence (Parkview, Ikoyi — LIVE, `george-residence-ikoyi`); George Residence Banana Island (row 139, Banana Island Road); George Residence TLC (row 124, The Providence Street, Lekki Phase 1 — a HOTEL, not apartments). The group's Lekki apartments at 16B Admiralty Road are a fourth location, not listed in this batch.
- **Golden Tulip — three separate properties, never merge:** Golden Tulip Lekki (row 134, Obafemi Anibaba St, Lekki Phase 1); Airport Golden Tulip Hotel (row 135, Airport Road, Ajao Estate); Festival Hotel (LIVE — formerly Golden Tulip Festac).
- **Presken Hotels — now 11 branches listed after this batch** (Awolowo Way row 37; Alade, Airport Road, White House, Freedom Way rows 82–85; Residence, GRA, Ikoyi, Signature rows 101–103, 114; Kone Place row 126). Remaining known branches: Kuramo, Waters, Majekodunmi (Reliance's Place — held back, no naira quote + "Reliance Royal Suites" identity muddle), Fajodd-4 (foreign-currency prices only). Each is a separate property; never merge.
- **Suru Express — three separate properties, never merge:** Suru Express Plus GRA Ikeja (row 129); Suru Express Surulere, now BeeSprings Hotel (held back — no current naira rate); Suru Express Plus Ikorodu (held back — no specific naira rate).
- **Bluerock Residences — two buildings, one listed:** Victoria Island (row 141, listed); Lekki Phase 1 (held back — USD-only rates). Never merge.
- **Lifestyle18 vs Madiba Court:** sister properties, same operator group, different buildings/addresses — kept separate. Lifestyle18 is already live; Madiba Court is row 147.
- **Rosh Beach Resort vs Suntan Beach:** the resort (row 137) is a hotel property; Suntan Beach is a public beach, not a hotel. Never merge. Also distinct from Rosh Lounge at Suntan Beach.
- **Haven Lagos vs "The Haven":** Haven Lagos (row 142, Yaba) is a different property from "The Haven" bungalow in Ogba and "The Haven" maisonette in Lekki Phase 1 (both single-source leads, not listed).
- **Caritas Inn Yaba vs Caritas Inn Igbobi:** the Igbobi branch (Igbobi College Road) is a possible second branch — candidate for a later batch, not merged with Yaba.

## Part D — investigated but HELD BACK (not listed, with reason)

### Hotels
- **BeeSprings Hotel, Surulere** (formerly Suru Express Hotel Surulere) — Plot 104, Muritala Animashaun Estate, off Adelabu Street; official site beespringshotel.com (HTTP 200). No naira price found anywhere (official site publishes no rates; the old Suru Express Surulere rate of ₦20,000 from nigerianprice.com is June 2023, stale). Never list Suru Express Surulere and BeeSprings as two properties — same property, renamed.
- **Serena Hotel & Suites, Surulere** — 48 Asoge Street, off Cele Bus Stop, Ijesha Road; official site serenahotelandsuites.com.ng. No CURRENT naira rate (only nigerianprice.com "from ₦12,000" and Wikivoyage ₦9,131, both 2023; current rates USD only, Kayak $26+, Agoda avg $36).
- **Suru Express Plus Ikorodu** — 1 Omologede Street, off Oba Sekunmade Road, Ikorodu; official site suruexpress.com; 90–92 rooms; check-in 14:00, check-out 12:00 (Google Hotels). No specific naira quote (lagosmove lists only a hotels.ng Ikorodu directory range of ₦8,000–₦50,000).
- **Americana Hotel, Surulere** — identity muddle (2 Ibidun Street per momondo/meta.ai vs 10 Adekoya Street, Mafoluku Oshodi per helloaxel/Google "American Hotel"; Mirror article says "Americana Hotel, Oshodi"). No naira price found.
- **The Lilygate Lagos** — 2 Olubunmi Owa Street, off Admiralty Way, Lekki Phase 1; 4-star; pool, spa, sauna, gym, bar, buffet, meeting rooms; check-in 3pm / check-out 12pm. USD only ($93–132 / from $101).
- **The Providence Hotel, Ikeja GRA** — 12A Oba Akinjobi Way, GRA Ikeja; 79 rooms; self-described five-star; pool, gym, restaurant, room service; email reservations@providencelagos.com. USD only ($188–278).
- **Jamacous Luxury Hotel & Suites, Ajah** — R7 Providence Street, Avera Estate, Olokonla Busstop, Lekki-Epe Expressway, Ajah; official site jamacoushotels.com; 22 rooms (2024 opening). NO usable naira from-rate: the ₦221,690 found on the official site is inside a guest-review quote ("I paid ₦221,690"), not a published rate.
- **Providha Hotel & Suites, Ikeja** — 795 Mobolaji Bank Anthony Way; from ₦105,000 Standard to ₦250,000 Premium Suite; pool, restaurants, Fun Place, arcade, conference facilities. All sources found are provida.ng itself (own blog) — no independent second source.
- **247 Luxury Hotel & Apartment, Ajah** — Km 22 Lekki-Epe Expressway, Spring Valley Estate, Alasia; 4-star, 47–62 rooms (Trip.com figures conflict). PHP/S$ only — no naira.
- **Cheekers Inn Ltd, Apapa** — 45B Marine Road, Apapa GRA; phone +234 803 301 1791; prices ₦6,500–₦15,000 from an Instagram location description — likely stale, single source.
- **Casa del Papa Resort** — in Ouidah, Benin Republic, NOT Lagos — excluded entirely, do not list.
- **Festac and Epe** — no verifiable property with a quoted naira price was found in either area this round (Festac: only Chelsea Suites Annex, address only, no price; Epe: only directory listings with no prices — Royal Waterfront Suites, Pyramid Hotel, Deenolite Hotels International, Ditto Hotel, Prince Hotel, Kaz Empire).
- **Victoria Island / Ikoyi hotels** — no new verified property this round (The Lilygate was USD-only; Villa Toscana, GTA Hotel Ikeja, Joygate Hotel & Suites, The Colossus, Limeridge Signature Hotel, Starfire Hotel were named in search results but not investigated — candidates for a later batch).

### Apartments
- **Platinum Nest, Ikoyi** (Keffi Street & Raymond Njoku; jollof.com: Executive Suites A2/A3 ₦350,000/night, Flagship Residences B1/B2 ₦600,000/night; pool, elevator, breakfast, on-demand chauffeur) — only jollof.com documents it; no independent second source.
- **The Metropolis Lekki** (8 Abayomi Shonuga Crescent, Lekki Phase 1; Agoda ~USD 47/night, Trip.com from $46; pool, restaurant, fitness centre) — no quoted naira nightly rate and no official site/socials. TheRadar quoted ₦1,890,270 for a deluxe room 24–31 Dec (a 7-night festive total — not a standard nightly quote).
- **Springtime Apartments, Ikeja** (Ajibulu Street, off International Airport Road; NPC: 1-bed ₦90,000, 2-bed ₦125,000, 3-bed ₦170,000/day; 4-bed duplex ₦280,000) — NPC only, no second source.
- **F-SKY Homes & Hospitality, Airport Road, Ikeja/Mafoluku** (NPC: 1-bed ₦95,000, 2-bed ₦120,000, 3-bed ₦160,000/night) — NPC only, no official site/socials.
- **ST. Alice Homes, Airport Road, Ikeja** (NPC: D1 1-bed ₦100,000, D2 2-bed ₦135,000, U3 3-bed ₦240,000/day) — NPC only.
- **ARISE STAY, Dideolu Estate, Oniru** (hata.ng: 2-bed ₦250,000, 3-bed ₦300,000/night; also a Lekki Phase 1 3-bed ₦200,000/night) — hata.ng only.
- **Rockwood Homes** (official site rockwoodng.com; four named residences; official image verified HTTP 200) — no published nightly naira rates; enquire-to-book only.
- **Lexy Integrated Services** (official site lexyintegrated.com; The Sapphire Suite, Lekki Phase 1, 2-bed, from ₦120,000/night; The Gold Penthouse, Lekki Phase 2, 3-bed, from ₦195,000/night) — official site only, no street address given, no second source.
- **Escalade Homes, Lekki** (official site escaladehomes.ng; luxury 5-bedroom apartment ₦400,000/night) — official site only, no street address, no second source.
- **Bluerock Residences, Lekki Phase 1** (17 Ayodele Odubiyi Street; Trip.com/ReadyToTrip from $83–$149/night; 12 rooms) — USD-only rates. Same brand as the listed Victoria Island building; different building.
- **Deenah Luxury Homes, Surulere** (named units Galaxy ₦80,000 studio, Eclipse ₦110,000 1-bed, Orion ₦80,000 studio, Stardust ₦110,000 1-bed; NPC only) — no street address published.
- **The Haven, Lekki Phase 1** (2-bedroom maisonette off Freedom Way, ₦280,000/day, NPC) — single source; name collision with "The Haven" bungalow in Ogba and Haven Lagos, Yaba.
- **La Vintage Apartelle, Sangotedo, Ajah** (4 Gbemisola Close, Vintage Estate; NPC: 1-bedroom ₦70,000/day, studio ₦70,000/day) — NPC only (multiple NPC pages, same publisher); no second source. A "Vintage Lags" listing at the same address appears to be the same operator under another name — alias confusion, not a separate property.
- **Paradise Apartments, Magodo** (official site parapts.com; 22 Ogunnaike Avenue, Magodo) — official site only, no published naira nightly rate, no second source with a rate.
- **Oge Luxury Homes, Chevron Lekki** (2 Chevron Drive; CrystalBeds from ₦75,900/night) — CrystalBeds only, no second source.
- **Lekki Palms, Ado Ajah** (1-bed ₦70,000/night on cabans.ng) — single publisher; NPC Ajah listings are yearly rentals.
- **Crestville Apartments and Divine Grace Apartment, Surulere** (Traveloka ~USD 229.97/night for Crestville; Divine Grace at House 7, 1st Ave FHA, Surulere, on Agoda) — USD-only rates.
- **Wellspring Apartments, Lekki Scheme 2, Abraham Adesanya** (Peridot brochure; 12 units of premium 2-bedroom serviced apartments) — sales/investment, no nightly rate.
- **GidiStay "Resort", Cooper Road, Ikoyi** (₦1,500,000/night, gidistay.com) — "GidiStays" is staged in batch 6; operator/property confusion, skipped.
- **George Residence Surulere** (appears in Traveloka lists) — not on georgeresidence.com's locations page; unverified, skipped.
- **The Autobiography, Victoria Island** (deautobiography.com; 1/2/3-bed residences + 3-bed maisonette, rooftop pool, gym, cinema, co-working) — sales-focused, no nightly rate.
- **KO Nigeria Blue Horizon, Eko Atlantic City** — residential tower, sales only.
- **Haven Heights Apartments** — USD-only (~$46–$57/night), area unclear.
- **Paradise Beach Lagos** (Okun-Ajah Road, Ogombo Road; CrystalBeds from ₦63,250/night) — a beach resort with standard rooms, not an apartment property.
- **Lufasi Lodges** — a nature lodge, not apartments; per-person rates (already listed in batch 6 as a hotel).
- **De Grandeur Tower Apartment** — held back per the brief (only a stale Feb 2024 naira figure; current rates USD-only). No current quoted naira rate found from two sources.
- **Maison Apartments Lekki** — held back per the brief (no naira price). "Maison K Suites" does not exist.
- **Best Western Plus Ambience Hotel Ikeja** — still held back (no quoted naira tariff anywhere — USD/GBP conversions only). The com-bookdirect "Ambience Hotel and Suite" ₦110,000 rate still cannot be confirmed as the same property.
- **Other single-unit / single-source leads rejected:** 36 Turnbull Road, Ikoyi 1-bed ₦95,000/night (Nairaland only); Osborne Foreshore Phase 2 units (NPC only, no building identity); "The Rock Apartment", Lekki Phase 1, 2-bed maisonette ₦180,000 (NPC listing marked "no longer on the market"); "Lekki Residence Serviced apartments" (USD-only, ~$105–$136/night); single Airbnb units (The OliveLoft Ikoyi; Miles by Away Homes, Ikoyi; NIRVANA, Oniru; Gold Hilton Apartment, Lekki; Haven 13, Allen, Ikeja; Alexanth, Toyin Street, Ikeja; LetMax Homes, Ikeja; Danny's Homes, Magodo; Eermz_Apartment, Omole Phase 2); "Kroft Residence", "Chelsea Apartment", "Onyx and Ivy Homes" (USD-only); "Grand Condo" Lekki; "Nexa Haven Lagos – Lekki" (not verified); "Divine Access Homes", Oniru (NPC only); "BoldKings Apartment", Mafoluku, 4-bed ₦250,000/day (NPC only); "Oma's Home and Luxury Apartment", Ajao Estate (NPC only); "Adeola Apartment", Surulere (NPC only); "Knight Stay"/"Knight Angels" Lekki Phase 1 2-bed ₦350,000 (NPC only); "Adele" Lekki Phase 1 3-bed ₦400,000 (NPC only); "Bera Unit", Bera Estate, Chevron, 1-bed ₦135,000 (NPC only — different unit/operator from Eddie's Court); "DeluxebyOVA" Sangotedo 1-bed ₦100,000/day (single source, no building name); unnamed 1-bed behind Patron Hotels, Sangotedo ₦60,000/day (NPC + African Land, but no property name — cannot list as a named directory property); "Vintage Lags" (see La Vintage Apartelle above).

## Part E — open flags for Joel / the RoomFinder team

1. **Kilo Royal Hotel — LASEPA sealing (15 Jun 2026).** NAN reported the hotel sealed for non-compliance. It is still listed bookable on Trip.com/Agoda in Dec 2026, so it is listed — but its operating status MUST be confirmed in person at claim/verification time before it goes bookable.
2. **Price re-checks before publishing:** Golden Tulip Lekki (₦170,000 vs ₦199,000–₦260,000), Shoregate (₦140,000 vs older ₦60,000–₦80,000), The Safron (₦105,000/₦110,000 vs $135/₦205,000), Benestar (₦30,000 vs ₦45,000).
3. **Presken's official site (preskenhotels.com) was returning an EJS template error / HTTP 500 on 10 Dec 2026** — re-check before publishing, as rates and photos may become available. Same for kiloroyalhotel.com (HTTP 500).
4. **Noah's Court Apartments** has the thinnest verification in the batch (CrystalBeds + a review directory). Re-check its details at claim time.
5. **One90 Apartment address** (batch 6, row 120) remains disputed (40 Itolo Street vs 67 Tafawa Balewa Crescent) — confirm at claim time. Carried forward from batch 6.
6. **Presken @White House branch location question** (batch 5): the Lekki Phase 1 branch (19 Michael Olawale-Cole Drive) vs a "White House" among Presken's Ikeja branches — confirm at verification whether these are the same branch or two branches sharing the name; do NOT add a second White House row without that check. Carried forward.
7. **George Residence Lekki apartments (16B Admiralty Road)** and **Caritas Inn Igbobi** are candidates for a later batch — not investigated this round.
8. **Victoria Island / Ikoyi hotels, Festac and Epe** remain uncovered this round — no new verified property with a quoted naira price was found in any of those areas.
