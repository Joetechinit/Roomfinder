# RoomFinder batch 10 — research fact base (13 Dec 2026)

15 hotels + 10 apartments = 25 new unclaimed directory listings, ids
1199–1223, registry rows 199–223. Directory total 198 → 223 once
batches 5–10 are all live (live site still shows 78; batches 5–9 are
staged ahead of this one, awaiting Joel's go-ahead to process the
fresh clone).

## Method

- Registry/exclusion check first: 198 slugs already live/staged
  (batches 1–9) excluded; no batch-10 property is an alias/rename of
  a listed property. Hard registry rules and batch-9 Names-to-AVOID
  respected (see registry additions).
- Every property verified from at least two independent sources
  (official website/socials + aggregator/guide/agent listings). Thin
  second sources flagged (Erere Homes).
- From-prices are quoted current naira nightly rates (official tariff
  or December 2026 booking calendars/agent quotes). USD/GBP-only,
  weekly/monthly-only and stale pre-2025 rates held back, never
  converted or divided. Conflicts and minimum stays noted per entry
  in the data file guide text.
- No confirmed star rating: starsConfirmed false everywhere.
- Check-in/out published only where official-confirmed: Erere Homes
  3 PM/11 AM, BOF Residences 2 PM/noon. Aggregator figures stay in
  the raw research files.
- Phone/email/website only where verified on official pages. Ivy Epe
  phone conflicted — omitted. Hijacked/expired domains never
  published (adeloosuites.com, rollykingshotel.com, viveeaura.com).
- Facilities only where verified; pools only where confirmed.
  CrystalBeds template amenities never copied as property facts.
- Descriptions and guide paragraphs in our own words.
- Images: 12 official photos downloaded (HTTP 200 + image type
  verified 13 Dec 2026) and hosted in-repo; 13 unique generated
  stand-ins where no official photo could be verified — replace
  with real photos at claim time. No aggregator photos. No new
  remotePatterns hosts (cap 50, currently 39).

## Properties

| id | slug | type | hotel ID | area | from ₦ | image |
|---|---|---|---|---|---|---|
| 1199 | the-cordis-hotel-ikeja | Luxury | HTL-KKSQ25 | Alausa, Ikeja | 140,000 | stand-in |
| 1200 | ringruby-hotel-united-estate-sangotedo | Boutique | HTL-VEMH2E | Sangotedo, Ajah | 47,187 | official |
| 1201 | ringruby-hotel-oduduwa-way-ikeja-gra | Boutique | HTL-ACDZ5H | Ikeja GRA | 75,375 | official |
| 1202 | somerset-suites-surulere | Budget | HTL-6B1CA3 | Surulere | 37,625 | official |
| 1203 | five-clover-inn-abijo-gra | Budget | HTL-2OMIAG | Abijo, Lekki–Epe Expressway | 20,000 | stand-in |
| 1204 | ivy-hotel-epe | Boutique | HTL-HE8AC8 | Poka/Noforija, Epe | 40,000 | official |
| 1205 | timeless-beach-resort-okun-ajah | Luxury | HTL-17JVAD | Okun-Ajah, Ajah | 85,000 | official |
| 1206 | ellyxville-hotel-lekki-phase-1 | Boutique | HTL-4CD56P | Lekki Phase 1 | 60,000 | official |
| 1207 | ambience-hotel-and-resort-magodo | Boutique | HTL-2HT2PB | Magodo Phase II GRA | 61,000 | stand-in |
| 1208 | hadmof-hotel-and-suites-ikeja | Boutique | HTL-QY3IZS | Ikeja (Alausa side) | 60,000 | stand-in |
| 1209 | villa-maxili-hotel-egbeda | Boutique | HTL-W5VJR7 | Egbeda, Alimosho | 29,500 | official |
| 1210 | formula-2-hotel-ajao-estate | Budget | HTL-RM6DTQ | Ajao Estate, Oshodi-Isolo | 35,000 | official |
| 1211 | place2be-hotel-iyana-ipaja | Budget | HTL-G9IDKF | Iyana-Ipaja, Alimosho | 20,350 | stand-in |
| 1212 | royal-terrace-hotel-and-towers-isolo | Budget | HTL-HD9CZY | Oke-Afa, Isolo | 25,000 | stand-in |
| 1213 | cynergy-suites-apapa | Budget | HTL-P6DAWN | Apapa Quays | 14,700 | stand-in |
| 1214 | the-metropolis-lekki | Apartment | HTL-2E1YID | Lekki Phase 1 | 260,000 | stand-in |
| 1215 | icempire-signature-ogba | Apartment | HTL-GZID4V | Ogba, Ikeja | 100,000 | official |
| 1216 | pcg-homes-oniru | Apartment | HTL-6QAK4P | Oniru, Victoria Island | 150,000 | stand-in |
| 1217 | bluewater-sapphire-tower-oniru | Apartment | HTL-28P5Y5 | Oniru, Victoria Island | 125,000 | official |
| 1218 | erere-homes-ajah | Apartment | HTL-0I9M45 | Ajah (Royal Gardens Estate) | 100,000 | stand-in |
| 1219 | bof-residences-akoka-yaba | Apartment | HTL-TLFKMA | Akoka, Yaba | 150,000 | official |
| 1220 | tobby-royal-suites-opebi-ikeja | Apartment | HTL-LSPEN5 | Opebi, Ikeja | 40,000 | official |
| 1221 | milestone-boutique-apartments-omole-ikeja | Apartment | HTL-HZNJ78 | Omole Phase 1, Ikeja | 85,000 | stand-in |
| 1222 | the-milton-apartments-oregun-ikeja | Apartment | HTL-H7RNDN | Oregun, Ikeja | 45,000 | stand-in |
| 1223 | adunola-villa-surulere | Apartment | HTL-92MIL6 | Surulere (Bode Thomas/Akerele axis) | 65,000 | stand-in |

Per-property facts (address, stars claim, website/phone/email,
check-in/out, amenities, image URL + verification, sources, price
conflicts) are in the raw research files research-hotels.md and
research-apartments.md for this batch; the published subset is in
data/real-hotels.ts entries 1199–1223 and migration
014_batch_10_directory.sql, which match by construction (one
assembler source).

## Renames / substitutions / holds

- RingRuby branch confusion resolved: United Estate Sangotedo and
  Oduduwa Way Ikeja GRA listed as separate rows; Value County and
  Eso Close branches not listed. Plistbooking RingRuby Sangotedo
  prices rejected (branch unstated, match neither official tariff).
- Somerset Surulere listed as its own property (≠ Somerset Ikoyi);
  Five Clover Inn Abijo listed (≠ Monastery/Ilupeju); IcEmpire Ogba
  listed (≠ Ifako-Ijaiye; official site now loads); Metropolis
  Lekki hold lifted by a quoted ₦260,000/day 3-bed agent rate.
- Still held (re-verified 13 Dec): City End Ikorodu, Beni Gold VI,
  LimeRidge Osborne, BeeSprings Surulere, Pearlwort Alausa, The
  Lilygate, Carliza Apapa (stale), Paradise Beach Resort, Esporta
  Magodo/Yaba, Five Clover Ilupeju, Diamond Bucknor/Alimosho, The
  Nest Ikeja GRA, De Prince Guest House Ikoyi; God's Touch RFK,
  Escalade Homes, De Grandeur Tower, Seattle/Pier Harbour SRS,
  Linkview, Apartment 60, Paradise Magodo; The Colossus
  "Maryland" flag carried forward — do not list.
- Batch 11 reserves: Offshoreroomz Agege, Dipri Festac, Rollykings
  Badagry, Sun On Opebi, Maple Lekki Phase 1, Angel VI, Aso Rock
  Ikotun, Excellence Ogba (suite rate only). Badagry otherwise
  uncovered beyond already-listed properties.

## Open flags for Joel / the hotels

- Batches 5–10 all staged awaiting Joel's single go-ahead to
  process the fresh clone; migrations 007–014 then need manual
  Supabase SQL Editor runs (DB still 35 rows; workflow not in repo).
- Bluewater Sapphire Tower: verify building short-let rules + floor
  price. PCG Homes: verify single-property status. Metropolis:
  verify operator/from-price. Adunola: resolve street address.
  Ivy Epe: re-check phone on official site. Erere: re-verify rate.
  Milton/Tobby/Ambience/Cynergy: price-category conflicts in guide.
- 13 stand-in images + small IcEmpire Ogba official photo to be
  replaced with real photos at claim time.
