# RoomFinder batch 9 — research fact base (12 Dec 2026)

15 hotels + 10 apartments = 25 new unclaimed directory listings, ids
1174–1198, registry rows 174–198. Directory total 173 → 198 once
batches 5–9 are all live (live site still shows 78; batches 5, 6, 7
and 8 are staged ahead of this one, awaiting Joel's go-ahead to
process the fresh clone).

## Method

- Registry/exclusion check first: 173 slugs already live/staged
  (batches 1–8) excluded; no batch-9 property is an alias/rename of a
  listed property. Hard registry rules respected (Mövenpick =
  Southern Sun Ikoyi alias; De Rembrandt = De Renaissance; Festival
  Hotel = formerly Golden Tulip Festac; Maison Fahrenheit =
  Fahrenheit Lofts, one property; The George vs George Residence
  separate; Elomaz Maryland independent; no "Whitewood Hotel"; ibis
  Lagos Airport separate from ibis Lagos Ikeja).
- Every property verified from at least two independent sources
  (official website/socials + aggregator/guide). Thin second sources
  are flagged per property in the raw research files and below.
- From-prices are quoted current naira nightly rates (official site
  or December 2026 booking-platform calendars). USD/GBP/EUR-only,
  weekly/monthly-only and stale pre-2025 rates were held back, never
  converted or divided.
- No confirmed star rating in this batch: every figure is
  aggregator-reported, self-described or disputed, so
  `starsConfirmed` is false everywhere and stars are never displayed.
- Check-in/out: none confirmed on an official site, so none is
  published. Aggregator/template figures stay in the raw research.
- Phone/email/website only where verified on official pages.
  Expired/unfetchable domains are never published (templecottage.com
  expired/for sale; karma.com.ng unfetchable; icempireshortlet.com
  HTTP 406).
- Facilities only where verified for that property. Pools only where
  confirmed (Esporta, Watercress, Cromwell, De Prince, Hillsbay,
  Clayhall, CityView, Fulham guide-reported, IcEmpire). CrystalBeds'
  site-wide template amenities/house rules were never copied as
  property facts.
- Descriptions and guide paragraphs are written in our own words.
- Images: official photos only, never aggregator photos. 7 official
  photos downloaded and hosted in-repo at
  `public/images/hotels/<slug>.jpg` (The GuestHouse Ikoyi — official
  site slider; Watercress; The Snug; De Prince; Five Clover
  Monastery; Hillsbay; Clayhall — SRS official About image, confirm
  it depicts Clayhall). 18 properties had no usable official photo
  and use a unique generated stand-in at the same path, to be
  replaced with a real photo at claim time. No new
  `remotePatterns` hosts (cap 50, currently 39).

## The 25 listings

| id | Property | Slug | Hotel ID | From-price |
|---|---|---|---|---|
| 1174 | The GuestHouse Ikoyi | `the-guesthouse-ikoyi` | HTL-JKD5Y8 | ₦190,000 |
| 1175 | Esporta Suites Ikeja GRA | `esporta-suites-ikeja-gra` | HTL-WW2CNQ | ₦64,800 |
| 1176 | Watercress Hotels & Events | `watercress-hotels-ikeja` | HTL-0R3KDP | ₦160,000 |
| 1177 | Pearl Wood Hotels Ikeja | `pearl-wood-hotels-ikeja` | HTL-2PJLUD | ₦40,000 |
| 1178 | Temple Cottage Hotel | `temple-cottage-hotel-victoria-island` | HTL-7UZXCN | ₦50,000 |
| 1179 | The Snug | `the-snug-yaba` | HTL-763VID | ₦30,000 |
| 1180 | Opera Classic Suite | `opera-classic-suite-festac` | HTL-AJFPV1 | ₦25,000 |
| 1181 | Grand Churchill Luxury Hotel | `grand-churchill-luxury-hotel-surulere` | HTL-ZS81TM | ₦60,000 |
| 1182 | The Cromwell Courtyard Hotel | `the-cromwell-courtyard-hotel-ikeja-gra` | HTL-MJ9OXH | ₦63,000 |
| 1183 | De Prince Hotel & Suites | `de-prince-hotel-and-suites-ikorodu` | HTL-M4C779 | ₦30,000 |
| 1184 | Karma Hotel | `karma-hotel-apapa` | HTL-K338I9 | ₦45,000 |
| 1185 | Five Clover Hotel, Monastery | `five-clover-hotel-monastery-sangotedo` | HTL-GELSSY | ₦42,400 |
| 1186 | Diamond Hotel | `diamond-hotel-anthony-maryland` | HTL-Z9HRLN | ₦35,000 |
| 1187 | City Nest Hotel | `city-nest-hotel-ajah` | HTL-IBLX00 | ₦22,800 |
| 1188 | Hillsbay Hotels | `hillsbay-hotels-abraham-adesanya-ajah` | HTL-IHRZJI | ₦81,000 |
| 1189 | Clayhall by SRS | `clayhall-by-srs-ikoyi` | HTL-K7B0MX | ₦1,000,000 |
| 1190 | Metro Apartments | `metro-apartments-victoria-island` | HTL-3TYRAK | ₦442,750 |
| 1191 | CityView Penthouse | `cityview-penthouse-lekki-phase-1` | HTL-4VVBUH | ₦235,000 |
| 1192 | Fulham Serviced Apartments | `fulham-serviced-apartments-ikoyi` | HTL-A3LTLP | ₦200,000 |
| 1193 | Somerset Suites and Apartments | `somerset-suites-and-apartments-ikoyi` | HTL-T29NFL | ₦145,475 |
| 1194 | Mex Apartment | `mex-apartment-ikoyi` | HTL-HK6ROH | ₦265,650 |
| 1195 | Blue Bell Suites | `blue-bell-suites-lekki` | HTL-Q39V4S | ₦240,350 |
| 1196 | GreatLance Apartments | `greatlance-apartments-surulere` | HTL-NBPYQ5 | ₦101,200 |
| 1197 | IcEmpire Signature | `icempire-signature-ifako-ijaiye` | HTL-V3X584 | ₦100,000 |
| 1198 | HASB Apartments | `hasb-apartments-mushin` | HTL-8ICPDN | ₦48,829 |

Per-property facts (address, area, type, stars, contacts,
check-in/out, amenities, image source + verification, sources) are
in the raw research files kept with the staged batch
(`research-hotels.md`, `research-apartments.md`, 12 Dec 2026); the
published entries carry only the verified subset.

## Coverage

Hotels: Ikoyi, Ikeja GRA ×2, Allen, Airport Road, Victoria Island,
Yaba, Festac, Surulere, Ikorodu, Apapa (first new Apapa listing
beyond Rockview), Sangotedo, Anthony/Maryland, Ajah ×2. Apartments:
Ikoyi ×4, Victoria Island, Lekki Phase 1, Lekki/Eti-Osa, Surulere,
Ifako-Ijaiye, Mushin. Epe and Badagry remain uncovered — no
property there met the two-source + current-naira standard.

## Renames, substitutions and holds

- 9 of 10 starting hotel candidates listed; City End Ikorodu held
  (no quoted naira rate). Discovery hotels: De Prince, Karma, Five
  Clover Monastery, Diamond, City Nest, Hillsbay.
- Apartment candidates Clayhall and Metro listed; God's Touch RFK,
  The Metropolis Lekki and De Grandeur Tower held again (no quoted
  naira nightly rate); Escalade Homes still single-source; Lexy
  Integrated no usable source.
- Held back with reasons (batch-10 candidates): City End Ikorodu,
  Beni Gold VI, LimeRidge Ikoyi/Osborne, BeeSprings Surulere
  (= formerly Suru Express Surulere), Pearlwort Alausa, The
  Lilygate, RingRuby Sangotedo, Carliza Apapa, Seattle/Pier Harbour
  (SRS), Millennium, Fraser Suites, Sapphire ×2, Linkview, Sid
  Shortlet, Apartment 60, Paradise Magodo, Royal Residences
  (hotel-room rate), single-source CrystalBeds leads. Emerald Court
  dropped — Abeokuta, not Lagos.
- Aliases/conflicts recorded in the registry additions: Pearl Wood
  ≠ Pearlwort; Esporta/Five Clover/Diamond/SRS branch sets; Somerset
  Ikoyi ≠ Somerset Surulere; IcEmpire two locations; Blue Bell
  address conflict; Clayhall address conflict (official Temple Road
  used); Temple Cottage expired domain; Grand Churchill spelling;
  Watercress tariff order.

## Open flags for Joel / the hotels

1. **The Colossus Lagos "Maryland"** — Plistbooking now lists a
   Maryland address (4 Sheraton Link Road) with Dec 2026 rates,
   contradicting batch 8's Opebi/mapping-error finding. Confirm
   second branch vs relocation vs bad listing before any second row.
2. **Clayhall by SRS** — ₦1,000,000/night with a 20-night minimum;
   confirm the SRS About-page photo depicts Clayhall.
3. **Metro Apartments VI** — reported transitioning to long-term
   leasing; confirm nightly stays still offered.
4. **The GuestHouse Ikoyi** — official tariff (₦190,000+) vs ~$37
   aggregator rates; price-to-room mapping ambiguous.
5. **Blue Bell Suites** — street address conflict; only area
   published.
6. **Thin verification** — Fulham, Somerset Ikoyi, Mex, HASB
   (second source is a directory/place record); re-verify at claim.
7. **Push/DB backlog** — batches 5–9 staged awaiting Joel's
   go-ahead; migrations 007–013 will all need manual Supabase SQL
   Editor runs (DB still 35 rows; apply-migrations workflow not in
   repo, secret not set).
