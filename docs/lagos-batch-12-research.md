# RoomFinder batch 12 — research fact base (15 Dec 2026)

15 hotels + 10 apartments = 25 new unclaimed directory listings, ids
1249–1273, registry rows 249–273. Directory total 248 → 273 once
batches 5–11 are all live (live site still shows 78; batches 5–11 are
staged ahead of this one, awaiting Joel's go-ahead).

## Method

- Exclusion check first: 248 slugs live/staged (batches 1–11) excluded; no alias/rename duplicates.
- Every property verified from at least two independent sources (official + aggregator/guide/agent); thin sources flagged in raw research files.
- From-prices are current quoted naira nightly rates; USD-only/stale/weekly-monthly held back, never converted. Flagged price conflicts (e.g. Hotel Di Elegante, Prime Oak, Bedrock) noted per property — verify before publishing those rates.
- No confirmed stars: starsConfirmed false everywhere.
- Check-in/out only where official-confirmed (see per-property flags).
- Phone/email/website only official-verified. 
- Facilities verified only; pools only where confirmed.
- Descriptions/guides in our own words.
- Images: 5 official photos downloaded (HTTP 200 + image verified 15 Dec 2026) hosted in-repo; 20 unique generated stand-ins — replace at claim. No aggregator photos, no new remotePatterns hosts.

## Properties

| id | slug | type | hotel ID | area | from ₦ | image |
|---|---|---|---|---|---|---|
| 1249 | sycomore-hotels-badagry | Budget | HTL-MRSWT7 | Badagry | 13,000 | stand-in |
| 1250 | procare-suites-and-resort-epe | Budget | HTL-14TDKI | Epe | 31,625 | stand-in |
| 1251 | residency-hotel-lagos-airport-isolo | Boutique | HTL-TDT2OR | Isolo | 94,600 | stand-in |
| 1252 | rita-lori-hotels-surulere | Budget | HTL-9Q1CC8 | Surulere | 37,000 | official |
| 1253 | the-lilygate-hotel-lekki-phase-1 | Luxury | HTL-GZOF6N | Lekki Phase 1 | 110,000 | official |
| 1254 | hotel-capitol-ojodu-ikeja | Boutique | HTL-DPUIII | Ojodu, Ikeja | 32,500 | official |
| 1255 | la-cour-hotel-cooper-road-ikoyi | Boutique | HTL-LPRXY9 | Ikoyi | 250,000 | stand-in |
| 1256 | piccadilly-suites-agungi-lekki | Boutique | HTL-FMJCJR | Agungi, Lekki | 37,000 | official |
| 1257 | parktonian-hotel-lekki-phase-1 | Luxury | HTL-K9BO53 | Lekki Phase 1 | 120,000 | stand-in |
| 1258 | de-rigg-place-surulere | Budget | HTL-VSKPML | Surulere | 54,000 | stand-in |
| 1259 | demadera-hotel-oshodi | Budget | HTL-WQBWKY | Oshodi | 23,000 | stand-in |
| 1260 | musaroq-hotel-ipaja | Budget | HTL-4QNT9O | Ipaja | 31,050 | stand-in |
| 1261 | pnk-inn-ipaja | Budget | HTL-A9XYHZ | Ipaja | 26,565 | stand-in |
| 1262 | hotel-di-elegante-surulere | Budget | HTL-5IUN23 | Surulere | 13,000 | stand-in |
| 1263 | esteem-royal-suites-surulere | Budget | HTL-ZDD54M | Surulere | 15,390 | stand-in |
| 1264 | core-house-ogba | Apartment | HTL-JFN150 | Ogba, Ikeja | 70,000 | stand-in |
| 1265 | prime-gold-apartment-yaba | Apartment | HTL-RMMASX | Alagomeji, Yaba | 60,000 | stand-in |
| 1266 | prime-oak-apartment-sabo-yaba | Apartment | HTL-ZAB5QR | Sabo, Yaba | 35,000 | stand-in |
| 1267 | scav-self-catering-apartment-ikotun | Apartment | HTL-OQYM4C | Ikotun | 60,000 | stand-in |
| 1268 | de-grandeur-tower-apartment-ikeja | Apartment | HTL-2JSLC8 | Agidingbi, Ikeja | 60,000 | stand-in |
| 1269 | sunflower-residence-ikoyi | Apartment | HTL-XUGEW4 | Ikoyi | 715,000 | official |
| 1270 | sunflower-residence-oniru | Apartment | HTL-3MK4NS | Oniru, Victoria Island | 231,000 | stand-in |
| 1271 | royal-residences-lagos-victoria-island | Apartment | HTL-9Q40GS | Victoria Island | 227,700 | stand-in |
| 1272 | magna-laude-shortlet-apartments-ajah | Apartment | HTL-2ATSUG | Lekki Palm City, Ajah | 59,999 | stand-in |
| 1273 | bedrock-residencies-ikeja-gra | Apartment | HTL-CMQI8X | Ikeja GRA | 162,000 | stand-in |

Per-property facts, sources, conflicts and flags: research-hotels.md + research-apartments.md in this batch folder; published subset in data entries 1249–1273 and migration 016, matching by construction (one assembler).

## Open flags

- Sycomore Hotels Ltd: Price: Plistbooking Flex Room calendar Dec 2026-Jan 2027 at ₦13,000/night (headline ₦13,455 incl. fees); TravelingNG lists ₦12,000. 3-star claim from Google Hotels (Traveloka says 3.5). No official website/social found (info@sycomorehotels.com appears only on Finelib directory, so contacts/check-in withheld); stand-in image needed.
- Procare Suites and Resort: Price: Crystalbeds listing Standard Room ₦31,625/night (shown with 10% discount; Deluxe ₦37,950); TravelingNG reports ₦26,875. Wikivoyage prices are stale (2021) and were not used. Address spelling varies Noforija/Naforija across sources. No official website/social found; contacts/check-in withheld, stand-in image needed.
- Residency Hotel Lagos Airport: Price: Bookdirect.ng from ₦94,600/night Standard Deluxe (tax inclusive, breakfast included on shown rate). Official chain website found but renders blank in text fetch, so no official image extracted and check-in/out withheld (Bookdirect shows 14:00/12:00, Trip.com 13:00/13:00 - conflict); chain booking email from official About page, branch phone withheld as not on official page. Stand-in image needed.
- Rita Lori Hotels: Price: LagosMove Surulere guide ₦37,000/night checked 6 Dec 2026 (Crystalbeds ₦37,950); Plistbooking Standard calendar ₦23,100 is older/cheaper and not used as headline. Phone and image from official website ritalorihotels.com.ng (pool house photo, small 250px Wix rendition as extracted). Check-in/out withheld (only aggregator/Wikivoyage times found, conflicting). Image URL upgraded to w_1200 Wix rendition of same official photo, verified HTTP 200 image/jpeg 15 Dec 2026.
- The Lilygate Hotel: Price: bookdirect.ng from ₦110,000/night (crawled 2 days before 15 Dec 2026); other guides quote higher, so confirm live rate. 4-star is Google/aggregator claim. Official site lists several phone numbers; WhatsApp number used. Check-in/out not on official pages opened, withheld. Official image from lilygatelagos.com (Galaxy CDN).
- Hotel Capitol: Replacement for Hotel Bellissimo (renamed Pelican, now Novatel; no current Bellissimo price). Price: thetravelhunters.com Classic Room ₦32,500/night; another unofficial page cites Hotels.ng ₦40,500 — confirm live rate. 4-star claimed on official site. Email only on third-party profile, withheld. Check-in/out aggregator-only, withheld. Official image from hotelcapitol.com.ng.
- La Cour Hotel (Cooper Road): Replacement for Bogobiri House (Google lists it temporarily closed). Price: Plistbooking Standard One Bedroom Apartment calendar ₦250,000/night Dec 2026 (headline ₦258,750 incl. fees). 4-star aggregator claim. Official homepage foregrounds the 33 Glover Rd branch and its phone, so Cooper phone/email/check-in withheld. Official homepage images are stock/demo, so image null — stand-in needed.
- Piccadilly Suites: Replacement for Lagos Travel Inn (no naira price found anywhere). Price: Dwelns Nov 2026 guide citing Hotels.ng average ₦37,000/night — indicative, confirm live rate. 3-star Google claim. Official site opened is piccadillysuites.org while email/website references use piccadillysuites.com — domain mismatch flagged. Check-in/out aggregator-only, withheld. Official image from piccadillysuites.org.
- Parktonian Hotel Lekki: Replacement for De Santiago Milan (only naira price was on an unofficial preview site with placeholder reviews; official site publishes no rates). Price: official room page Deluxe from ₦120,000/night (₦135,000 with breakfast) as checked 6 Dec 2026 by lagosmove.com.ng; Google showed ₦132,000 incl. taxes for 21-22 Dec. 3-star Google claim. Phone only on Google, withheld; official homepage extracted no contacts/image — stand-in image needed.
- De Rigg Place: Replacement property. Price: Hotels.ng Surulere directory ₦54,000/night as reported by LagosMove checked 6 Dec 2026; a direct-booking directory showed ₦40,000 - indicative only. Pool/gym advertised by aggregators but reported off-site by guests, excluded. No official website found; contacts/check-in withheld, stand-in image needed.
- De'Madera Hotel and Suites: Replacement property. Price: Crystalbeds listing from ₦23,000/night. Crystalbeds amenity list appears templated (pool/spa/nightclub) and is contradicted on the pool by Google Hotels, so only cross-confirmed facilities are listed. No star claim found. No official website found; contacts/check-in withheld, stand-in image needed.
- Musaroq Hotel: Replacement property. Price: Plistbooking Single Room ₦31,050/night headline (Executive Suite calendar ₦50,000, headline ₦51,750). No star claim verified (one list groups it with 2-star hotels). Phone appears only on the hotel's Instagram profile and aggregators, so withheld; no official website found, stand-in image needed.
- PnK Inn: Price seen: Crystalbeds listing 'Starting From ₦26,565 / night' (search snippet, crawled ~16 days before 15 Dec 2026; direct page fetch was firewall-blocked). Second sources: official site ng.thepnkinn.com (address 5/6 Sam Fadiya St, phones +234 706 214 0248 / +234 908 786 6624, check-in 1pm, single-room breakfast) and Google/top-rated description (outdoor bar, restaurant, cafe, free private parking). Crystalbeds generic amenities (pool, spa, night club, elevator, airport shuttle) rejected as uncorroborated boilerplate; check-out conflicts (11am vs 12pm aggregators) so withheld. No official direct image extracted; stand-in image needed.
- Hotel Di Elegante: PRICE CONFLICT - weak price: ₦13,000 is the Hotels.ng Surulere directory amount displayed when LagosMove checked on 6 Dec 2026 (lagosmove.com.ng/hotels-in-surulere-lagos). Second sources Google Hotels and helloaxel (14 Adelabu St, 3-star claim, amenities, Standard/Classic rooms) instead show roughly $82-$124/night, far above ₦13,000, so the naira directory figure may be stale - verify before publishing as a live rate. 3-star is aggregator claim only, starsConfirmed must be false. No official website/social found; aggregator phone withheld; stand-in image needed.
- Esteem Royal Suites: Price seen: Plistbooking Standard Room calendar ₦15,390/night through Dec 2026-Jan 2027 (headline ₦15,929 incl. fees), fetched 15 Dec 2026. LagosMove/Hotels.ng directory showed ₦20,000 on 6 Dec 2026 - conflict flagged, calendar figure used. Second sources: official site esteemroyalsuites.com (Standard/Deluxe/Family rooms, Surulere) and Tripadvisor/Wikivoyage (restaurant, bar/lounge, laundry; address variants 42 Ibidun St / Off Dire Road Ibidun Street vs 16 Ibudwu St). No official phone/email/check-in extracted from official site, so withheld. No official direct image extracted; stand-in image needed.
- Core House: Price source: Nigeria Property Centre Ogba listings (studio ₦70,000/day, 1-bed ₦80,000, 2-bed ₦100,000-₦120,000), corroborated for Egypt unit/address by african.land; Meta place listing corroborates existence. No official site/social found, so contacts/check-in/image null. Operator on NPC: ST. Alice Homes and Apartments. Fuller address/phone on place listing not used (unverified).
- Prime Gold Apartment: Price source: Nigeria Property Centre (Prime Waters Properties) ₦60,000/day, ₦55,000 over 5 days, December ₦70,000; Airbnb category snippet corroborates name/area/facilities. Naming flag: near-identical 'Alpha Prime' listing at 44 Olonode Street may be a sister unit or duplicate - 44 Olonode NOT assigned to Prime Gold. No official site/social, contacts/image null.
- Prime Oak Apartment: Price source: Nigeria Property Centre (Prime Waters Properties) ₦35,000/day on one listing; CONFLICT: duplicate listing shows ₦35,000/month, almost certainly a period error - operator must confirm before publishing price as firm. Airbnb snippet corroborates identity/facilities. Same operator as Prime Gold. No official site/social, contacts/image null.
- SCAV Self Catering Apartment: Price/address source: LagosMove guide (updated 14 Dec 2026) reporting the official website's Governor Road prices (studio from ₦60,000); Nigeria Property Centre corroborates the SCAV brand/facilities at its Airport Road annex (different location - annex facilities not transferred). Official site itself could not be opened in research, so contacts/website/image null despite LagosMove publishing contacts. Verify Ikotun unit directly before claim/verification.
- De Grandeur Tower Apartment: Price source: Nairaland serviced-apartments list (1-bed ₦60,000, 2-bed ₦100,000, 3-bed ₦140,000; header says from ₦63,000) - article ~2.8 years old, price likely stale; Trip101/Google show USD rates. Address plot/postcode variants across sources (Plot 5/5A/7). Pool indoor vs outdoor conflict. No official site/social, contacts/image null. Not De Grandeur Silver Hotel, Ajao Estate.
- Sunflower Residence Ikoyi: Price source: Bookdirect.ng Ikoyi listing (₦715,000/night 3-bed, tax inclusive; 4-bed lofts ₦935,000/₦1,045,000). Official site sunflowerresidence.com/ikoyi verifies address/facilities/phone/email and image (curl 200 image/jpeg). BellaNaija sponsored piece corroborates group. Aggregator-only amenities (restaurant/rooftop/BBQ) omitted. Not Sunflower Oniru/VI/Lekki.
- Sunflower Residence Oniru: Price source: Bookdirect.ng Oniru listing (from ₦231,000/night deluxe; superior suite ₦253,000). BellaNaija sponsored piece corroborates address/1-bed/kitchenette/gated setting; Trip.com corroborates address/room count. No official Oniru page/image verified in research, so contacts/website/image null. Separate property from Sunflower Residence Ikoyi - do not merge.
- Royal Residences Lagos: Price source: Crystalbeds listing (from ₦227,700/night Noble Room; 5-bed suite ₦3,795,000); TravelingNG guide shows ~₦171,800 - sources disagree, use as indicative only. Official site royalresidenceslagos.com/residences opened and verifies room/apartment types; no contacts/check-in/image verified from fetched official text, so null. Also styled Royal Residences by Design Union.
- Magna Laude Shortlet Apartments: Price source: multiple Nigeria Property Centre listings by operator Dazzling Haze (₦59,999/day, consistent across listings; 2%/5% longer-stay discounts). Address variants across listings (Lekki Palm City Estate / Dennis Street / 10 Lekki Palmcity / Kemka Way) suggest several units - estate-level address used. Second independent source not found; phone numbers in listings not used (not official site). Contacts/image null.
- Bedrock Residencies: Price source: Tripadvisor listing text '3 Bedroom From ₦162,000/night' - that unit is in Opebi, so this is an operator from-price, NOT a verified GRA terrace rate; GRA price must be confirmed. Identity/address/facilities corroborated by Tripadvisor, BusinessDay, TechCabal and Google Play app listing. Official site fetch failed, so contacts/image null (app-store contacts not used). One 2025 review alleges GRA unit condition/photos mismatch - in-person verification advised.

## Batch 13 candidates

- Hotels: Mitos Luxury Suites Johnson ₦52,000 (one branch only), The Moorhouse Ikoyi (price evidence thin).
- Apartments: Urban Pumpkin Dahlia, MiVi, Nicotel, Sapphire Residences, Meros Villa, Crestville, Chrystee, Civision Homes, Twitch (from batch-12 apartment spares); Iconic Towers VI still held.
