# RoomFinder batch 11 — research fact base (14 Dec 2026)

15 hotels + 10 apartments = 25 new unclaimed directory listings, ids
1224–1248, registry rows 224–248. Directory total 223 → 248 once
batches 5–11 are all live (live site still shows 78; batches 5–10 are
staged ahead of this one, awaiting Joel's go-ahead).

## Method

- Exclusion check first: 223 slugs live/staged (batches 1–10) excluded; no alias/rename duplicates.
- Every property verified from at least two independent sources (official + aggregator/guide/agent); thin sources flagged in raw research files.
- From-prices are current quoted naira nightly rates; USD-only/stale/weekly-monthly held back, never converted. Suite-only prices (Angel VI, Excellence Ogba) flagged — not true from-rates.
- No confirmed stars: starsConfirmed false everywhere.
- Check-in/out only official-confirmed: KingsCelia Yaba 12:00/12:00, T.W Residence Surulere 3 PM/10 AM.
- Phone/email/website only official-verified. Hijacked domains never published (Rollykings).
- Facilities verified only; pools only where confirmed.
- Descriptions/guides in our own words.
- Images: 8 official photos downloaded (HTTP 200 + image verified 14 Dec 2026) hosted in-repo; 17 unique generated stand-ins — replace at claim. No aggregator photos, no new remotePatterns hosts.

## Properties

| id | slug | type | hotel ID | area | from ₦ | image |
|---|---|---|---|---|---|---|
| 1224 | offshoreroomz-hotel-agege | Budget | HTL-DM5I8Y | Agege | 25,000 | stand-in |
| 1225 | dipri-suites-festac | Budget | HTL-KTXAEW | Festac Town | 28,875 | stand-in |
| 1226 | rollykings-hotel-and-suites-badagry | Budget | HTL-0USGCD | Badagry | 19,800 | stand-in |
| 1227 | sun-on-hotel-opebi-ikeja | Boutique | HTL-B292C9 | Opebi, Ikeja | 22,000 | stand-in |
| 1228 | maple-hotel-lekki-phase-1 | Boutique | HTL-HHWL6W | Lekki Phase 1 | 90,000 | stand-in |
| 1229 | angel-hotel-victoria-island | Luxury | HTL-HGXBK5 | Victoria Island | 120,000 | stand-in |
| 1230 | aso-rock-hotel-ikotun | Budget | HTL-HYMGHZ | Ikotun | 40,000 | stand-in |
| 1231 | excellence-hotel-ogba | Boutique | HTL-O1EJFM | Ogba-Aguda, Ikeja | 81,000 | official |
| 1232 | greenbelt-hotel-and-suites-agege | Budget | HTL-WWWZTM | Agege | 33,000 | official |
| 1233 | sheriffyt-royale-hotel-ikorodu | Budget | HTL-NDALXV | Odogunyan, Ikorodu | 25,000 | official |
| 1234 | boss-hotels-suites-oshodi-isolo | Budget | HTL-JI0V2D | Oshodi-Isolo | 15,000 | stand-in |
| 1235 | brighams-suites-festac | Boutique | HTL-7XJVJ4 | Festac Town | 44,000 | stand-in |
| 1236 | hilton-euphoria-hotel-egbeda | Luxury | HTL-72ZRQI | Egbeda (Gowon Estate) | 56,925 | stand-in |
| 1237 | kingscelia-hotel-suites-yaba | Boutique | HTL-KKN9JQ | Yaba (Jibowu) | 40,000 | official |
| 1238 | class-suites-ogudu-ojota | Budget | HTL-PUJWKJ | Ogudu / Ojota | 22,800 | stand-in |
| 1239 | nimbus-nook-apartments-ikeja-gra | Apartment | HTL-VP5MJF | Ikeja GRA | 170,000 | official |
| 1240 | pearls-end-apartments-oniru | Apartment | HTL-GGTYY0 | Oniru, Victoria Island | 60,000 | official |
| 1241 | tw-residence-surulere | Apartment | HTL-2IUHIG | Iponri, Surulere | 230,000 | official |
| 1242 | debras-suites-badagry | Apartment | HTL-27PLT4 | Ajara-Topa, Badagry | 50,000 | official |
| 1243 | citiscape-apartment-opebi-ikeja | Apartment | HTL-9SJQBV | Opebi, Ikeja | 90,000 | stand-in |
| 1244 | diolux-serviced-apartments-sangotedo | Apartment | HTL-XXP91A | Sangotedo, Ajah | 85,000 | stand-in |
| 1245 | cozy-court-apartments-ogba-ikeja | Apartment | HTL-TZC4M8 | Ogba, Ikeja | 75,000 | stand-in |
| 1246 | the-residences-festac | Apartment | HTL-XT4CXS | Festac, Amuwo-Odofin | 60,000 | stand-in |
| 1247 | osborne-foreshore-estate-ikoyi | Apartment | HTL-8L9RBG | Osborne, Ikoyi | 110,000 | stand-in |
| 1248 | 1004-estate-victoria-island | Apartment | HTL-PVFTTI | Victoria Island | 135,000 | stand-in |

Per-property facts, sources, conflicts and flags: research-hotels.md + research-apartments.md in this batch folder; published subset in data entries 1224–1248 and migration 015, matching by construction (one assembler).

## Open flags

- Offshoreroomz Hotel: Reserve verified: Plistbooking Dec 2026-Jan 2027 calendar ₦25,000 (headline ₦25,875 incl. fees). No official website/social found; contacts/check-in withheld, stand-in image needed. Wikivoyage second source stale (2021) used for address/facilities only.
- Dipri Suites: Reserve verified: Plistbooking Super Executive calendar ₦28,875 Dec 2026-Jan 2027. Name is Dipri Suites (not Dipri Hotel). Address conflict U Close vs 204 Rd; breakfast and check-in conflicts, none official. No official site found; stand-in image needed.
- Rollykings Hotel and Suites: Reserve verified: Plistbooking calendar ₦19,800 Dec 2026-Jan 2027. Former official domain hijacked - never publish website. Phone conflicts, none official, withheld. Stand-in image needed.
- Sun On Hotel: Reserve verified: Plistbooking calendar ₦22,000 Dec 2026-Jan 2027. 3-star is aggregator claim only, starsConfirmed must be false. No official site found; stand-in image needed.
- Maple Hotel: Reserve verified: Plistbooking Standard calendar ₦90,000 Dec 2026-Jan 2027. Also trades as Maple Cottage. Do NOT confuse with Maple Lagos restaurant or Mapleview Ajah. 3-star aggregator claim only, starsConfirmed false. No official site; stand-in image needed.
- Angel Hotel: Reserve verified suite-only: Plistbooking Executive Suite ₦120,000 Dec 2026 - not a from-rate for standard rooms. 5-star Google claim only, starsConfirmed false. Official contacts from official site; second phone +234 803 309 9986 also official. No extractable official image; stand-in needed.
- Aso Rock Hotel: PRICE CORRECTED: reserve ₦17,000 could not be re-verified; current Plistbooking King Executive quote ₦40,000 Dec 2026 used. 3-star claim only, starsConfirmed false. No official web presence; stand-in image needed.
- Excellence Hotel and Conference Centre: Reserve verified Royal-Suite-only ₦81,000 Plistbooking Dec 2026 - not a from-rate. 3-star claim only, starsConfirmed false. Official image verified HTTP 200 image/jpeg 14 Dec 2026. Front office also +234 817 051 6370, info@excellencehotelonline.com.ng.
- Greenbelt Hotel and Suites: New. Standard ₦33,000 / Deluxe ₦38,500 current Bookdirect listing; official site shows no tariff. Official og:image verified HTTP 200 14 Dec 2026. No star claim.
- Sheriffyt Royale Hotel and Suites: New. Official price conflict: homepage Deluxe ₦25,000 vs Suites page ₦13,000 - higher figure used. 3-star claim only (one source 4), starsConfirmed false. Official image verified HTTP 200. Second phone 0909 567 4460, bookings@sheriffyt-royale.com.
- BOSS Hotels & Suites: New. Official site 2025-2026 posts: rooms from ₦15,000/night. No direct official image URL extractable; stand-in needed.
- Brighams Suites: New. BookDirect Royale ₦44,000/night tax-inclusive current; guide ₦40,000 close. 3-star Google claim only, starsConfirmed false. Phone conflicts withheld. Stand-in image needed.
- Hilton Euphoria Hotel: New. NAME CAUTION: no evidence of Hilton Hotels & Resorts affiliation - never imply brand membership. CrystalBeds Junior Suite ₦56,925 current; official site publishes no rates. 3-star claim only, starsConfirmed false. A Next Level Hotel listing shares the address - possible former name, verify at claim. Stand-in image needed.
- KingsCelia Hotel & Suites: New. Official Standard ₦40,000 paid at check-in; check-in/out 12:00/12:00 official. 3-star claim only, starsConfirmed false. Official image verified HTTP 200 image/webp 14 Dec 2026.
- Class Suites Ogudu: New. Plistbooking Executive calendar ₦22,800 Dec 2026. Official chain site confirms Ogudu branch; gallery images not branch-labelled so stand-in image needed. Distinct from class-apartments-opebi-ikeja already listed.
- Nimbus Nook Apartments: Official site prices Alpha from ₦170,000, Charlie ₦200,000, Bravo ₦220,000 (14 Dec 2026); Daily Post 14 Jul 2025 corroborates identity/facilities; City Spaces ₦220,000 matches Bravo. Official site says 24-hour check-in but no check-in/out times, so times omitted. Capacity conflict: aggregator/guide said 6, official says 4 - use 4. Image official, curl 200 image/jpeg.
- Pearls End Apartments: Official guide 7 Sep 2026 prices; later official guide Nov 2026 confirms operation. NPC Dec 2026 agent listings for named suites Phantom Moss/Ocean Breeze ₦105,000-₦107,825 (caution ₦50,000 on one) above official ~₦90,000 - agent/December markup, re-confirm ₦60,000 floor. 'Pelsand' NPC branding unproven. Do not publish booking@cozystay.com/NY footer template details or second footer phone without confirmation. Image official curl 200 (browser UA needed).
- T.W Residence: Official site + NPC listing 19 Nov 2026 both ₦230,000/day. Caution conflict: official ₦150,000 vs NPC ₦100,000 - use official. Official schema price range ₦180,000-₦250,000 vs visible from ₦230,000 - use visible. No house number verified. Not Abuja Tw-Residence. Image official curl 200 image/jpeg.
- Debra's Suites: Official booktala.com lists same 4 units/codes and fees; operator marketplace ads (updated ~early Dec 2026) quote ₦50,000/₦100,000 - price source is operator-placed, identity/facilities corroborated officially. Marketplace address No.1 Owolabani St, Agric Road unverified as property address; official footer Akoka address is operator office, do not publish as property. Image official curl 200 image/png.
- Citiscape Apartment: Batch-10 hold lifted: PlistBooking Dec 2026/Jan 2027 calendar ₦90,000/night studio, but same page price panel ₦93,150 - possible fees/markup, flag. Official site confirms identity/facilities/contacts; BookHotels corroborates address. Aggregator check-in/out conflict, omitted. No official image safely verified (batch-10 stock-image warning) - stand-in needed.
- Diolux Serviced Apartments: NPC page crawled 14 Dec 2026 ₦85,000/day (two units); Google Hotels/Booking-sourced entity and Tripadvisor list corroborate identity/facilities. Ignore ₦330,000/week and garbled ₦1,200,000/day monthly-format figure. Agent contact not official. Aggregator check-in/out omitted. No official image - stand-in.
- Cozy Court Apartments: NPC Ogba listings + BHR Hotel 2026 Ikeja guide both ₦75,000; BHR may derive from NPC, independence moderate. No official site/contacts/image - guide phone not published as official. Similar ₦120,000 listing may be same/similar unit, do not merge. Stand-in image.
- The Residences @ Festac: NPC Festac page 14 Dec 2026 multiple agent quotes; BusinessDay/Wikipedia corroborate building history (UPDC redevelopment, 192 vs 196 unit conflict). Lowest ₦60,000 listing has bed-count inconsistency; ₦70,000/₦80,000 may be more reliable comparators. Individual agents, no central operator/contacts/image verified. Stand-in.
- Osborne Foreshore Estate: NPC Ikoyi listings current 13 Dec 2026 (1-bed ₦110,000/day; estate average ₦280,000) + CW area guide + BuyRentLagos guide 7 Dec 2026 + LagosMove Ikoyi guide. ₦110,000 far below average - verify unit or consider ₦140,000 guide floor at claim. Many operators, no central contacts/image. Stand-in.
- 1004 Estate: NPC listings current 13 Dec 2026 ₦135,000 2-bed (caution ₦50,000) + CW VI guide + Airbnb unit corroboration. Dozens of landlords/agents, no single operator/contacts/image; aggregator check-in omitted. Stand-in.

## Batch 12 candidates

- Hotels: Sycomore Badagry ₦11,000, Procare Epe ₦31,625, Residency Isolo ₦94,600, Rita Lori Surulere ₦37,000 (reserves from batch-11 hotel research).
- Apartments: Core House Ogba, Prime Gold/Oak Yaba, SCAV Ikotun (verify official site); Iconic Towers VI held (utility-dispute report — verify before listing).
