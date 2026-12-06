# RoomFinder — Lagos Batch 3 Research (Daily 25: 15 Hotels + 8 Apartments = 23 listings)

**Date checked:** 6 December 2026
**Purpose:** Fact base for the third batch under Joel's standing daily rule (2026-12-05): add 15 hotels + 10 apartments = 25 new property listings every day, Lagos first. Every new listing goes in as an UNCLAIMED directory listing — "Not yet bookable", no booking flow — and becomes bookable only when its owner claims it and the RoomFinder team verifies it in person.
**Status:** RESEARCH + BUILD. Data entries in `data/real-hotels.ts` (ids 1036–1058), inserts in `supabase/migrations/007_batch_3_directory.sql` (run AFTER 001–006).

## Why 23, not 25

Two apartment candidates were researched but **held back** because they fail the two-independent-source rule — both are Heristays buildings verified only from the operator's own homepage + its own 2024 brochure, with no independent aggregator or guide page found despite targeted searches on 6 Dec 2026:

- **Novara Apartments, Ilasan** (14/15 Ilasan New Road, Elegushi) — from ₦93,600/night, official image verified. Second source weak: Nigeria Property Centre shows "Novara Apartments" only as a lister name, not a property page.
- **House 4 Apartments, Lekki** (4 Chief Yemi Idowu Way, by Pinnock Beach) — from ₦68,400/night, official image verified. No second source found at all.

Per the standing rule ("publish FEWER rather than inventing"), batch 3 ships 23 listings. Both are recorded in the registry's Names to AVOID section as held-back, not rejected — list them in a later batch if an independent source turns up. **Lekki Shortlet Apartments** was also considered as a substitute and rejected for the same reason (official site only, no street address published anywhere, no second source) — it stays a reserve.

## Method and rules applied

- Every property verified from at least two independent sources (official website/socials + aggregator/guide). Where the official site is dead or parked, the listing rests on independent sources and is marked so.
- All prices are **INDICATIVE** as of 6 Dec 2026 — they change by date, room type and channel, and sources disagree widely. Listings show "from ₦…" with a "prices change — confirm with hotel" note.
- No fact, price, address or amenity was invented. Anything that could not be verified from two sources is marked **unverified**.
- No sentences or descriptions were copied from any source — facts only, in our own words.
- Images: the property's OWN official website or official social pages ONLY. Never aggregator photos. Every remote image URL was re-checked by the assembler with curl on 6 Dec 2026 (HTTP 200 + image content-type) — see image notes below. Where no official photo could be obtained, a UNIQUE generated stand-in image was made for that property only, hosted in-repo at `public/images/hotels/<slug>.jpg`, to be replaced with a real photo at claim time.
- Star ratings only where confirmed. Self-described ratings (hotel's own site only, no independent classification) are NOT displayed. Conflicting ratings are NOT displayed. Only **L'eola Hotel** is starsConfirmed true (Giata classification via Tripadvisor).
- Check-in/out only where confirmed on an official site: Marriott (3:00 pm / 12:00 pm), Citiheight (2:00 pm / 12:00 noon), 234Lofts (2:00 pm / 12:00 noon). Contact details only where verified on official pages.
- Duplicate check: none of the 23 names or slugs repeats any batch-1/2 property, any other batch-3 property, or any retired demo slug. The Dover Ikeja and Dover Lekki branches are two separate rows; the Presken Awolowo Way branch is the only Presken row.

## Image notes (assembler-verified 6 Dec 2026)

- **Marriott (cache.marriott.com):** plain curl returned HTTP 403 (bot filter), but a browser user-agent returns 200 image/jpeg, and the live site already serves a cache.marriott.com photo for Four Points by Sheraton through the Next.js optimizer (verified live: `/_next/image?...cache.marriott.com...` returns 200 image/jpeg). The remote URL is used as-is; the host was already in `remotePatterns`.
- **The Double H (thedoubleh.co):** the site sits behind a bot challenge ("One moment, please...") — fetches flip between HTTP 415/200-text/html and 200-image/webp. The Next.js optimizer would not reliably pass it, so the official pool photo was downloaded once (71,674 bytes, verified WebP image bytes) and is hosted in-repo at `/images/hotels/the-double-h.webp`. No `remotePatterns` entry needed.
- **Stand-in images (5, generated, unique per property, in-repo):** Inagbe Grand Resorts & Leisure, MISAN Hotel, Monty Suites Lekki, The Westwood Hotel Ikoyi, 234Lofts Resort — each a distinct photographic stand-in at `/images/hotels/<slug>.jpg`; replace with real photos from the hotels at claim time.
- **New `remotePatterns` hosts added (12):** preskenhotels.com, citiheighthotel.com, eperesort.com, thedoverhotels.com, lacampagnetropicana.com, bookings.whisperingpalmsresort.com, leola.ng, www.lagosairporthotel.com.ng, thedelborough.com, static.wixstatic.com, heristays.com, sujimotonig.com. (cache.marriott.com was already allowlisted.)

## Renames and substitutions found during research — read before building

1. **"Bogobiri House, Ikoyi" is temporarily closed — NOT listed.** Its official site bogobiri.com is suspended/parked, Google lists it as "Temporarily closed", and a guide reports a fire in early 2025. **Substituted with The Dover Hotel, Ikeja** (14 Aromire Street, off Adeniyi Jones). Do not list Bogobiri until it verifiably reopens.
2. **"BON Hotel Lekki Residence" no longer trades under that name.** The property at 3 Grace Anjous Drive is now **MISAN Hotel** (corroborated by Trip.com, Google Hotels, Agoda and readytotrip at the same address; no official site exists to confirm). Listed under its current name with the former name as an alias. BON Hotel Conservation Lekki (16/17 Sule Olusesi Road) is a DIFFERENT, still-operating property — never merge.
3. **"Protea Leadway Hotel" no longer trades under that name.** The property at 1 Mogambo Close, Maryland Estate, is now **L'eola Hotel**, managed by Mantis Collection. Listed under its current name with the former name as an alias.
4. **"Presken Hotel, Ikeja (Allen)" is ambiguous — 6+ branches.** Only the branch the official site covers in the Allen area is listed: **Presken Hotels @Awolowo Way, 144 Obafemi Awolowo Way, Allen**. The Majekodunmi St "Allen" branch is not on the official site and is NOT listed. Never merge Presken branches.
5. **The Dover Hotel has two branches — two rows.** Ikeja (14 Aromire Street) and Lekki (Plot 10, Road 16, Olubunmi Owa Street) are separate properties, both listed in batch 3. Never merge.
6. **"Dover Exclusive" (The Sun, Sep 2019)** appears to be the same Ikeja address rebranded/expanded — do not list it as a separate property.

## Flags that need Joel or the hotel (open items)

- **The Dover Hotel, Ikeja — from-price is a weak estimate.** No verified naira quote exists; ₦90,000 is derived from a ~$61/night aggregator figure, and a guide states explicitly "no dated naira quote". Re-check the rate before publishing it as anything firmer than indicative.
- **Epe Resort and Spa — from-price is a festive-season rate only.** ₦138,000 is the official 23 Dec 2026–2 Jan 2027 rate; standard rates outside the festive window are not published. Pool and free parking rest on Google Hotels, not official-site text.
- **Monty Suites Lekki — official site down.** montysuites.com currently serves a QServers parking page (verified 6 Dec 2026). Phone/email come from the site's indexed content; confirm at claim time and replace the stand-in image with a real photo.
- **The Westwood Hotel Ikoyi — price disagreement is extreme** (₦40,000 vs ~₦174,000 across sources) and the hotel is listed FOR SALE (52 rooms, ~$14m, Nigeria Property Centre). No official website or social page exists; phone is directory-sourced only and omitted. Confirm operating status and rate at claim time.
- **MISAN Hotel — no official website, no official social page, no official photo.** Phone, email, check-in/out and all facilities are aggregator-reported only and need owner confirmation at claim time. Stand-in image in place.
- **Inagbe Grand Resorts & Leisure — official site renders almost no text** (JavaScript-heavy); facility/price facts come from guides and aggregators, so the owner should verify details at claim time. Phone/email published in guides only, omitted. Stand-in image in place.
- **La Campagne Tropicana — official site contradicts itself on day-visit fees** (₦5,000/adult on beach/lagoon pages vs ₦15,000 in the FAQ). Overnight pricing is unaffected; the day-visit figure is not quoted anywhere.
- **The Delborough Lagos — address discrepancy.** Press releases (2023) say "Plot 1502, Bishop Aboyade Cole Close"; the official site says "House 1, Plot 1501, Itirin Court I, off Bishop Aboyade Cole Street". The official-site address is used; confirm the correct plot at claim time.
- **L'eola Hotel — check-in/out times conflict** between sources (Trip.com 13:00/11:00 vs Google 12:00/14:00), so omitted. Room count differs by source (49 vs 55) — not used.
- **Lagos Airport Hotel — check-in/out not published** on the official site; a spa is reported by one aggregator only and is NOT listed. Do not confuse with ibis Lagos Airport or Legend Hotel Lagos Airport.
- **Marriott — star rating disputed** (5-star self-described vs 4-star Google) — starsConfirmed false. From-price is third-party, not published on the official site. Email unverified — omitted.
- **The Seasons 21 — price is the weak point.** ₦90,000 comes from a TikTok creator review, not the operator; the official site publishes no rates. Confirm at claim time. (Note: the homepage hero image is a Pexels stock photo — do NOT use it; the verified image is the property photo from the same Wix media host.)
- **Sigmabase / Firenze / Perugia / Footprint — homepage prices differ from the Aug 2024 brochure** (all rose); homepage figures used. Sigmabase address conflicts (homepage: 7/9 Molade Okoya Street; brochure + aggregators: Oko Awo Street) — homepage used. Perugia area conflicts (brochure: Whitesand, Ikate; homepage + TripAdvisor: Lekki Phase 1) — homepage used. Footprint pool/gym/restaurant/bar rest on aggregator listings, not the official site — confirm at claim time.
- **Sujimoto Residences — WiFi is not explicitly stated** on official pages, so it is NOT listed as a facility. Multiple phone numbers circulate; the Dec 2026 press consistently uses WhatsApp 0908 819 3904 / call 0707 563 4719 (WhatsApp number used in the listing).
- **234Lofts Resort — price conflict** (official site ₦150,000/night vs a guide's ₦80,000–₦120,000); official figure used. Address variant (TrendMyEvent: "234 Akin Ogunlewe Street") — official contact page used. Restaurant/spa rest on the BellaNaija guide, not the official site.
- **The Double H — price spread is wide** (₦40,000 studio to ₦380,000 2-bed oceanfront); the ₦40,000 from-price is the cheapest unit, not the Eko Pearl flagship. Pool/gym rest on the official site's pool photo plus the NPC listing, not official text.

---

## PART B — The 23 properties (batch 3)

Suggested slugs are given per property. All prices INDICATIVE, checked 6 Dec 2026.

### Hotels (15)

#### 1. Lagos Marriott Hotel Ikeja — `lagos-marriott-hotel-ikeja` — HTL-K7M2QX
- Area: Ikeja GRA. Address: 122 Joel Ogunnaike Street, Ikeja GRA, Lagos. Stars: 4, starsConfirmed false (5-star self-described vs 4-star Google). From-price: ₦290,000 (King Guest Room, third-party guides; Google typical $227–$357).
- Type: Luxury. Facilities (official site): outdoor pool, Isade Spa, fitness centre, 4 restaurants & bars, M Club lounge, 7 meeting venues, business centre, complimentary Wi-Fi (Bonvoy members), 24-hour room service, on-site parking, EV charging, concierge, laundry/dry cleaning. No airport shuttle.
- Phone: +234 8139-84-4850. Email: none verified. Website: marriott.com/en-us/hotels/loslg-lagos-marriott-hotel-ikeja/overview/. Check-in 3:00 PM, check-out 12:00 PM (official site).
- Image (OFFICIAL, VERIFIED): https://cache.marriott.com/content/dam/marriott-renditions/LOSLG/loslg-exterior-9338-hor-wide.jpg — bare URL only; the query-string variant 404s. Verified 200 image/jpeg with a browser user-agent; the live optimizer already serves cache.marriott.com photos (Four Points, verified live). Host already in remotePatterns.
- Sources: official Marriott overview page; Google Travel; sabiabuja.com / wakaabuja.com (rates).

#### 2. Presken Hotels @Awolowo Way — `presken-hotels-awolowo-way` — HTL-P9W4RD
- Area: Allen, Ikeja. Address: 144 Obafemi Awolowo Way, Allen, Ikeja, Lagos. Stars: 3, starsConfirmed false (one aggregator claims 4-star — disputed). From-price: ₦90,500 (mytravaly; Bookia ₦102,000; no rate on official site).
- Type: Boutique. Facilities (official branch page): swimming pool, restaurant, bar, Wi-Fi, air-conditioned rooms, flat-screen TVs, work desks.
- Phone: +234 803 568 5980 (also +234 808 548 2332 on the branch page). Email: bookings@preskenhotels.com. Website: https://preskenhotels.com/. Check-in/out: not confirmed — omit.
- Image (OFFICIAL, VERIFIED): https://preskenhotels.com/images/post/AWOLOWO%20PIC.jpg-1761829143689.jpg — 200 image/jpeg (re-checked 6 Dec 2026). URL contains encoded spaces + timestamp suffix — use exactly as written. Host preskenhotels.com added to remotePatterns.
- Sources: official site branch page; Bookia; mytravaly; Trip.com (Allen-area presence).

#### 3. Citiheight Hotel — `citiheight-hotel` — HTL-C8H3TN
- Area: Opebi, Ikeja. Address: 6 Sheraton Link Road, Opebi, Ikeja, Lagos. Stars: 4, starsConfirmed false (Google 4-star; official site claims no rating — self-described "affordable luxury"). From-price: ₦85,500 (official site: Deluxe from ₦85,500; Superior ₦95,500; Executive ₦105,500; Penthouse ₦150,500).
- Type: Boutique. Facilities (official site): outdoor pool, gym, spa, restaurant, lobby bar, banquet hall (200 guests) + conference/meeting rooms, free Wi-Fi, car hire, 24-hour front desk. 60 rooms.
- Phone: +234 907 534 4484. Email: manager@citiheighthotel.com. Website: https://citiheighthotel.com/. Check-in 2:00 PM, check-out 12:00 noon (official site book.php).
- Image (OFFICIAL, VERIFIED): https://citiheighthotel.com/assets/img/exterior.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Host citiheighthotel.com added to remotePatterns.
- Sources: official site; Google Travel (4-star, check-in/out corroboration); BusinessDay profile.

#### 4. Epe Resort and Spa — `epe-resort-and-spa` — HTL-E5P7VK
- Area: Epe. Address: Itoikin Road (Ikorodu–Epe Road), opposite Lagos State Driving Institute, Epe, Lagos. Stars: 3, starsConfirmed false (Google/ReadyToTrip 3-star; another aggregator claims 4-star — disputed). From-price: ₦138,000 (official festive-season rate 23 Dec 2026–2 Jan 2027: Superior Garden Room; Deluxe ₦172,500; Luxury Garden Suite ₦207,000, all incl. breakfast for 2).
- Type: Luxury. Facilities: spa, restaurant, bar/lounge, conference & events space; swimming pools + free parking per Google Hotels (not official-site text — flagged).
- Phone: +234 813 183 8014 (also +234 802 662 7855). Email: reservations@eperesort.com. Website: https://eperesort.com/. Check-in/out: not confirmed — omit.
- Image (OFFICIAL, VERIFIED): https://eperesort.com/wp-content/uploads/2018/10/Deluxe-Garden-Room-1.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Host eperesort.com added to remotePatterns.
- Sources: official site (festive rates, room types, contact page); Google Travel (3-star, pools, spa, parking); THISDAY (40 rooms).

#### 5. The Dover Hotel, Ikeja — `the-dover-hotel-ikeja` — HTL-D2V8JM
- Area: Allen / Adeniyi Jones, Ikeja. Address: 14 Aromire Street, off Adeniyi Jones, by Allen Roundabout, Ikeja, Lagos. Stars: 3, starsConfirmed false (no independent classification). From-price: ₦90,000 — WEAK ESTIMATE (derived from ~$61/night aggregator figure; no verified naira quote; TripAdvisor shows a conflicting €119–276 range).
- Type: Budget. Facilities (official site): swimming pool, gym, restaurant, VIP bar, conference hall, event planning, fast Wi-Fi. ~104 rooms.
- Phone: 08032470412 (also 08036289680 on the official site). Email: none found. Website: https://thedoverhotels.com/ (Ikeja branch page: /ikeja-branch/). Check-in/out: not confirmed — omit.
- Image (OFFICIAL, VERIFIED): https://thedoverhotels.com/wp-content/uploads/2023/10/executive-room.jpeg — 200 image/jpeg (re-checked 6 Dec 2026). Host thedoverhotels.com added to remotePatterns. (Do NOT use the homepage's hotlinked demo.ovatheme.com theme-demo image.)
- Sources: official site (homepage, /ikeja-branch/, /dover-rooms/); lagosmove.com.ng Ikeja guide, 1 Dec 2026; Trip.com (address, 2014 opening).

#### 6. The Dover Hotel, Lekki — `the-dover-hotel-lekki` — HTL-D9L3KF
- Area: Lekki Phase 1. Address: Plot 10, Road 16, Olubunmi Owa Street, off Admiralty Way, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed false (aggregator-assigned only). From-price: ₦95,000 (range ~₦93,000 to ~₦233,000; Executive Standard ₦120,000 for Dec 2026).
- Type: Boutique. Facilities (official site): swimming pool, gym, restaurant, VIP bar, laundry service, room service, transportation. Free buffet breakfast claimed by aggregators only — NOT listed as verified.
- Phone/email: none verified for the Lekki branch (official site footer shows Ikeja-branch contacts) — omit; owner to confirm at claim time. Website: https://thedoverhotels.com/. Check-in/out: not confirmed — omit.
- Image (OFFICIAL, VERIFIED): https://thedoverhotels.com/wp-content/uploads/2025/10/rm14-1.jpg — 200 image/jpeg (re-checked 6 Dec 2026).
- Sources: official site; Trip.com; BusinessDay "Inside The Dover Hotel"; Oxford Business Group guide. (A low-quality AI page giving "16 CBC Towers Street" was rejected — four sources agree on Plot 10, Road 16.)

#### 7. La Campagne Tropicana Beach Resort — `la-campagne-tropicana-beach-resort` — HTL-L6C8TQ
- Area: Ibeju-Lekki. Address: Ikegun, off Lekki–Epe Expressway, Ibeju-Lekki, Lagos. Stars: 0, starsConfirmed false. From-price: ₦150,000 (cheapest Kodi/Laba chalets; higher chalets to ₦550,000–₦1,500,000).
- Type: Luxury. Facilities (official site): 14 swimming pools (incl. African-shaped pool), private beach (65 acres), lagoon, restaurant, BoleKaja Bar, horse riding, boat cruise, kayaking, jet ski, table tennis, football/beach soccer, conference facilities (incl. conference boat from Five Cowries Terminal, Falomo).
- Phone: none verified (directory +234 805 222 5226 — omit). Email: info@lacampagnetropicana.com (official homepage + FAQ). Website: https://lacampagnetropicana.com/. Check-in/out: not confirmed — omit. (Homepage states a check-in ID policy: government ID required for every adult staying overnight.)
- Image (OFFICIAL, VERIFIED): https://lacampagnetropicana.com/asset/img/slider-7.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Host lacampagnetropicana.com added to remotePatterns.
- Sources: official site (About, Beach, Lagoon, Facilities, FAQ, reservation pages); travelradio.live (Sep 2026 prices); wakaabuja.com; Nairametrics.

#### 8. Inagbe Grand Resorts & Leisure — `inagbe-grand-resorts-leisure` — HTL-I4N9GB
- Area: Amuwo-Odofin (Inagbe Island / Snake Island). Address: Inagbe Island, Snake Island, opposite NigerDock, Amuwo-Odofin LGA, Lagos. Boat pick-up: opposite No 5, Oyinkan Abayomi Drive (formerly Queens Drive), off Bourdillon Road, Ikoyi. Stars: 0, starsConfirmed false. From-price: ₦75,000 (range ₦45,000–₦300,000; standard rooms ~₦75,000–₦95,000 per Nov 2026 guide; boat ₦33,000/adult return, extra).
- Type: Luxury. Facilities (guide/aggregator-verified; official site pages did not render text): swimming pool, restaurant, bar, tennis court, water sports, quad biking, mini-golf, horse riding, boat transfer, event/conference hall.
- Phone/email: published in guides only (07081697812, 09076265018; info@inagbegrandresorts.com) — NOT confirmed on the official site, omitted. Website: https://inagbegrandresorts.com/ (resolves, HTTP 200, renders almost no text — JavaScript-heavy). Older domain inagbebeachresort.com would not open — do not list. Check-in/out: not confirmed — omit.
- Image: NONE FOUND — no usable official photo (official site renders no images in a text fetch; older booking domain would not open). Unique generated stand-in at `/images/hotels/inagbe-grand-resorts-leisure.jpg`; replace with a real photo at claim time.
- Sources: official site (live/resolving); BusinessDay (Gran Imperio Group, chalets, 15-minute boat ride); lagosmove.com.ng (updated 11 Nov 2026); Trip.com (48 rooms).

#### 9. Whispering Palms Resort — `whispering-palms-resort-badagry` — HTL-W3P5HM
- Area: Badagry. Address: Iworo Road, off Aradagun Bus Stop, Lagos–Badagry Expressway, Iworo, Badagry, Lagos. Stars: 0, starsConfirmed false. From-price: ₦100,000 (official booking site, Poolside Terrace; Marina Palm View ₦137,500; Marina Executive ₦150,000 — a guide's ₦1,500,000 for Marina Executive contradicts the official site and looks like a typo).
- Type: Luxury. Facilities (official site): swimming pool, waterfront restaurant, mini museum, art gallery, boat rides, cycling paths. Mini zoo mentioned by guides only — NOT listed as verified.
- Phone: +234 906 357 3686 (official booking site + contact pages). Email: none found. Website: https://www.whisperingpalmsresort.com/; bookings at https://bookings.whisperingpalmsresort.com/. Check-in/out: not confirmed — omit.
- Image (OFFICIAL, VERIFIED): https://bookings.whisperingpalmsresort.com/38-large_default/poolside-rooms.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Host bookings.whisperingpalmsresort.com added to remotePatterns.
- Sources: official booking site (room names, naira prices, phone); official site /about-us/ (122 rooms, address); official blog; xclusivstarsng.com (address/phone corroboration).

#### 10. MISAN Hotel — `misan-hotel-lekki` — HTL-M8S2XD
- Area: Lekki Phase 1. Address: 3 Grace Anjous Drive, off Adebayo Doherty Road (also given as off Fola Osibo), Lekki Phase 1, Lagos. Stars: 3, starsConfirmed false (Trip.com ★★★ vs readytotrip 4-star — disputed). From-price: ₦95,000 (range ~₦95,000–₦208,000; no naira rate published by the hotel itself).
- Type: Boutique. Facilities (aggregator-verified only — no official site exists): outdoor pool, restaurant, bar, gym, free Wi-Fi, free parking, conference room, business centre, laundry service, breakfast buffet. Rooms have kitchenettes and microwaves.
- Phone: +234 906 172 3373 (Google Hotels only, NOT verified on an official page) — omit until owner confirms. Email: none found. Website: NONE — no official website or social page found. Check-in/out: not confirmed — omit.
- Image: NONE FOUND — no official website or social page, so no official photo exists. Unique generated stand-in at `/images/hotels/misan-hotel-lekki.jpg`; replace with a real photo at claim time.
- Sources: Trip.com (address, facilities, 20 rooms, breakfast ₦18,022/adult); Google Hotels (address, phone, kitchenettes, pool, parking, Wi-Fi); readytotrip.com (formerly BON Hotel Lekki Residence, from $135.39/night); Cvent (BON Hotel Lekki Residence, same address); top-rated.online (4.40 from 98 reviews).
- Rename note: formerly BON Hotel Lekki Residence — record as an alias. BON Hotel Conservation Lekki is a different property.

#### 11. Monty Suites Lekki — `monty-suites-lekki` — HTL-M6T9YV
- Area: Lekki Phase 1. Address: Plot 16, Adebayo Doherty Road, off Admiralty Way, Lekki Phase 1, Lagos. Stars: 3, starsConfirmed false. From-price: ₦158,700 (MyTravaly; Google typical $60–$125; official-site weekend package from ₦85,000).
- Type: Boutique. Facilities (official-site indexed content + MyTravaly): free WiFi, restaurant, bar, meeting rooms, secure parking, airport pickup, breakfast included (weekend package). Spa access mentioned only inside the weekend package — NOT listed.
- Phone: +234 913 444 5705 (official site, indexed). Email: reservations.lekki@montysuites.com (official site, indexed); info@montysuites.com. Website: https://www.montysuites.com/ — currently serving a QServers parking page (verified 6 Dec 2026). Check-in/out: not confirmed — omit.
- Image: NONE — official site parked, no official photo URL verifiable. Unique generated stand-in at `/images/hotels/monty-suites-lekki.jpg`; replace with a real photo at claim time.
- Sources: official site indexed content (address, phone, email, Deluxe Room, weekend package); Google Hotels (3-star, address, phone); MyTravaly (₦158,700 onwards, facilities).

#### 12. The Westwood Hotel Ikoyi — `westwood-hotel-ikoyi` — HTL-W7K4NC
- Area: Ikoyi. Address: 22 Awolowo Road, Ikoyi, Lagos. Stars: 4, starsConfirmed false. From-price: ₦174,000 (approx. US$116; sources disagree wildly — a 2023-era guide lists ₦40,000; confirm at claim time).
- Type: Boutique. Facilities (verified across ≥2 aggregators): outdoor pool, restaurant, bar/lounge, fitness centre, free WiFi, business centre, airport shuttle (surcharge), free parking, terrace, concierge, laundry/dry-cleaning, 24-hour front desk, library. 52 air-conditioned rooms. Waterfront with jetty on the Lagos Lagoon.
- Phone: +234 1 462 5106 — directory-listed only, omitted. Email: none found. Website: NONE found. Check-in/out: not confirmed (Wikivoyage 2PM/noon is not an official source) — omit.
- Image: NONE — no official website or social page found. Unique generated stand-in at `/images/hotels/westwood-hotel-ikoyi.jpg`; replace with a real photo at claim time.
- Sources: Trip.com (address, 52 rooms, opened 1959, facilities); Orbitz / reservations.com; BusinessDay / THISDAY (Nov 2024, Aqua Vista Waterfront launch); LagosMove Ikoyi guide (updated 8 Nov 2026); boutiquehotels.guru (US$116/night).
- Open flags: listed FOR SALE on Nigeria Property Centre (52 rooms, ~3,000 sqm, $14m) — confirm operating status at claim time.

#### 13. L'eola Hotel — `leola-hotel` — HTL-L3E6ZB
- Area: Maryland, Ikeja. Address: 1 Mogambo Close, Maryland Estate, Ikeja, Lagos. Stars: 4, starsConfirmed TRUE (Tripadvisor: "classified according to Giata" — 4-star; Google Hotels also 4-star). From-price: ₦165,000 (KAYAK from $111; Google typical $87–$132).
- Type: Boutique. Facilities (verified): outdoor infinity pool, restaurant, bar, fitness centre, free WiFi, free parking, business centre, conference facilities, room service, laundry, 24-hour front desk, breakfast buffet. Formerly Protea Leadway Hotel; managed by Mantis Collection. Room count differs by source (49 vs 55) — not stated.
- Phone: +234 903 981 4103 (also +234 812 999 1716 in a business listing). Email: none found. Website: https://leola.ng/. Check-in/out: NOT confirmed — sources conflict (Trip.com 13:00/11:00 vs Google 12:00/14:00), omit.
- Image (OFFICIAL, VERIFIED): https://leola.ng/wp-content/themes/leola/assets/images/landing-exterior.webp — 200 image/webp (re-checked 6 Dec 2026). Host leola.ng added to remotePatterns. Alternates on the same site (also 200): landing-room.webp, landing-pool.webp.
- Sources: official site leola.ng; Google Hotels; KAYAK; Tripadvisor (Giata 4-star); Trip.com.

#### 14. Lagos Airport Hotel — `lagos-airport-hotel` — HTL-A9H5FQ
- Area: Ikeja. Address: 111 Obafemi Awolowo Way, Ikeja, Lagos. Stars: 3, starsConfirmed false. From-price: ₦70,000 (official site: Premium Room ₦70,000, struck down from ₦100,000; Presidential Suite ₦180,000; aggregators from ~₦38,461).
- Type: Budget. Facilities (verified): outdoor swimming pool, restaurant, free WiFi, free parking, laundry service. 188 rooms. A spa is reported by ONE aggregator only — NOT listed.
- Phone: +234 916 040 1457 (official site; also +234 813 027 3100 in a directory). Email: none found. Website: https://www.lagosairporthotel.com.ng/. Check-in/out: not confirmed — omit.
- Image (OFFICIAL, VERIFIED): https://www.lagosairporthotel.com.ng/images/slider-1.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Host www.lagosairporthotel.com.ng added to remotePatterns. Alternates on the same site (all 200): slider-2.jpg, slider-4.jpg, slider-5.jpg, slider-7.jpg, image_8.jpg, prem.jpeg.
- Sources: official site (address, phone, rates, slider images, pool/Wi-Fi/parking in on-site reviews); KAYAK; Ohotel.ng (3-star, 188 rooms); findglocal (Odu'a Investment Company subsidiary; Olympic-size pool).

#### 15. The Delborough Lagos — `the-delborough-lagos` — HTL-D4B8RW
- Area: Victoria Island. Address: House 1, Plot 1501, Itirin Court I, off Bishop Aboyade Cole Street, Victoria Island, Lagos. Stars: 5, starsConfirmed false (self-described 5-star; no independent classification). From-price: ₦311,541 (official site: Deluxe Single; Deluxe Twin ₦354,513; Superior Single ₦466,545; Deluxe Suite with Kitchenette ₦537,141; Executive Suite ₦690,609; Family Suite ₦1,077,991; Ambassador Suite ₦2,370,654).
- Type: Luxury. Facilities (official site): swimming pool, CECILIA Spa, 24-hour gym, DANI Restaurant, Delborough Rooftop, Piano Bistro, POD Cinema, luxury chauffeur (incl. Rolls Royce), room service, security. 33 rooms. Karaoke mentioned by Expedia/Orbitz only — NOT listed.
- Phone: +234 912 203 9788; +234 904 875 6294 (official site). Email: info@thedelborough.com; reservations@thedelborough.com (official site). Website: https://thedelborough.com/. Check-in/out: not published — omit.
- Image (OFFICIAL, VERIFIED): https://thedelborough.com/img/rooms/deluxe%20single.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Host thedelborough.com added to remotePatterns. Alternates (all verified 200): img/rooftop1.webp, img/restaurant/1.jpg, img/spa_pics_new.jpg, img/gym_setup.jpeg, img/rooms/Exz_suite.jpg. Note: img/bar.jpg is 404 — do not use.
- Sources: official site (address, phones, emails, rate card, facilities, images); THISDAY / Daily Post (Oct–Dec 2023); Tripadvisor (from ₦281,000/night); Expedia/Orbitz; Seven Star Award profile (Plot 1501 Itirin Court I).

### Apartments (8)

#### 16. The Double H — `the-double-h` — HTL-D2H6KJ
- Area: Eko Atlantic City. Address: Eko Pearl Towers, Eko Atlantic City, Victoria Island, Lagos. Also operates units at Bourdillon Court Estate, Chevron Drive, Lekki and Cadogan Place Estate, Osapa London, Lekki. Stars: none, starsConfirmed false. From-price: ₦40,000 (Hafej Studio, Bourdillon Court, official monthly-stays page; 1-bed suites from ₦120,000; 2-bed oceanfront Sunny suite from ₦380,000).
- Type: Apartment. Facilities (verified): free WiFi, 24/7 power, full kitchen, washing machine, private in-unit cinema, Smart TV, private balcony, weekly housekeeping, 24/7 guest support, concierge, airport transfers. Swimming pool and gym at Eko Pearl Towers clubhouse — shown in official site imagery + NPC listing (flagged basis).
- Phone: +234 802 762 3820. Email: bookings@thedoubleh.co. Website: https://thedoubleh.co. Check-in/out: not published — omit.
- Image (OFFICIAL, downloaded + hosted in-repo): the site's official pool photo https://thedoubleh.co/wp-content/uploads/2026/10/Swimming-Pool-1.webp — the site bot-blocks non-browser fetches, so the photo was downloaded once (verified WebP image bytes, 71,674 bytes) and is hosted at `/images/hotels/the-double-h.webp`. Alternates verified on the same host: entrance-osapa-london-lekki-1-scaled.webp, why-doubleh.webp.
- Sources: official site thedoubleh.co (homepage, /stays/monthly/, /locations/eko-pearl-towers/, blog); Nigeria Property Centre (Double H 2-bed at Eko Pearl Towers, ₦380,000/day, clubhouse/gym/cafes).

#### 17. The Seasons 21 — `the-seasons-21` — HTL-S7N3VF
- Area: Lekki Phase 1. Address: 21 Ichie Mike Ejezie Street, Lekki Phase 1, Lagos. Stars: none, starsConfirmed false (the site's 3/5 widget is a guest-rating score, not a star classification). From-price: ₦90,000 — WEAK: no price on the official site; a TikTok review by @onijekujelagos (May 2025) says "for as low as 90,000". Confirm at claim time.
- Type: Apartment. Facilities (official locations page): restaurant & bar (21 Bistro, rooftop/poolside), 24/7 front desk, mini spa, swimming pool, laundry service, free WiFi, parking, room service. Rooms in Warm, Dark/Zen Black, Earth and Solitary themes.
- Phone: 0803 323 3555. Email: none found. Website: https://www.theseasonsbyskyview.com (locations page: /locations/no-21). Instagram: @theseasons.21. Check-in/out: not published — omit.
- Image (OFFICIAL, VERIFIED): https://static.wixstatic.com/media/19c327_10e5984e8f0d40579125fedd0914849e~mv2.webp/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/The%20Seasons-21.webp — 200 image/webp (re-checked 6 Dec 2026). Host static.wixstatic.com added to remotePatterns. (The homepage hero is a Pexels stock photo — do NOT use it.)
- Sources: official site (homepage, /locations/no-21); sabiabuja.com guide (address, rooftop lounge, gym, 24-hour security, Instagram).

#### 18. Sigmabase Apartments — `sigmabase-apartments` — HTL-S9G5MX
- Area: Victoria Island. Address: 7/9 Molade Okoya Street, off Ajose Adeogun, Victoria Island, Lagos (the operator's 2024 brochure gives "Oko Awo street" — homepage used; confirm at claim time). Stars: none, starsConfirmed false. From-price: ₦86,000 (current official homepage, studios & 1-bed; 2024 brochure: studio from ₦63,000, 1-bed from ₦95,000; aggregators ~$157–$201/night — confirm at claim time).
- Type: Apartment. Facilities (verified): free WiFi, 24/7 power, fully equipped kitchen, gym, swimming pool, spa, restaurant, meeting rooms, lounges, communal laundry, 24-hour front desk, valet parking, housekeeping, private balconies, gated/secure estate.
- Phone: +234 916 984 5077 (Heristays reservations; also +234 916 984 5072, +234 816 402 5306 in the brochure). Email: hello@heristays.com. Website: https://heristays.com/sigmabase. Check-in/out: not on official site — omit.
- Image (OFFICIAL, VERIFIED): https://heristays.com/wp-content/uploads/2024/05/29.png — 200 image/png (re-checked 6 Dec 2026). Host heristays.com added to remotePatterns.
- Sources: official site heristays.com (homepage, /sigmabase, Aug 2024 brochure PDF); Trip.com / ReadyToTrip / Google Travel (address, ~$157–$201/night, 8.5/10 guest score).

#### 19. Firenze Apartments — `firenze-apartments` — HTL-F2R8TN
- Area: Ikate. Address: 29 Ayinke George Street, Ikate, Lekki, Lagos (2024 brochure: "just off Palm Springs Road, 200m from Lekki Spar Hypermarket" — consistent). Stars: none, starsConfirmed false. From-price: ₦184,600 (current official homepage, 3-bedroom only; Aug 2024 brochure: 2-bed from ₦52,000, 3-bed from ₦119,000 — confirm whether 2-beds are still offered).
- Type: Apartment. Facilities (verified): free WiFi, 24/7 power, fully equipped kitchen, Smart TV / DSTV, ensuite bedrooms, washing machine, housekeeping, gated estate with private security, ample parking, balcony, air conditioning, electric water heating, clean ultra-filtered water.
- Phone: +234 916 984 5077 (Heristays). Email: hello@heristays.com. Website: https://heristays.com/firenze. Check-in/out: not on official site — omit.
- Image (OFFICIAL, VERIFIED): https://heristays.com/wp-content/uploads/2024/05/62.png — 200 image/png (re-checked 6 Dec 2026).
- Sources: official site heristays.com (homepage, /firenze, Aug 2024 brochure PDF); lagosmetropolitan.com 2026 guide (Firenze Shortlet Apartments, ~4.8 Google rating, contact +234 908 271 5451 — differs from Heristays' main line).

#### 20. Perugia Apartments — `perugia-apartments` — HTL-P6Q3ZD
- Area: Lekki Phase 1. Address: 4 Patience Olukayode Close, Lekki Phase 1, Lagos (2024 brochure says "Whitesand, Ikate" — homepage + TripAdvisor used; confirm at claim time). Stars: none, starsConfirmed false. From-price: ₦84,000 (current official homepage, 1 & 2-bed; Aug 2024 brochure: 1-bed from ₦68,000, 2-bed from ₦90,000).
- Type: Apartment. Facilities (verified): free WiFi, 24/7 power, fully equipped kitchen, Smart TV / DSTV, ensuite bedrooms, washing machine, housekeeping, gated estate with private security, ample parking, balcony, air conditioning, electric water heating, clean ultra-filtered water.
- Phone: +234 916 984 5077 (Heristays). Email: hello@heristays.com. Website: https://heristays.com/perugia. Check-in/out: not on official site — omit.
- Image (OFFICIAL, VERIFIED): https://heristays.com/wp-content/uploads/2024/05/68.png — 200 image/png (re-checked 6 Dec 2026).
- Sources: official site heristays.com (homepage, /perugia, Aug 2024 brochure PDF); TripAdvisor "Motels near Olori Art Foundation" listing (independent address corroboration).

#### 21. Lekki Footprint Apartments — `lekki-footprint-apartments` — HTL-F8K4WP
- Area: Lekki Phase 1. Address: 21 Awudu Ekpekha Street, off Admiralty Way, Lekki Phase 1, Lagos. Stars: none, starsConfirmed false (Trip.com's aggregator-assigned "3" not used). From-price: ₦85,000 (current official homepage, 1 & 2-bed; Aug 2024 brochure: 1-bed from ₦70,000, 2-bed from ₦100,000; CrystalBeds ₦113,850/night).
- Type: Apartment. Facilities (official site): free WiFi, 24/7 power, fully equipped kitchen, Smart TV / DSTV, ensuite bedrooms, washing machine, housekeeping, gated estate with private security, ample parking, balcony, air conditioning, electric water heating, clean ultra-filtered water. Plus, per Trip.com/CrystalBeds (aggregators, NOT the official site): outdoor pool, gym, restaurant, coffee shop, bar/lounge, 24-hour front desk, laundry service, elevator, complimentary breakfast — confirm at claim time.
- Phone: +234 916 984 5077 (Heristays; a guide lists +234 809 333 3345 for the property). Email: hello@heristays.com. Website: https://heristays.com/footprints. Check-in/out: not on official site — omit (aggregators disagree).
- Image (OFFICIAL, VERIFIED): https://heristays.com/wp-content/uploads/2022/04/bedroom.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Homepage image IMG_6184-1024x1024.jpg also verified 200 image/jpeg.
- Sources: official site heristays.com (homepage, /footprints, Aug 2024 brochure PDF); Pulse.ng (80 furnished 1 & 2-bed on Admiralty Way); lagosmetropolitan.com 2026 guide; CrystalBeds; Trip.com (80 rooms, address, pool/restaurant/front desk).

#### 22. Sujimoto Residences — `sujimoto-residences` — HTL-S3J7HB
- Area: Ikoyi. Address: 23 MacDonald Road, Old Ikoyi, Lagos (operator office: 14B Milverton Road, Ikoyi). Stars: none, starsConfirmed false (Traveloka's aggregator-assigned "3.5-star" not used). From-price: ₦150,000 (Dec 2026 press coverage — lindaikejisblog, naijapodnews, uniquegist, nairacore, gistnews, nop.ng — all "from N150,000 per night"; official blog quotes ₦180,000 for a 3-bed and "less than $300" for a 3-bed 300 sqm apartment, with long-stay rates from ₦150,000–₦160,000).
- Type: Apartment. Facilities (verified): private chef (stationed, breakfast/lunch/dinner), gym, swimming pool, Netflix & DSTV (10,000+ movies), concierge, chauffeur on request, housekeeping, 1/2/3-bedroom apartments (300 sqm 3-bed), imported marble floors, Italian fittings, designer lighting, floor-to-ceiling windows. WiFi is NOT explicitly stated on official pages — omitted.
- Phone: WhatsApp 0908 819 3904; call 0707 563 4719 (also 0818 325 5555, 0816 394 1957, 0811 887 9335 in press posts; reservations contacts Hilary 0818 325 5555, Esther 0908 819 3904). Email: info@sujimotonig.com. Website: https://sujimotonig.com (short-let pages: /luxury-and-affordable-short-let/, /luxury-short-let-apartment/, /5-reasons-sujimoto-luxury-short-let-apartments-are-always-fully-booked/). Check-in/out: not published — omit.
- Image (OFFICIAL, VERIFIED): https://sujimotonig.com/wp-content/uploads/2024/07/FUP_8562-1024x728-1.jpg — 200 image/jpeg (re-checked 6 Dec 2026). Host sujimotonig.com added to remotePatterns.
- Sources: official site sujimotonig.com (short-let blog pages); independent press/blog coverage, Nov–Dec 2026 (lindaikejisblog.com, naijapodnews.com, uniquegist.com, nairacore.com.ng, gistnews.com.ng, nop.ng); lagosmetropolitan.com 2026 guide.

#### 23. 234Lofts Resort — `234lofts-resort` — HTL-L9T2QV
- Area: Ikate. Address: Oba Elegushi Beach Road, Lekki Phase I, Lagos (official contact page; TrendMyEvent gives "234 Akin Ogunlewe Street, Ikate" — official used). Stars: none, starsConfirmed false. From-price: ₦150,000 (official site rooms page: all twelve lofts ₦150,000/night including breakfast for two; wakaabuja guide quotes ₦80,000–₦120,000 — official figure used).
- Type: Apartment. Facilities (verified): complimentary breakfast for two, swimming pool access, gym access, Netflix, free WiFi, private balcony, co-working spaces, 24-hour beach access, 12 one-bedroom lofts (living area downstairs, bedroom upstairs, up to 3 guests). Restaurant and spa treatments per BellaNaija guide (aggregator basis — confirm at claim time).
- Phone: +234 903 535 2515, +234 701 112 2204. Email: info.234loftsluxury@gmail.com. Website: https://sites.google.com/view/234loftsresort (rooms: /rooms; contact: /contact-us). Instagram: @234lofts. Check-in 2:00 PM, check-out 12:00 noon (official rooms page).
- Image: NONE — no official photo URL could be obtained. The official site is a Google Site whose photos load via JavaScript; Instagram @234lofts CDN URLs are expiring and not usable. Unique generated stand-in at `/images/hotels/234lofts-resort.jpg`; replace with a real photo at claim time.
- Sources: official site sites.google.com/view/234loftsresort (/rooms, /contact-us); sabiabuja.com "15 Stunning Resorts for Your Next Lagos Holiday"; wakaabuja.com beach resorts guide; BellaNaija Lost in Lagos (12 lofts, 24-hour beach access, spa, address, phone, IG).

---

## Held back / reserve (do NOT list yet)

- **Novara Apartments, Ilasan** (14/15 Ilasan New Road, Elegushi, Lekki) — from ₦93,600/night (official homepage, 2-bed; 2024 brochure ₦63,000). Official image verified: https://heristays.com/wp-content/uploads/2024/05/57.png (200 image/png). Held back: no independent second source found.
- **House 4 Apartments, Lekki** (4 Chief Yemi Idowu Way, by Pinnock Beach) — from ₦68,400/night (official homepage, studios & 1-bed; 2024 brochure studio ₦47,000 / 1-bed ₦68,000). Official image verified: https://heristays.com/wp-content/uploads/2024/05/1-2.png (200 image/png). Held back: no independent second source found.
- **Lekki Shortlet Apartments** (lekkishortletapartments.com.ng) — RESERVE. Official site, from ₦100,000/night (1-bed; 3-bed ₦180,000; 4-bed ₦200,000), phone 0816 966 7977, Lekki Phase 1 + Ikate, facilities: 24/7 power, Starlink WiFi, daily housekeeping, pool, gym, PS5, snooker, table tennis. Image verified: https://lekkishortletapartments.com.ng/wp-content/uploads/2026/06/Lekki-Shortlet-Apartments.webp (200 image/webp). Rejected for this batch: no street address published anywhere, and no independent second source found.
- **De Luxuria** (deluxuriaapartment.com) — Ikate + Ikotun, phone +234 913 515 3091, email info@deluxuriaapartment.com, Instagram @deluxuriashortlet. Rejected: no nightly price published anywhere.
- **L&B Signature Stays** — still no verifiable nightly price; not re-used.
- **Ziroc Residence, Lekki** — actually a 50-room 3-star HOTEL (34 Jay Jay Oladimeji St, Lekki Phase 1; also listed as "Ziroc Apartment", 5 Professor Olagoke Olabisi St — conflicting addresses). Not an apartment property for this batch; possible hotel candidate later.
- **ZEN Apartments, Oniru** (19 Simeon Akinlonu Cres, VI/Oniru, +234 909 000 2814, ~$301/night on Google Travel) — no official website found; no official image possible. Rejected.
- **21st Century Apartments, Eko Atlantic** — Eko Pearl Towers; Trip.com listing exists but no cleanly published nightly price for the Eko Atlantic units. Rejected.
- **Mullys Haven, Lekki** (Akin Leigh Crescent) — no published nightly price and no official website found. Rejected.
- **Sid Shortlet** (sidshortlet.com) — RAPTORS 2-bed, Lekki Phase 1; official site publishes NO prices. Rejected.
- **The S Villas Lagos** (5B Prof. Kuimi Akingbehin St, Lekki Phase 1; Hibiscus Villa $82/night on Google Travel) — no official website found; NPC listing shows a monthly rate (₦210,000/month) so the nightly price is unclear. Rejected.
- **Shortlethomes — Kaplan's / Tiara's / Lara's Luxury Apartments** (Lekki Phase 1 + Dideolu Estate, VI) — well reviewed but no published nightly prices found. Rejected.
- **Skyline Suites, The Lumen, Chez Moi, Villa Picasso, Casa Mia, The White House Lekki** — no verifiable Lagos serviced-apartment property found (The Lumen is an off-plan sales project in Ogudu; Villa Picasso is an Abuja hotel; "White House" Lekki is Presken Hotels @White House, a hotel; Chez Moi / Casa Mia / Skyline Suites returned no identifiable Lagos property).
- **The Address Homes** (Luxuria / Dan & Dan, Ikoyi) — a developer selling homes, no nightly short-let rates. Rejected.
- **Bogobiri House, Ikoyi** — NOT listed: temporarily closed after a 2025 fire; official site bogobiri.com suspended/parked; Google "Temporarily closed". Do not list until it verifiably reopens.
