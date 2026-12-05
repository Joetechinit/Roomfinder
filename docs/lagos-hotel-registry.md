# RoomFinder — Lagos Hotel Registry (master duplicate-prevention list)

**Purpose:** Every real hotel added to the RoomFinder directory is recorded here FIRST, so no hotel is ever listed twice. Check this file before researching any new batch. Add new hotels in batch order with the batch number and date.

**Rule:** one row per real property. Two branches of the same brand in different locations are two rows (e.g. the two De Phantom branches). A rebrand keeps one row — update the name and record the old name as an alias (see Mövenpick below).

**Status key:** `researched` = facts gathered (see `docs/lagos-batch-1-research.md`); `listed` = live on the directory as unclaimed; `claimed` = owner claimed it; `verified` = RoomFinder team verified it in person (only then does it appear at the top as bookable).

## Batch 1 — researched 4 Dec 2026, listed 4 Dec 2026 (10 hotels)

| # | Hotel name | Area | Suggested slug | Status |
|---|---|---|---|---|
| 1 | Eko Hotels & Suites | Victoria Island | eko-hotels-and-suites | listed |
| 2 | Radisson Blu Anchorage Hotel | Victoria Island | radisson-blu-anchorage-hotel | listed |
| 3 | The Wheatbaker | Ikoyi | the-wheatbaker | listed |
| 4 | Mövenpick Hotel Ikoyi Lagos (formerly Southern Sun Ikoyi) | Ikoyi | movenpick-hotel-ikoyi-lagos | listed |
| 5 | Sheraton Lagos Hotel | Ikeja GRA | sheraton-lagos-hotel | listed |
| 6 | Four Points by Sheraton Lagos | Oniru, Victoria Island (Lekki axis) | four-points-by-sheraton-lagos | listed |
| 7 | Ibis Lagos Ikeja | Ikeja | ibis-lagos-ikeja | listed |
| 8 | Rockview Hotel Apapa | Apapa GRA | rockview-hotel-apapa | listed |
| 9 | De Phantom Continental Hotel Chevron | Chevron Drive, Lekki | de-phantom-continental-hotel-chevron | listed |
| 10 | De Phantom Continental Hotel Ikate | Ikate, Lekki Phase 1 | de-phantom-continental-hotel-ikate | listed |

## Batch 2 — researched 5 Dec 2026, listed 5 Dec 2026 (15 hotels + 10 apartments)

| # | Property | Area | Suggested slug | Status |
|---|---|---|---|---|
| 11 | Lagos Continental Hotel | Victoria Island | lagos-continental-hotel | listed |
| 12 | Federal Palace Hotel & Casino | Victoria Island | federal-palace-hotel-and-casino | listed |
| 13 | Lagos Oriental Hotel | Victoria Island | lagos-oriental-hotel | listed |
| 14 | Park Inn by Radisson Serviced Apartments, Lagos Victoria Island | Victoria Island | park-inn-by-radisson-lagos-victoria-island | listed |
| 15 | Radisson Hotel, Lagos Ikeja | Ikeja GRA | radisson-hotel-lagos-ikeja | listed |
| 16 | Protea Hotel by Marriott Ikeja Select | Ikeja | protea-hotel-ikeja-select | listed |
| 17 | Maison Fahrenheit (formerly Fahrenheit Lofts) | Victoria Island | maison-fahrenheit | listed |
| 18 | Welcome Centre Hotels | Ikeja | welcome-centre-hotels | listed |
| 19 | De Rembrandt Hotels & Suites (formerly De Renaissance Hotel) | Ikeja GRA | de-rembrandt-hotels-and-suites | listed |
| 20 | Festival Hotel Conference Centre & Spa (formerly Golden Tulip Festac Lagos) | Festac Town | festival-hotel-festac-lagos | listed |
| 21 | The Blowfish Hotel | Victoria Island | the-blowfish-hotel | listed |
| 22 | Leawood Hotel | Ajah | leawood-hotel | listed |
| 23 | ibis Lagos Airport | Ajao Estate | ibis-lagos-airport | listed |
| 24 | Elomaz Hotel (NOT Best Western Plus — that is Asaba) | Maryland | elomaz-hotel-maryland | listed |
| 25 | The George | Ikoyi | the-george-hotel-ikoyi | listed |
| 26 | Amber Residence Ikoyi | Ikoyi | amber-residence-ikoyi | listed |
| 27 | Beni Apartments | Victoria Island | beni-apartments | listed |
| 28 | The Avenue Suites | Victoria Island | the-avenue-suites | listed |
| 29 | Pearl Court Residence | Ikoyi | pearl-court-residence | listed |
| 30 | The Habitat Suites | Lekki Phase 1 | the-habitat-suites-lekki | listed |
| 31 | Villa Angelia | Ikoyi | villa-angelia-ikoyi | listed |
| 32 | Limewood Villa | Lekki Phase 1 | limewood-villa | listed |
| 33 | George Residence | Ikoyi | george-residence-ikoyi | listed |
| 34 | Proof Residence | Lekki Phase 1 | proof-residence | listed |
| 35 | Dominion Court Apartments | Ojodu Berger | dominion-court-apartments | listed |

## Names to AVOID (collisions / confusion)

- **Lagos Continental Hotel** — was held back in batch 1 because the invented demo "Lagos Continental Suites" was confusingly similar. The demo was retired with migration 003, so the real hotel is now listed (row 11). Remove this warning when the demo is gone from all live copies — it is.
- **Ibis Lagos Airport (Ajao Estate)** — listed (row 23) as a separate Accor-flagged property from Ibis Lagos Ikeja (Toyin Street). Never merge the two. Its Accor affiliation is uncertain (Accor property page returns HTTP 410) — phone-check before publishing it as Accor-branded.
- **Southern Sun Ikoyi** — old brand name of Mövenpick Hotel Ikoyi Lagos (row 4). It is an alias, not a separate hotel. Never add it as its own row.
- **The George vs George Residence** — two different properties, both listed in batch 2. The George is a five-star boutique hotel at 30 Lugard Avenue, Ikoyi (row 25). George Residence is a serviced-apartment operator, head office 6 Olufemi Pedro Street, Parkview Estate, Ikoyi (row 33). Never merge.
- **Maison Fahrenheit** — ONE property, listed once as a hotel (row 17). It was researched twice (hotel + apartment) because it is a boutique hotel with apartment-style suites. Never add a second "Maison Fahrenheit" apartment row.
- **De Renaissance Hotel / Golden Tulip Festac / Fahrenheit Lofts** — old names of De Rembrandt (row 19), Festival Hotel (row 20) and Maison Fahrenheit (row 17). Aliases, not separate hotels.
- **Best Western Plus Elomaz Hotel** — in Asaba, Delta State, NOT Lagos. The Lagos property is the independent Elomaz Hotel, Maryland (row 24). Never publish the Maryland hotel as Best Western Plus.
- **"Whitewood Hotel, Lekki"** — no such Lagos hotel could be verified. Do not add it. The similar-sounding real hotel is Leawood Hotel, Ajah (row 22).

## Batch log

- **Batch 1** — 4 Dec 2026 — 10 hotels (above). Research: `docs/lagos-batch-1-research.md`.
- **Batch 2** — 5 Dec 2026 — 15 hotels + 10 apartments (rows 11–35 above). Research: `docs/lagos-batch-2-research.md`. First batch under the daily-25 rule.
- **Image fix** — 5 Dec 2026 — verified official photos added for 7 listings that had none: De Phantom Chevron (night exterior with signage, Wayback capture of the hotel's own site; migration 006), Welcome Centre Hotels (Wayback capture of its own site), The Blowfish Hotel (own official site), Leawood Hotel (Ace Lounge photo from its official Instagram @leawoodhotels, hosted in-repo at /images/hotels/leawood-hotel.jpg), ibis Lagos Airport (Accor's own CDN, hotel 6708 hero), Beni Apartments + Pearl Court Residence (Wayback captures of their own sites). Still without a verified official photo: De Phantom Ikate and Amber Residence Ikoyi — per Joel's instruction (5 Dec 2026) both now have generated stand-in images hosted in-repo (Ikate: /images/hotels/de-phantom-ikate.jpg, migration 006; Amber: /images/hotels/amber-residence-ikoyi.jpg, migration 005), each unique to its hotel; replace with real photos from the hotels at claim time. Also fixed: `next.config.mjs` remotePatterns was missing 20 image hosts (incl. all batch-2 hosts), so those photos returned 400 from the image optimizer and never displayed; all now allowlisted.
- **Batch 3** — not started. Next 15 hotels + 10 apartments; check this file first.
