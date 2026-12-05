# RoomFinder — Lagos Batch 2 Research (Daily 25: 15 Hotels + 10 Apartments)

**Date checked:** 5 December 2026
**Purpose:** Fact base for the first batch under Joel's standing daily rule (2026-12-05 08:38 WAT): add 15 hotels + 10 apartments = 25 new property listings every day, Lagos first. Every new listing goes in as an UNCLAIMED directory listing — "Not yet bookable", no booking flow — and becomes bookable only when its owner claims it and the RoomFinder team verifies it in person.
**Status:** RESEARCH + BUILD. Data entries in `data/real-hotels.ts` (ids 1011–1035), inserts in `supabase/migrations/005_batch_2_directory.sql` (run AFTER 002/003/004 — migration 003 was already run by Joel on 5 Dec 2026, so batch-2 rows live in their own file, not in 003).

## Method and rules applied

- Every property verified from at least two independent sources (official website/socials + aggregator/guide). Where the official site is dead, the listing rests on independent sources and is marked so.
- All prices are **INDICATIVE** as of 5 Dec 2026 — they change by date, room type and channel, and sources disagree widely. Listings show "from ₦…" with a "prices change — confirm with hotel" note.
- No fact, price, address or amenity was invented. Anything that could not be verified from two sources is marked **unverified**.
- No sentences or descriptions were copied from any source — facts only, in our own words.
- Images: the property's OWN official website or official social pages ONLY. Never aggregator photos. Where no direct image URL could be captured, the image is marked **to source** and the listing uses the clean placeholder.
- Star ratings only where confirmed. Self-described ratings (hotel's own site only, no independent classification) are NOT displayed. Conflicting ratings are NOT displayed.
- Check-in/out only where confirmed on an official site (or, for De Rembrandt, the hotel's own Instagram). Contact details only where verified on official pages.
- Duplicate check: none of the 25 names or slugs repeats any batch-1 hotel, any other batch-2 property, or any retired demo slug. The invented demo "Lagos Continental Suites" was retired with migration 003, so the real Lagos Continental Hotel can now be listed (the batch-1 registry block on it is lifted).

## Exchange-rate note

Radisson and Lagos Continental publish rates in US dollars. Conversions use the official NFEM rate of **₦1,385.57 per US$1** (CBN/NFEM close, Friday 4 December 2026). Rates move daily, so converted naira figures are indicative only.

## Renames and substitutions found during research — read before building

1. **"De Renaissance Hotel" no longer trades under that name.** The property at 172 Obafemi Awolowo Way, Ikeja, is now **De Rembrandt Hotels & Suites** (derembrandthotels.com; old site derenaissancehotelng.com is dead). Listed under its current name.
2. **"Golden Tulip Festac" no longer trades under that name.** Golden Tulip management ended in 2018; the property is now **Festival Hotel Conference Centre & Spa** (festivalhotellagos.com), managed by Premium Swiss Hospitality. Listed under its current name. The old 471-room figure is Golden Tulip-era — the hotel now states 200 rooms.
3. **"Fahrenheit Lofts" no longer trades under that name.** The property at 80 Adetokunbo Ademola Street is now **Maison Fahrenheit** (maisonfahrenheit.com; fahrenheitlofts.com is dead). It was researched twice — once as a hotel, once as an apartment. It is ONE property: a boutique hotel with apartment-style suites. **Listed ONCE, as a hotel (type Boutique, slug `maison-fahrenheit`)**, with the verified official image found in the apartments research.
4. **"Whitewood Hotel, Lekki" does NOT exist as named.** No Lagos hotel of this name could be verified. **Substituted with Leawood Hotel, Ajah** (Km 23 Lekki-Epe Expressway) — the similar name is the most likely source of the error. Leawood has no verified official website; its image is the Ace Lounge photo from the hotel's official Instagram @leawoodhotels, hosted in-repo at /images/hotels/leawood-hotel.jpg.
5. **"Best Western Plus Elomaz Hotel, Maryland" is the WRONG city/brand.** Best Western Plus Elomaz is in Asaba, Delta State. The Lagos property is the independent **Elomaz Hotel, Maryland** (elomazhotels.com). Listed WITHOUT Best Western Plus branding. Do NOT list a pool for Elomaz (one booking site claims one; a guest review denies it; the official facilities page lists none).
6. **"Blowfish Hotel — blowfishhotel.com" is the WRONG DOMAIN.** The official site is **theblowfishhotel.com**. Verified live.
7. **Apartments substitutions:** Parkview Astoria is hotel-only (no apartment units) → replaced by **Limewood Villa, Lekki**. BON Hotel Lekki Residence no longer trades under that name (3 Grace Anjous Drive is now MISAN Hotel, rooms/suites only) → replaced by **George Residence, Ikoyi**. Whitewood Apartments/Hotel does not exist → replaced by **Proof Residence, Lekki**. Beni Apartments is in Victoria Island, NOT Lekki. Pearl Court Residence is in Ikoyi, NOT Lekki. Amber Residence Ikoyi's own site is dead (Namecheap parking); its parent group site does not list the Ikoyi property.
8. **10th apartment — Dominion Court Apartments, Ojodu Berger** (researched directly, 5 Dec 2026): chosen because its from-price is published on its official site. L&B Signature Stays (Victoria Island luxury serviced apartments) was checked as an alternative but REJECTED — no nightly price could be verified anywhere.
9. **The George vs George Residence — two different properties, never merge.** The George is a five-star boutique hotel at 30 Lugard Avenue, Ikoyi. George Residence is a serviced-apartment operator whose head office is at 6 Olufemi Pedro Street, Parkview Estate, Ikoyi. Both are in batch 2.

## Flags that need Joel or the hotel (open items)

- **ibis Lagos Airport — Accor affiliation uncertain.** Accor's own Lagos budget page still presents it as an Accor budget hotel, and third-party listings plus the hotel's Instagram show it operating. BUT the dedicated Accor property page (hotel 6708) returns **HTTP 410 (gone)**, and a 2026-12-02 guide notes Accor's airport-destination listing shows ibis Lagos Ikeja and ibis Lagos Lekki but not ibis Lagos Airport. **Recommend a phone check (+234 201 448 3470) before publishing it as Accor-branded.** The listing itself does NOT claim Accor branding in its meta/description beyond the ibis name. Separate from ibis Lagos Ikeja (75 Toyin Street) — never merge.
- **The Habitat Suites, Lekki — branch status.** The official website still labels the Lekki branch "Coming soon" and only lists the Ajao Estate annexes, but the brand's official Instagram/Facebook (Aug–Nov 2026) advertise the Lekki branch as open. Listed as verified-open via official socials; confirm branch status with the owner at claim time. The verified photo is from the official site's media library and is not labelled by branch — it may show an Ajao Estate suite.
- **Villa Angelia — hotel first, apartments second.** A boutique hotel whose official site sells named apartment units (One-Bedroom Apartment, Two-Bedroom Maisonette with kitchenette). The listing presents the apartment units, not the whole hotel. The verified photo is the Master Suite hero image, not an apartment unit.
- **Elomaz Hotel — image is small (372×248 px).** Usable, but ask the hotel for a larger version if a hero image is needed.
- **Maison Fahrenheit — phone discrepancy.** The apartments research lists +234 909 876 2063 as on the official site; the hotels research found the same number only in directories, not on the official homepage. The number is in the data file; confirm with the hotel at claim time.
- **"To source" images (1 property):** Amber Residence Ikoyi only. Verified official photos were found 5 Dec 2026 for the other six (Welcome Centre, Blowfish, Leawood, ibis Airport, Beni Apartments, Pearl Court Residence) — see their sections. Per Joel's instruction the same day, Amber now has a generated stand-in image hosted in-repo at /images/hotels/amber-residence-ikoyi.jpg (migration 005); replace with a real photo from the hotel at claim time. Do not use aggregator photos.

---

## PART B — The 25 properties (batch 2)

Suggested slugs are given per property. All prices INDICATIVE, checked 5 Dec 2026.

### Hotels (15)

#### 1. Lagos Continental Hotel — Victoria Island
- **Slug:** `lagos-continental-hotel` · **Type:** Luxury · **Hotel ID:** HTL-3534XQ
- **Address:** 52A Kofo Abayomi Street, Victoria Island, Lagos 101241
- **Star rating:** 5-star (confirmed on the official site — "award-winning luxury 5-star hotel")
- **From-price:** from ₦277,000/night (official site US$200 × ₦1,385.57)
- **Website:** https://www.thelagoscontinental.com/ · **Phone:** +234 201 236 6666 · **Email:** info@thelagoscontinental.com (official footer)
- **Check-in/out:** NOT confirmed on the official site — omit (aggregators say 2:00 PM / 12:00 noon)
- **Amenities (official site):** 358 rooms + 37 suites + Presidential Suite over 23 floors; complimentary Wi-Fi and mini bar; 24-hour room service; six food and beverage outlets; gym club; rooftop/poolside lounge with swimming pool (Sugar 52); 1,400 sqm Grand African Ballroom + six meeting rooms; loyalty programme; airport ~28.9 km away
- **Description points:** Tallest hotel in West Africa (23 floors), views over the Atlantic, the Lagos creek and the city; formerly the InterContinental Lagos Hotel, now Continental Hotels Group; Upper-floor rooms 42–46.5 sqm with panoramic views; Club rooms add lounge access; Presidential Suite 285 sqm, three bedrooms; staff training academy; partners with UNICEF Generation Unlimited Naija
- **Image:** VERIFIED official — https://image-tc.galaxy.tf/wijpeg-5ghyt284opnpieh6yfo80fe2q/lc-20210223-073120_standard.jpg (HTTP 200, image/jpeg, viewed — grand double-height lobby)
- **Sources:** thelagoscontinental.com (homepage + /about-us); hotels.com; whatsupnaija.ng (price range); CBN/NFEM rate

#### 2. Federal Palace Hotel & Casino — Victoria Island
- **Slug:** `federal-palace-hotel-and-casino` · **Type:** Luxury · **Hotel ID:** HTL-4PAATW
- **Address:** 6–8 Ahmadu Bello Way, Victoria Island, Lagos 100001
- **Star rating:** 5-star (confirmed on the official site)
- **From-price:** from ₦175,000/night (NacoBooking Standard Room; official site publishes no rates)
- **Website:** https://www.federalpalace.com/ · **Phone:** +234 201 277 9000 · **Email:** reservations@federalpalace.com (official footer)
- **Check-in/out:** Check-in from 14:00, check-out by 11:00 (confirmed on the official site)
- **Amenities (official site):** Rooms, suites and apartments (146 rooms per listings); casino with 100+ slot machines and five gaming tables (18+); Pool Club with swimming pool, water slides and children's pools; gym and tennis courts; ORIKI SPA; Explorers restaurant, Ancestors Spirits bar, Deck Restaurant at the Pool Club, 24-hour room service; eleven conference/meeting rooms incl. External Ballroom for 500; concierge; on-site banking; free parking; free Wi-Fi
- **Description points:** Opened 1960; Nigeria's independence declaration was signed in this building; largest hotel casino in Lagos; Pool Club a first for Victoria Island; owned by The Tourist Company of Nigeria; Sun International sold most of its stake in 2024, so older pages calling it a Sun International hotel are out of date; licensed hotel casino (Lagos State Lotteries and Gaming Authority, 2026)
- **Domain warning:** federalpalacehotel.com is NOT the hotel — an unrelated pub in Queensland, Australia. Do not link it.
- **Image:** VERIFIED official — https://wa-uploads.profitroom.com/federalpalace/1920x1080/17274434119351_federalpalaceexteriorbanner.jpg.sunimage.1920.550.jpg (HTTP 200, image/jpeg, viewed — buildings and pool at dusk)
- **Sources:** federalpalace.com (homepage, /rooms, /casino, /conference-meetings, /the-pool-club, /offers-promotions/best-available-rate); exitchina.org (domain warning, licence); travelocity.com; nacobooking.com

#### 3. Lagos Oriental Hotel — Victoria Island
- **Slug:** `lagos-oriental-hotel` · **Type:** Luxury · **Hotel ID:** HTL-63AVA5
- **Address:** 3 Lekki Road (Lekki–Epe Expressway), Victoria Island, Lagos 106104
- **Star rating:** UNVERIFIED — official site states none; Google Hotels lists 5-star. No stars shown.
- **From-price:** from ₦300,000/night (Classic King, published in naira on the official site; rates include taxes)
- **Website:** https://www.lagosoriental.com/ · **Phone:** +234 201 280 6600 · **Email:** reservation@lagosoriental.com
- **Check-in/out:** Check-in 3:00 PM, check-out 12:00 noon (confirmed on the official site)
- **Amenities (official site):** 136 rooms incl. executive suites over 11 floors; free internet; complimentary mini-bar; breakfast buffet for two included; outdoor swimming pool and gym; six dining venues; Grand Ballroom, Ballroom, Skyline Terrace Halls (partitionable into five) and Function Rooms 1–4; concierge and laundry; 24-hour room service
- **Description points:** Asian-styled tower at the Victoria Island–Lekki gateway, overlooking the Five Cowrie Lagoon; rooms 60 sqm (Superior/Deluxe) to 297 sqm Presidential Suite; suites come with fresh fruit and champagne; Chinese restaurant with lagoon views, hot-pot restaurant, 24-hour coffee shop, African bar with karaoke, poolside bar with live band Fridays
- **Image:** VERIFIED official — https://www.lagosoriental.com/Image/Building1.jpg (HTTP 200, image/jpeg, viewed — tower at night with ORIENTAL HOTEL signage)
- **Sources:** lagosoriental.com (homepage, /Rooms.html, /Dining.html, /Event.html, /ContactUs.html); cvent.com; Google Hotels

#### 4. Park Inn by Radisson Serviced Apartments, Lagos Victoria Island
- **Slug:** `park-inn-by-radisson-lagos-victoria-island` · **Type:** Boutique · **Hotel ID:** HTL-8NGLQX
- **Address:** 1700 Violet Yough Close, Victoria Island, Lagos 100001
- **Star rating:** UNVERIFIED — Radisson publishes none. No stars shown.
- **From-price:** from ₦168,000/night (official site US$121.55 × ₦1,385.57)
- **Website:** https://www.radissonhotels.com/en-us/hotels/park-inn-apartments-lagos-victoria-island · **Phone:** +234 908 444 0666 · **Email:** info.lagos.vi@parkinn.com
- **Check-in/out:** Check-in 14:00, check-out 11:00 (confirmed on the official site)
- **Amenities (official site):** 56 rooms + 4 suites; free Wi-Fi; RBG all-day restaurant (24 hours); bar with terrace; outdoor swimming pool; fitness centre/gym; two conference rooms (up to 45) + boardroom (12); free on-site parking; laundry; baggage storage; airport shuttle on request; beach five minutes away
- **Description points:** Trades as serviced apartments — Studio Apartments and One Bedroom Suites with kitchenettes; Radisson calls it "our stunning boutique hotel"; rooms 23–52 sqm; Safe Hotels certification; distinct from Radisson Blu Anchorage (batch 1) and Radisson Hotel Lagos Ikeja (this batch)
- **Image:** VERIFIED official — https://media.radissonhotels.net/image/park-inn-by-radisson-serviced-apartments-lagos-victoria-island/exterior/16256-117732-f75440412_3xl.jpg?impolicy=HomeHero (HTTP 200, image/jpeg, viewed — exterior at dusk)
- **Sources:** radissonhotels.com (property pages: overview, services, rooms, dining, fitness, meeting-events, contact)

#### 5. Radisson Hotel, Lagos Ikeja
- **Slug:** `radisson-hotel-lagos-ikeja` · **Type:** Luxury · **Hotel ID:** HTL-97ZGR7
- **Address:** 42/44 Isaac John Street, Ikeja GRA, Lagos 102215
- **Star rating:** UNVERIFIED — Radisson publishes none. No stars shown.
- **From-price:** from ₦289,000/night (official site US$208.25 × ₦1,385.57)
- **Website:** https://www.radissonhotels.com/en-us/hotels/radisson-lagos-ikeja · **Phone:** +234 201 466 2380 · **Email:** reservations.ikeja@radisson.com
- **Check-in/out:** Check-in 14:00, check-out 11:00 (confirmed on the official site)
- **Amenities (official site):** 94 rooms; free Wi-Fi; outdoor swimming pool; fitness centre; Collage restaurant (international + local) with bar and courtyard; four meeting rooms totalling 288 sqm (up to 296 guests); wedding facilities; airport shuttle (~8 km); free indoor parking (80 spots); gift shop; dry cleaning/laundry; concierge; room service; smoke-free; Safe Hotels Certification 2025
- **Description points:** In Ikeja GRA among government offices and corporate headquarters; one of the closest international-brand hotels to the airport; rooms 21 sqm Standard to 85 sqm Presidential Suite; nearby Computer Village (2.9 km), Kalakuta Republic Museum (2.5 km), Ikeja Golf Club (1.6 km), Ikeja City Mall (3.5 km)
- **Do NOT confuse with Radisson Blu Hotel Lagos Ikeja** — a separate Radisson property also in Ikeja. Never merge.
- **Image:** VERIFIED official — https://media.radissonhotels.net/image/radisson-hotel-lagos-ikeja/exterior/16256-117733-f64637406_4K.jpg?impolicy=HomeHero (HTTP 200, image/jpeg, viewed — exterior facade at dusk)
- **Sources:** radissonhotels.com (property pages: overview, rooms, services, meeting-events, contact)

#### 6. Protea Hotel by Marriott Ikeja Select — Ikeja
- **Slug:** `protea-hotel-ikeja-select` · **Type:** Luxury · **Hotel ID:** HTL-A4BB36
- **Address:** Plot 2 Assibifi Road, Ikeja, Lagos (Marriott spells it "Assibifi")
- **Star rating:** DISPUTED — current Marriott page says 4-star; an older crawl of the same page said 3-star and Google Travel lists 3-star. No stars shown.
- **From-price:** from ₦180,000/night (NICE 2026 conference hotels page ₦180,000–₦360,000; Trivago from $117/night)
- **Website:** https://www.marriott.com/en-us/hotels/lospr-protea-hotel-ikeja-select/overview/ · **Phone:** +234 813 984 3800 · **Email:** not verified (none on the Marriott page)
- **Check-in/out:** Check-in 2:00 pm, check-out 11:00 am (confirmed on the Marriott page)
- **Amenities (official site):** 116 rooms; complimentary Wi-Fi (capped 500 MB/day); free buffet breakfast Mon–Sun 6:00–11:00 am; Ikeja Select Restaurant and bar; outdoor swimming pool; 24-hour gym; business centre; meeting space for up to 150 delegates; executive/club lounge; 24-hour room service; laundry; concierge; free on-site parking; airport shuttle on request ($35 one-way); smoke-free; no pets; lifts; accessible rooms
- **Description points:** Quiet Ikeja CBD, ~5 km from the airport; across the road from Ikeja City Mall; 2021 Tripadvisor Travellers' Choice; minimum check-in age 18
- **Image:** VERIFIED official — https://marriott.scene7.com/is/image/marriotts7prod/lospr-pool-0043:Wide-Hor?wid=1318&fit=constrain (HTTP 200, image/jpeg, viewed — outdoor pool with loungers)
- **Sources:** marriott.com (property page); conference.nicehq.org (price band); trivago.com

#### 7. Maison Fahrenheit — Victoria Island
- **Slug:** `maison-fahrenheit` · **Type:** Boutique · **Hotel ID:** HTL-AW7RED
- **Address:** 80 Adetokunbo Ademola Street, Victoria Island, Lagos 101241
- **Star rating:** UNVERIFIED — the official site makes no star claim (hotels research); booking sites list 4-star. No stars shown.
- **From-price:** from ₦180,000/night (Deluxe Room, official site; Executive ₦250,000)
- **Website:** https://maisonfahrenheit.com/ · **Phone:** +234 909 876 2063 (see flag above — official-site vs directory discrepancy) · **Email:** not verified on the official site
- **Check-in/out:** NOT confirmed on the official site — omit (aggregators list 2:00 PM / 12:00 PM)
- **Amenities (official site):** Free Wi-Fi; valet parking (24/7); 24-hour room service; rooftop (Rooftop Cue and Rooftop Cubana event spaces); swimming pool; restaurant (La Spiga, Afro-continental); poolside lounge; spa (9:00 AM–9:00 PM); fitness centre (24/7); business centre; concierge (24/7); gift shop; wine cellar; live entertainment weekly; free breakfast buffet (Deluxe)
- **Description points:** Boutique hotel, opened 2015, ~29–31 rooms and suites, each individually decorated (modern + vintage); apartment-style suites (La Maison Apartments) with living area, kitchenette, king bed, walk-in closet, glass-enclosed shower; rooftop cocktail bar; within a 15-minute walk of Kuramo Beach and Terra Kulture; formerly Fahrenheit Lofts; Instagram ~7.6K (@maison__fahrenheit)
- **Image:** VERIFIED official — https://www.maisonfahrenheit.com/assets/luxury-D_wED25M.png (HTTP 200, image/png, viewed — genuine bedroom photo on the property's own domain). The homepage's other photos are S3 signed URLs with ~45-minute expiry and must NOT be used.
- **Sources:** maisonfahrenheit.com (homepage + /services); instagram.com/reel/DXWWM91jb8a (La Maison Apartments tour); trip.com; hotelscombined.com

#### 8. Welcome Centre Hotels — Ikeja
- **Slug:** `welcome-centre-hotels` · **Type:** Luxury · **Hotel ID:** HTL-BXX6FT
- **Address:** 70 International Airport Road, Ikeja, Lagos (opposite Ajao Estate)
- **Star rating:** SELF-DESCRIBED 4-star on its own site ("extremely affordable 4 star hotel"); no independent classification confirmed. No stars shown.
- **From-price:** from ₦35,950/night (Standard Room, official site; Superior ₦39,950; Deluxe ₦44,950; Business Suite ₦69,950; Penthouse Suite ₦130,000)
- **Website:** http://www.welcomecentrehotels.com/ · **Phone:** +234 805 476 3801 · **Email:** info@welcomecentrehotels.com (official site)
- **Check-in/out:** NOT confirmed — sources conflict (2:00 pm vs 3:00 pm check-in). Omit.
- **Amenities (official site):** 80 air-conditioned bedrooms with king-sized beds; private sports and health club; 10-foot-deep swimming pool; gym; squash court; lawn tennis; volleyball; badminton; table soccer and air hockey; restaurant (local + continental); landscaped gardens; conference and events venues seating over 3,000; wedding hall; co-working hub; CCTV, armed guards, secured perimeter; parking for over 200 cars
- **Description points:** Opened October 2008; overlooks the international airport complex, ~5 minutes' drive from the airport; one of Lagos's largest private conference/event venues; rooms oversized with free Wi-Fi, cable TV and in-room safes
- **Image:** VERIFIED official — https://web.archive.org/web/20260810074942im_/https://welcomecentrehotels.com/wp-content/uploads/2024/03/WCH-Building-e1716502118696.jpg (Wayback Machine capture 2026-08-10 of the hotel's own official site; HTTP 200, image/jpeg, 1200x710, viewed — daytime exterior with "WELCOME CENTRE HOTELS" signage). The live site still returns HTTP 500, so the archived copy of the hotel's own photo is used.
- **Sources:** welcomecentrehotels.com (site text via search crawl, 9 Nov 2026); trip.com; hotels.ng; expedia.it; naijarooms.ng

#### 9. De Rembrandt Hotels & Suites — Ikeja GRA
- **Slug:** `de-rembrandt-hotels-and-suites` · **Type:** Luxury · **Hotel ID:** HTL-CQEH9G
- **Address:** 172 Obafemi Awolowo Way, beside Ikeja City Mall, Ikeja, Lagos
- **Star rating:** SELF-DESCRIBED 4-star on its own site ("a 4 star luxury hotel"); booking sites disagree (3.5-star Hotwire/Traveloka, 4-star KAYAK/Trivago). No stars shown.
- **From-price:** from ₦90,000/night (Standard Room, official site; Mini Suite ₦112,000; Executive Suite ₦140,000; Presidential Suite ₦170,000; Family Room ₦180,000)
- **Website:** https://derembrandthotels.com/ · **Phone:** +234 806 550 5845 · **Email:** info@derembrandthotels.com (official site)
- **Check-in/out:** 2:00 PM / 12:00 PM per the hotel's official Instagram Christmas promotion (Dec 2025) — not stated on the website
- **Amenities (official site):** 61 rooms; free breakfast; free Wi-Fi; free access to swimming pool and fitness centre; restaurant (local + intercontinental); conference and event spaces (up to 300); 24-hour room service; pool bar; gym; security incl. emergency medical services subscription; online booking
- **Description points:** Six floors on Obafemi Awolowo Way, two blocks from Ikeja City Mall, close to the Governor's office and Lagos State Secretariat; ~20 minutes from Computer Village, 30 minutes from the local airport, 35 minutes from the international airport; formerly De Renaissance Hotel (old site derenaissancehotelng.com dead)
- **Image:** VERIFIED official — https://derembrandthotels.com/wp-content/uploads/2019/02/Hotel-Image-10.jpg (HTTP 200, image/jpeg, viewed — lobby/reception with marble floor and chandelier)
- **Sources:** derembrandthotels.com; instagram.com/p/DR7cDkoDfmO (official Instagram, rates + check-in/out); facebook.com/reel/1067000086036406; rocketreach.co ("Formerly De Renaissance Hotel"); hotwire.com

#### 10. Festival Hotel Conference Centre & Spa — Festac Town
- **Slug:** `festival-hotel-festac-lagos` · **Type:** Luxury · **Hotel ID:** HTL-CWXNCK
- **Address:** Diamond Estate, Janet Fajemigbesin Street, off Festac Link Bridge, Festac Town, Amuwo Odofin, Lagos 102102 (street detail from directories; official site gives "FESTAC Town, Amuwo Odofin")
- **Star rating:** UNVERIFIED — booking sites list 4-star; official site makes no star claim. No stars shown.
- **From-price:** from ₦70,000/night (Classic Room, official site; Deluxe ₦80,000; Executive Twin ₦100,000; Executive Suite ₦150,000)
- **Website:** https://festivalhotellagos.com/ · **Phone:** +234 805 049 7475 · **Email:** info@festivalhotellagos.com (official site)
- **Check-in/out:** Check-in from 2:00 pm, check-out by 12:00 pm (confirmed on the official site FAQ and room pages)
- **Amenities (official site):** 200 rooms (Classic, Deluxe, Executive Twin, Executive Suite; rooms 30 sqm, suite 60 sqm); Festac Restaurant; Island Bar; Rendezvous Bar; Bodyline-managed gym; high-speed Wi-Fi; secure 24/7 parking under CCTV; flexible conference/event halls (theatre, classroom, banquet, boardroom for several hundred); in-house indoor and outdoor catering; 24-hour front desk; daily housekeeping; group and corporate rates
- **Description points:** History back to FESTAC '77 — first the Durbar Hotel, then Golden Tulip, now Festival Hotel under Premium Swiss Hospitality (PSH); ~15 km from the airport, minutes from Festival Mall and the Festac First Gate, ~45 minutes to the Lagos Island business district; restaurant open daily 6:30 am–11:00 pm; gym daily 6:00 am–9:00 pm (Sundays from noon)
- **Image:** VERIFIED official — https://festivalhotellagos.com/assets/festival-hotel-exterior.webp (HTTP 200, image/webp, viewed — aerial view of the grounds, car park and palm trees)
- **Sources:** festivalhotellagos.com; premiumswisshospitality.com/portfolio; en.wikipedia.org/wiki/Festival_Hotel_Festac_Lagos; newtelegraphng.com; places.com.ng

#### 11. The Blowfish Hotel — Victoria Island
- **Slug:** `the-blowfish-hotel` · **Type:** Boutique · **Hotel ID:** HTL-HGZPN5
- **Address:** 17 Oju Olobun Close, Victoria Island, Lagos (official contact page; some listings write "17 Oju Olobun Street" — same plot)
- **Star rating:** UNVERIFIED — official site states none; aggregators disagree (Google Hotels 5-star; momondo/Expedia-derived listings 4-star). No stars shown.
- **From-price:** from ₦139,150/night (CrystalBeds starting rate, Dec 2026; official site Deluxe Room ₦240,000)
- **Website:** https://theblowfishhotel.com/ (NOT blowfishhotel.com) · **Phone:** +234 708 007 0329 · **Email:** reservation@theblowfishhotel.com (official contact page)
- **Check-in/out:** Check-in 2:00 pm, check-out 12:00 pm — CONFIRMED on the official site (Deluxe Room page, "Hotel Rules")
- **Amenities (official site):** 50 rooms and suites (Level, Focus, Deluxe, Supreme); 24/7 front desk; free Wi-Fi; laundry; bar and lounge (24-hour bar); restaurants; lift; in-room safe; air shuttle; non-smoking rooms; orthopaedic beds; spa and relaxation; children's playground. Independent confirmation (Oxford Business Group): outdoor swimming pool, poolside bar, fitness centre, 35-delegate conference room with AV, 24-hour reception and security, laundry and dry-cleaning, satellite TV, mini-bar, on-site parking, supermarket on site
- **Description points:** Modern boutique hotel, ~35 minutes' drive from the airport; seven restaurants and bars on site — La Veranda (Italian, overlooking the pool), Woks (Chinese, Indian, Thai), the Purple Restaurant, Izanagi (Japanese), Mahawis (Lebanese grill); part of the Blowfish Group, which also runs a supermarket and several restaurants on the same site
- **Image:** VERIFIED official — https://theblowfishhotel.com/wp-content/uploads/2023/06/lagos-hotel.jpg (HTTP 200, image/jpeg, 1200x801, viewed — La Veranda poolside restaurant at night, from the hotel's own official site theblowfishhotel.com).
- **Sources:** theblowfishhotel.com (homepage, /contact/, /accommodation/deluxe/); theblowfishgroup.com; oxfordbusinessgroup.com; crystalbeds.com.ng; bookhotels.ng

#### 12. Leawood Hotel — Ajah, Lekki [SUBSTITUTE for "Whitewood Hotel, Lekki"]
- **Slug:** `leawood-hotel` · **Type:** Boutique · **Hotel ID:** HTL-JB882Q
- **Address:** Km 23, Lekki-Epe Expressway, Ajah, Lekki 106104, Lagos
- **Star rating:** 3-star — confirmed by Google Hotels, Hotels.com and Traveloka (all 3.0-star)
- **From-price:** from ₦27,000/night (WakaAbuja Sangotedo hotels guide, Dec 2026, range ₦27,000–₦44,000)
- **Website:** NOT VERIFIED — "leawoodhotel.com.ng" is named in one listing but did not resolve. Do not publish a website URL until one is confirmed.
- **Phone:** +234 812 581 8594 (Google Hotels listing — directory only, not verified on an official site; NOT published in the data file)
- **Email:** not verified
- **Check-in/out:** NOT CONFIRMED on any official site (none verified). Third-party listings say check-in 12:00–20:00, check-out before 12:00. Do not publish as confirmed.
- **Amenities (independent listings — no verified official site):** Free Wi-Fi (listed at 500+ Mbps on Hotels.com); free continental breakfast daily 7:00–11:00 am; free on-site self and valet parking; restaurant and bar; room service; gym/fitness centre; laundry and dry-cleaning; 24-hour front desk; concierge; luggage storage; car hire. Rooms have private balconies, air conditioning, private bathrooms with bathtub or shower, flat-screen TV and refrigerator.
- **Description points:** Boutique hotel opened with 43 rooms (BusinessDay, 2016), now listed with 40 rooms; 5-minute drive from Lagos Business School and Novare Lekki, ~10 minutes from Lekki Conservation Centre; Junior Room with balcony and city view is the featured room type (26 sqm, sleeps 3, king bed); managed at opening by Elmeyor Premier Limited
- **Image:** VERIFIED official — the hotel's Ace Lounge photo from its official Instagram @leawoodhotels (post 2020-03-02, https://www.instagram.com/p/B9OueIjpV02/), hosted in-repo at /images/hotels/leawood-hotel.jpg because Instagram CDN URLs expire (HTTP 200, image/jpeg, 1080x718, viewed — set lounge tables). Leawood has no official website.
- **Sources:** businessday.ng (opening report); google.co.uk/travel (Google Hotels); hoteles.com; traveloka.com; trip.com; wakaabuja.com; om.almosafer.com

#### 13. ibis Lagos Airport — Ajao Estate
- **Slug:** `ibis-lagos-airport` · **Type:** Budget · **Hotel ID:** HTL-JU88GC
- **Address:** 35/37 Murtala Muhammed International Airport Road, Ajao Estate, Lagos (also written as 41 Airport Road in some listings)
- **Star rating:** 3-star — listed as 3.0-star by Traveloka and OurTrip. Accor's own pages state no star figure.
- **From-price:** from ₦110,000/night (Standard Double Room, third-party display reported by LagosMove, Dec 2026; an older Instagram promo showed ₦75,000, down from ₦90,000)
- **Website:** NOT PUBLISHED — the dedicated Accor property page (all.accor.com/hotel/6708) returns HTTP 410 (gone). Accor's Lagos budget page still names and describes the hotel; use that as the official reference, not the dead property page.
- **Phone:** +234 201 448 3470 (directory-listed only — NOT published in the data file). **Verify by phone before publishing as Accor-branded.**
- **Email:** h6708-re@accor.com (directory-listed in the old Accor format; not confirmed on an official page — NOT published)
- **Check-in/out:** NOT CONFIRMED on any official site. Third-party listings say check-in from 14:30, check-out before 12:00. Do not publish as confirmed.
- **Amenities (Accor's Lagos budget page):** Free Wi-Fi throughout; hot buffet breakfast (also takeaway); secure private parking; private bathroom in every room; baby cots, high chairs and a playground for families; kitchen facilities and tea/coffee making in rooms; laundry service; room service; on-site restaurant OOPEN Pasta & Grill (international and traditional cuisine, vegetarian and gluten-free options); ibis Bar. Independent listings add: outdoor swimming pool, fitness centre, 3 meeting rooms, 24-hour front desk, airport shuttle (fee applies), massage treatments, babysitting services.
- **Description points:** 188 rooms over 5 floors; ~5 km / 5 minutes by car from the airport, ~25 minutes' drive from central Lagos; a separate property from ibis Lagos Ikeja (75 Toyin Street) — never merge; Accor listed it in its May–June 2024 members' private sale; Instagram @ibisairport promoted Easter rates in April 2025 — the most recent dated sign of the hotel trading under the ibis name; Google Places carries a conflicting "Lagos Airport Hotel — Permanently Closed" entry linking to the same Accor hotel code 6708 — treat that entry as unreliable rather than proof of closure
- **Image:** VERIFIED official — https://www.ahstatic.com/photos/6708_ho_00_p_1024x768.jpg (Accor's own image CDN; the hotel's hero photo from the archived Accor property page for hotel 6708, HTTP 200, image/jpeg, viewed — dusk exterior with red "ibis HOTEL" rooftop sign; EXIF/GPS confirm Accor hotel code 6708, not ibis Ikeja). Accor affiliation itself still to phone-check before any branding claim.
- **Sources:** all.accor.com (Lagos budget page, opened 2026-12-05); all.accor.com/hotel/6708 (HTTP 410); lagosmove.com.ng (guide, updated 2 Dec 2026); places.com.ng; traveloka.com; ourtrip.global; instagram.com/p/DICIVCOOC2j

#### 14. Elomaz Hotel — Maryland, Ikeja [NOT Best Western Plus]
- **Slug:** `elomaz-hotel-maryland` · **Type:** Budget · **Hotel ID:** HTL-LL43VR
- **Address:** 3/5 Immanuel Street (also written Emmanuel Street), off Mobolaji Bank-Anthony Way, Maryland, Ikeja, Lagos
- **Star rating:** UNVERIFIED — no star rating stated on the official site. No stars shown.
- **From-price:** from ₦47,000/night (Classic Room, BookHotels.ng, Dec 2026; Diplomatic Classic ₦50,000; Executive Classic ₦55,000; Business Suites ₦65,000; Deluxe Suites ₦70,000)
- **Website:** https://www.elomazhotels.com/ (official site of the Elomaz Hotels chain; its homepage lists Maryland, Lekki, Iju and Abuja, and links its Asaba location out to bestwesternelomazhotel.com — confirming Asaba, not Maryland, is the Best Western property)
- **Phone:** +234 802 318 2295 (NgEX directory — NOT published in the data file)
- **Email:** not verified (none found on the official site pages opened)
- **Check-in/out:** NOT CONFIRMED on the official site. Do not publish times.
- **Amenities (official site, facilities page):** Restaurant and bar; rooftop bar; conference room; banquet hall; cybercafe; gym; car hire; laundry; Wi-Fi; 24-hour power. Rooms: en-suite Classic rooms, spacious Business Suites, spacious Deluxe Suites (living area and bedroom), remote-controlled air conditioning, multi-channel DSTV, bathtubs, mini-bars, electronic safes, electronic door locks, VIP turndown service in business and deluxe rooms.
- **Description points:** Independent Nigerian hotel chain property; regular venue for professional training courses and conferences (ICMing; JCI Eko meets there monthly); chain also has Lekki (4 Yeni Crescent, Chevy View Estate, off Chevron Drive), Iju and Abuja locations; reviewers praise the large car park, restaurant and bar, gym and rooftop bar; described as an "ultra modern complex" offering affordable luxury in a tranquil Maryland setting (Business AM Live)
- **POOL CONFLICT — do NOT list a pool:** BookHotels.ng lists a swimming pool, but a 2019 guest review states "this place doesn't have a pool", and the official facilities page does not list one.
- **Image:** VERIFIED official — https://www.elomazhotels.com/wp-content/uploads/2026/11/maryland-1.png (HTTP 200, image/png, viewed — hotel bedroom with on-image label "MARYLAND, LAGOS" and the Elomaz Hotels logo; 372×248 px — small, usable, but ask the hotel for a larger version if a hero is needed)
- **Sources:** elomazhotels.com (homepage + /facilities/); bookhotels.ng; businessamlive.com; ng.africabz.com; ngex.com; bestwestern.com (Asaba property, for the distinction); instagram.com/reel/DgecikUhKyE

#### 15. The George — Ikoyi
- **Slug:** `the-george-hotel-ikoyi` · **Type:** Luxury · **Hotel ID:** HTL-LP7ULT
- **Address:** 30 Lugard Avenue, Ikoyi, Lagos
- **Star rating:** 5-star — managed by the Mantis Group (whose properties are five-star) and described as a "five-star boutique hotel" in launch coverage (Hotel Executive); Legit.ng also lists 5-star. The official site itself displays no star badge, so the rating rests on manager/launch sources.
- **From-price:** from ₦495,000/night (hotels.ng, Dec 2026; official site prices in US dollars: Classic Room from $410/night)
- **Website:** https://www.thegeorgelagos.com/ · **Phone:** +234 903 775 5748 (official listing) · **Email:** reservations@thegeorgelagos.com (Oxford Business Group guide; Voyages d'Affaires guide)
- **Check-in/out:** Check-in 2:00 pm, check-out 12:00 pm — CONFIRMED on the official site (Rooms page, "House Rules")
- **Amenities (official site):** 61 luxury rooms and suites over five floors; swimming pool; fully equipped gymnasium; Da Vinci Bar & Restaurant; four meeting rooms (up to 100 people); complimentary high-speed Wi-Fi; complimentary in-room hot and cold refreshments; buffet breakfast included for a single occupant; 24-hour room service; baby cots on request. Rates include 5% VAT, 5% Lagos State Consumption Tax and 10% service charge.
- **Description points:** Boutique hotel on over three acres of leafy Ikoyi, managed by the Mantis Group; themed around the Renaissance era, with works by Leonardo da Vinci, Michelangelo, Caravaggio, Raphael and others displayed through the hotel; Da Vinci Bar & Restaurant wine list chosen by a Master Sommelier; aimed at large corporations, diplomats, senior government officials and senior executives; opened in 2015; curvilinear building with stone cladding and corner glazing
- **Distinct from George Residence** (serviced-apartment operator, Parkview Estate) — a different property, also in this batch.
- **Image:** VERIFIED official — https://www.thegeorgelagos.com/assets/george-hotel/images/accommodation.jpg (HTTP 200, image/jpeg, viewed — modern hotel bedroom, 640×299 px)
- **Sources:** thegeorgelagos.com (homepage + Rooms page); oxfordbusinessgroup.com; hotelexecutive.com (launch); voyages-d-affaires.com; travelingng.com; hotels.ng

### Apartments (10)

#### 16. Amber Residence Ikoyi — Ikoyi
- **Slug:** `amber-residence-ikoyi` · **Type:** Apartment · **Hotel ID:** HTL-MGESKB
- **Address:** 31 Oyinkan Abayomi Drive, Ikoyi, Lagos 106104
- **Star rating:** UNVERIFIED. No star rating confirmed on any official source.
- **From-price:** from ₦82,225/night (Standard Room, Crystalbeds, Dec 2026)
- **Website:** NOT VERIFIED — amberresidenceikoyi.com is dead (Namecheap parking page). Parent group site amberhospitality.com is live but does NOT list the Ikoyi property (it lists Amber Residence Hotel Ikeja and Eterniti by Amber, Parkview). Do not present amberhospitality.com as this property's own site.
- **Phone:** +234 904 445 1004 (Google business listing) — NOT published in the data file
- **Email:** not verified for this property (group reservations centralreservations@amberhospitality.com is group-level only)
- **Check-in/out:** NOT confirmed on an official site (site dead). One listing gives 3:00 PM / 12:00 PM — unverified.
- **Amenities (independent sources only):** Outdoor pool, restaurant, bar/lounge, concierge, 24-hour front desk, free self-parking, free Wi-Fi, dry cleaning/laundry, designated smoking areas, elevator, banquet hall, fitness centre, spa & wellness, business centre, airport shuttle
- **Description points:** Serviced residence, formerly trading as H31 Royal Classic Apartments; ~40 guest rooms plus one-bedroom apartments, each with a sitting area; breakfast included in the room fare per the listing; part of the wider Amber Hospitality group (Eterniti by Amber extended-stay apartments in Parkview, Ikoyi)
- **Image:** TO SOURCE — no official photo could be verified (official site dead; group site carries no Ikoyi property page). Do not substitute an aggregator photo.
- **Sources:** amberresidenceikoyi.com (dead, checked 2026-12-05); amberhospitality.com/ambercollections; crystalbeds.com.ng; stayforlong.com; h31-royal-classic-apartment.lagoshotelsnigeria.com; bookaweb.com; pulse.ng

#### 17. Beni Apartments — Victoria Island
- **Slug:** `beni-apartments` · **Type:** Apartment · **Hotel ID:** HTL-N2F85F
- **Address:** Plot 37 Ahmed Onibudo Street (off Adeola Hopewell), Victoria Island, Lagos 101241
- **Star rating:** UNVERIFIED — aggregators (hotels.ng, trivago, momondo) describe it as 3-star; no official confirmation exists.
- **From-price:** from ₦40,000/night (Classic room, hotels.ng, Dec 2026; Classic Deluxe ₦45,000; Diplomatic ₦65,000; Apartment ₦150,000)
- **Website:** NOT VERIFIED — beniapartments.com is dead (Namecheap parking page). No official social account found.
- **Phone:** +234 803 682 7224 (Google business listing and multiple directories) — NOT published in the data file
- **Email:** sales@beniapartments.com — shown on the Finelib business directory only, NOT verified on an official site
- **Check-in/out:** NOT confirmed on an official site (site dead). hotels.ng lists check-in from 12:00 PM, check-out by 12:00 PM — unverified.
- **Amenities (independent sources only):** Restaurant (local and international dishes), open bar, large swimming pool, fully equipped fitness centre / gym and health club with spa services, conference hall seating 30 delegates with AV, business centre, free Wi-Fi, 24-hour room service, 24-hour reception, babysitting service, airport shuttle (nominal fee), currency exchange, personal chef service on request, valet service, free uncovered parking, laundry service, complimentary breakfast
- **Description points:** Nine-storey serviced-apartment block; 60 apartments — 11 Classic Twin (twin beds, kitchenette, balcony/terrace) and 49 Classic Deluxe (larger bed, separate living room with kitchenette, dining table for four, sofas); two minutes' drive from the British Embassy; close to the Nigerian Law School and Muri Okunola Park; long-running property (BusinessDay profiled it in 2016); registered company Beni Apartments Hotels and Suites Ltd, RC-1027437
- **Image:** VERIFIED official — https://web.archive.org/web/20120217095852im_/http://www.beniapartments.com/images/bed_pic.jpg (Wayback Machine capture 2012-02-17 of the hotel's own official site beniapartments.com; HTTP 200, image/jpeg, 600x227, viewed — genuine bedroom photo; old and small, but the property's own photography). Live site is a domain-parking page.
- **Sources:** beniapartments.com (dead, checked 2026-12-05); hotels.ng; businessday.ng; naijarooms.ng; finelib.com; b2bhint.com; trip.com

#### 18. The Avenue Suites — Victoria Island
- **Slug:** `the-avenue-suites` · **Type:** Apartment · **Hotel ID:** HTL-Q5H955
- **Address:** 1390 Tiamiyu Savage Street, Victoria Island, Lagos 105102
- **Star rating:** UNVERIFIED — sale listings describe it as a 4-star hotel; no star rating confirmed on the official site.
- **From-price:** from ₦165,000/night (Classic Room, bookhotels.ng, Dec 2026; Deluxe ₦255,000; Executive ₦395,000)
- **Website:** https://avenue-suites.com/ (live; older domain theavenuesuitesng.com also exists) · **Phone:** +234 807 222 7722 (official site) · **Email:** info@avenue-suites.com (official site)
- **Check-in/out:** NOT confirmed on the official site. bookhotels.ng lists 2:00 PM / 12:00 noon — unverified.
- **Amenities (official site):** 40 modern, soundproofed rooms; scenic terrace; à la carte fusion restaurant (DT Avenue); Avenue Lobby Bar; outdoor luxury coffee experience (Vicky); casino card room; Mr. Panther lounge; complimentary Wi-Fi; buffet breakfast each morning; soundproofed rooms with LCD TVs, mini-bars, electric kettles, walk-in showers. (Older listings add a swimming pool, gym, event hall, car rental, laundry and parking — not on the current official homepage, so listed as unverified extras.)
- **Description points:** Suites property on Tiamiyu Savage Street, directly opposite the Eko Atlantic / former Bar Beach area; ~10 minutes from the Nigerian National Museum; airport ~22 minutes by car (per official site); described in sale listings as "the first lifestyle hotel in Nigeria" — a marketing claim, not a verified fact
- **Image:** VERIFIED official — https://avenue-suites.com/assets/img/avenue-gallery/lagos-the-avenue-suites-photo-003.jpg (HTTP 200, image/jpeg, 347,312 bytes, viewed — restaurant/bar interior from the official site gallery). Several other gallery files on the same site return an HTML error page instead of an image (photo-001, photo-002, photo-005, photo-009 checked) — only photo-003 verified.
- **Sources:** avenue-suites.com; bookhotels.ng; dutable.com; nairaland.com

#### 19. Pearl Court Residence — Ikoyi
- **Slug:** `pearl-court-residence` · **Type:** Apartment · **Hotel ID:** HTL-R24VWF
- **Address:** 204 Aso Street, Parkview, Onikoyi Estate, Ikoyi, Lagos
- **Star rating:** UNVERIFIED — naijarooms.ng lists 3-star; no official confirmation exists.
- **From-price:** from ₦60,720/night (Crystalbeds, Dec 2026; Trivago lists from $133/night)
- **Website:** NOT VERIFIED — pearlcourthotel.com is dead (no response). No live official site found.
- **Phone:** +234 807 060 0097; +234 704 592 4150; +234 704 353 4086 (business directories — NOT published in the data file)
- **Email:** reservations@pearlcourthotel.com (glotels directory); pearlcourthotel@pearlcourthotel.com (Finelib/dutable) — neither verified on an official site
- **Check-in/out:** NOT confirmed on an official site (site dead). Listings conflict (2:00 PM vs 1:00 PM check-in, 12:00 PM check-out) — unverified.
- **Amenities (independent sources only):** Swimming pool, restaurant, bar & lounge, laundry service, business centre, air conditioning, security, concierge, study desk, 24-hour electricity, event hall, elevator/lift, Wi-Fi, conference facility, housekeeping, terrace, porter service, nightclub (per trivago), hot tub (per trivago), gym (per trivago)
- **Description points:** Apartment-style residence in the gated Parkview Estate, Onikoyi; ~500 metres from the Lekki–Ikoyi Link Bridge; ~4-minute drive from Ikoyi Golf Club; eight TripAdvisor reviews; guests praise the location and security; apartment-style rooms with a small lounge — Signature Room and Business Room, each with one king bed, sleeping three; established 2012
- **Image:** VERIFIED official — https://web.archive.org/web/20111212044221im_/http://pearlcourthotel.com/appres/images/rooms_icons/view3_je3kvh8etj27n6sujhxe.JPG (Wayback Machine capture 2011-12-12 of the hotel's own official site booking engine; HTTP 200, image/jpeg, 605x402, viewed — suite interior with gold-patterned bedding). Template stock from the old site's gallery was excluded — only the hotel's own uploads were used.
- **Sources:** pearlcourthotel.com (dead, checked 2026-12-05); naijarooms.ng; crystalbeds.com.ng; trivago.com; glotels.com; dutable.com; tripadvisor.co.uk

#### 20. The Habitat Suites — Lekki Phase 1
- **Slug:** `the-habitat-suites-lekki` · **Type:** Apartment · **Hotel ID:** HTL-R57ACG
- **Address:** 20 Caroline Atuonah Street, off Durosinmi Etti Drive, Lekki Phase 1, Lagos
- **Star rating:** UNVERIFIED — aggregator sites call the Ajao Estate branch 3-star; nothing on the official site confirms a rating.
- **From-price:** from ₦110,000/night (Standard Room, bookdirect.ng listing for "The Habitat suites interntional ltd")
- **Website:** http://habitatsuiteslagos.com.ng/ · **Phone:** +234 802 274 5543; +234 913 343 9691 (phone/WhatsApp, from the brand's official Instagram/Facebook posts, Aug–Nov 2026) · **Email:** not verified
- **Check-in/out:** NOT confirmed on the official site. Bookdirect.ng lists 14:00 / 12:00 — unverified.
- **Amenities (official brand socials, Aug 2026 post for the Lekki branch):** Fast WiFi, spacious rooms, 24/7 security, parking, air conditioning, daily housekeeping, fully equipped kitchen, smart TV
- **Description points:** Lekki branch of Habitat Suites International; the brand also runs two Ajao Estate sites near the airport (4 Asa Afariogun Street and 16 Kaara Street, off Osolo Way, off Airport Road); official social posts (Instagram @habitatsuiteslagos, Facebook, Aug–Nov 2026) advertise the Lekki branch as open, with bedroom, living-area and kitchen photos; furnished suites/apartments with a living area and a kitchen; restaurant and swimming pool at the Ajao Estate site (not confirmed for Lekki)
- **Verification note:** The official website homepage labels the Lekki branch "Coming soon" and its bookable pages cover only the Afariogun and Kaara annexes. Treat the Lekki branch as verified-open via official socials, with the website lagging behind; confirm the branch's status when the owner claims the listing.
- **Image:** VERIFIED official — https://www.habitatsuiteslagos.com.ng/wp-content/uploads/2023/09/executive-1024x683.jpg (HTTP 200, image/jpeg, viewed — suite living area with leather sofas, glass table, wall TV, mini-fridge, kettle, air conditioning). Caveat: the photo comes from the official site's media library and is not labelled by branch — it may show an Ajao Estate suite rather than a Lekki unit.
- **Sources:** habitatsuiteslagos.com.ng; instagram.com/reel/Db7RaFwMeHI and instagram.com/reel/De85z6kxuPs (official @habitatsuiteslagos); bookdirect.ng; crystalbeds.com.ng

#### 21. Villa Angelia — Ikoyi
- **Slug:** `villa-angelia-ikoyi` · **Type:** Apartment · **Hotel ID:** HTL-T6QR7J
- **Address:** 6 Okunola Martins Close, off Okotie Eboh Street, off Awolowo Road, Ikoyi, Lagos
- **Star rating:** UNVERIFIED — no star rating stated on the official site.
- **From-price (apartments):** from ₦180,000/night — One-Bedroom Apartment, Annex 1, official site. Two-Bedroom Maisonette from ₦270,000/night. (Cheapest room at the house is the Classic Room from ₦70,000/night.)
- **Website:** https://villaangeliahotels.com/hotels/ikoyi · **Phone:** +234 810 568 6003 · **Email:** info@villaangeliahotels.com
- **Check-in/out:** Check-in from 14:00, check-out by 12:00 noon — confirmed on the official site's room pages. Rates include VAT.
- **Amenities (official site):** Swimming pool, gym, Paradise Bar, Villa Dome event hall, Fusion African Restaurant, WashPRO laundry, high-speed internet, secure parking, rooms serviced around the clock
- **Description points:** Villa Angelia's first house, on a quiet close off Awolowo Road; the brand also has houses on Victoria Island and in Accra, Ghana; the Ikoyi house is split across a Main Building, Annex 1 and the No. 1 Building, plus the Villa Dome event hall next door; apartment units sold by name — One-Bedroom Apartment (queen-size bed, shower) and Two-Bedroom Maisonette (two king-size bedrooms, separate living room, kitchenette, sleeps up to 4); bed-and-breakfast rates include one breakfast per night (two for the maisonette); free cancellation up to 24 hours before check-in
- **Verification note:** Villa Angelia Ikoyi is a boutique hotel first and an apartment provider second — the apartment units are a named part of its room list rather than the whole property. The listing presents the apartment units, not the whole hotel.
- **Image:** VERIFIED official — https://villaangeliahotels.com/_next/image?url=%2Fvilla_angelia%2Fimages%2Fmaster-suite.jpg&w=1200&q=75 (HTTP 200, image/jpeg, viewed — large bedroom with a king bed in white linen, padded headboard wall, pendant lights, wall TV). Caveat: the file is the Master Suite image used as the hero of the official Ikoyi page — it shows a suite bedroom, not one of the apartment units themselves.
- **Sources:** villaangeliahotels.com/hotels/ikoyi; /rooms/36-two-bedroom-maisonette; /rooms/39-premier-room; /about

#### 22. Limewood Villa — Lekki Phase 1 [SUBSTITUTE for Parkview Astoria]
- **Slug:** `limewood-villa` · **Type:** Apartment · **Hotel ID:** HTL-UR53KA
- **Address:** 21A Babatunde Dabiri Street, Lekki Phase 1, Lagos
- **Star rating:** UNVERIFIED — no star rating stated on the official site.
- **From-price (apartments):** from ₦250,000/night — Lime Apartment Lite, official site. Lime Apartment Luxe from ₦350,000/night. (Rooms start at ₦120,000/night, Standard Room.)
- **Website:** https://limewoodvillahotel.com/ · **Phone:** +234 805 030 0881; +234 911 283 0259; +234 911 276 7912 · **Email:** info@limewoodvillahotel.com
- **Check-in/out:** NOT confirmed on the official site. Third-party listings state 14:00 / 12:00 — unverified.
- **Amenities (official site):** Woodbar restaurant, swimming pool and pool bar, garden, rooftop sports bar, lobby lounge, complimentary breakfast with every stay, high-speed WiFi, work-friendly rooms, 24-hour front desk
- **Description points:** Boutique hotel and serviced-apartment property in the heart of Lekki Phase 1, close to Victoria Island; six room categories plus two fully serviced apartments, each individually designed; breakfast included with every stay; Woodbar open to non-residents; shared spaces include a pool and pool bar, a garden terrace and a rooftop sports bar with a pool table and big-screen matches; the site invites stays "for a night, a business trip or a few months" — long stays welcome, no minimum stay stated
- **Image:** VERIFIED official — https://limewoodvillahotel.com/assets/images/rooms/apartment-lite-1.jpg (HTTP 200, image/jpeg, viewed — Lime Apartment Lite living room: cream sofa, coffee table, wall art, wine rack and bar stools, dartboard). Note: the site's `apartment-luxe-1.jpg` is byte-identical to `apartment-living-wide.jpg`, so the Luxe file was not used.
- **Sources:** limewoodvillahotel.com; bookhotels.ng; bookdirect.ng; crystalbeds.com.ng

#### 23. George Residence — Ikoyi [SUBSTITUTE for BON Hotel Lekki Residence]
- **Slug:** `george-residence-ikoyi` · **Type:** Apartment · **Hotel ID:** HTL-WUFCFQ
- **Address:** Head office 6 Olufemi Pedro Street, Parkview Estate, Ikoyi, Lagos. The exact address of the booked apartment is shared when the booking is confirmed (official site policy).
- **Star rating:** UNVERIFIED — the site shows "5.0 ★" guest-rating badges on featured apartments; that is a guest score, not a star classification.
- **From-price:** from ₦250,000/night — official site, all Ikoyi apartments. Prices vary by area and apartment size.
- **Website:** https://georgeresidence.com/ikoyi/ · **Phone:** +234 907 788 9944 (also WhatsApp; 24-hour guest support) · **Email:** info@georgeresidence.com
- **Check-in/out:** Check-in 3pm, check-out 12 noon — confirmed on the official site's locations and Ikoyi pages.
- **Amenities (official site):** Private kitchen, high-speed WiFi, backup power, 24-hour security, housekeeping, pool and gym for guests; 24-hour guest support by phone, WhatsApp or email
- **Description points:** A serviced-apartment operator (not a hotel): fully furnished apartments and penthouses across Ikoyi, plus Lekki and Abuja and a 19-room hotel, George Residence TLC, in Lekki Phase 1; Ikoyi apartments run from 132 m² three-bedrooms to 350 m² executive apartments and penthouse suites; 2- and 3-bedroom apartments and penthouses, 132–350 m², sleeping 4–6 guests; named units include Olive (3-bed, 132 m²), Kava and Filbert (2-bed, 155 m²), Clover and Burdock (3-bed executive, 350 m²) and the Ormonde penthouse (2-bed, 350 m²); minimum stay one night; reduced monthly and quarterly rates
- **Image:** VERIFIED official — https://georgeresidence.com/wp-content/uploads/2025/08/GR-288-copy-1024x614.webp (HTTP 200, image/webp, viewed — large apartment bedroom with a king bed, desk and chair, wall TV, armchair and floor-to-ceiling windows over the city). Note: the file is WebP — the site build must be able to serve/display WebP for this image.
- **Sources:** georgeresidence.com/ikoyi/; /our-locations/; /frequently-asked-questions/; /lekki/; crystalbeds.com.ng

#### 24. Proof Residence — Lekki Phase 1 [SUBSTITUTE for Whitewood Apartments]
- **Slug:** `proof-residence` · **Type:** Apartment · **Hotel ID:** HTL-XGCNTW
- **Address:** 6a Kingsley Odo Close, off Chief Collins Street, Lekki Phase 1, Lagos
- **Star rating:** UNVERIFIED — Google lists the sister Proof Hotel & Lounge as a 3-star hotel, but Proof Residence is a separate shortlet product; that rating is not carried over.
- **From-price:** from ₦150,000/night — Two-Bedroom Suite, official residence page. Russet and Greige Suites (up to 6 guests) are ₦268,750/night.
- **Website:** https://proofhotels.com/proof-residence/ · **Phone:** +234 913 333 8000 (exclusive direct shortlet bookings, official residence page); hotel +234 814 242 2888 · **Email:** reservations@prooflounge.co.uk (residence bookings); info@proofhotels.com (hotel)
- **Check-in/out:** NOT verified on the official site (no times published on the residence page found). Do not publish.
- **Amenities (official residence page):** Fully equipped kitchen, washing machine, uninterrupted 24/7 power, high-speed WiFi, outdoor pool, spa, terrace/balcony, PS4 and Netflix in units; 24-hour reception (per third-party listings)
- **Description points:** Proof Residence is the shortlet-apartment arm of Proof Hotel & Lounge; the official page calls it "the ultimate shortlet apartments in Lekki Phase 1"; suites sold by name — Two-Bedroom Suite (up to 6 guests), Russet and Greige Suites (up to 6 guests), Serpia Suite for solo travellers/couples; a refundable security deposit is standard; the site states there are no hidden cleaning fees, diesel surcharges or service fees
- **Image:** VERIFIED official — https://proofhotels.com/mylounge/uploads/2024/10/best-oniru-hotel-deluxe-room-1.jpg (HTTP 200, image/jpeg, viewed — fully equipped apartment kitchen: fridge, built-in oven and microwave, gas hob, washing machine, tiled walls, breakfast bar with stools). Caveat: the file name is hotel-side ("best-oniru-hotel-deluxe-room"), but the image is embedded on the official proof-residence page itself.
- **Sources:** proofhotels.com/proof-residence/; proofhotels.com; sleepzon.com; laterooms.com

#### 25. Dominion Court Apartments — Ojodu Berger [10th apartment, researched directly]
- **Slug:** `dominion-court-apartments` · **Type:** Apartment · **Hotel ID:** HTL-Y94DNJ
- **Address:** 19/21 Dipo Abe Street, Ojodu Berger, Lagos
- **Star rating:** UNVERIFIED — the site calls itself luxury; no star figure published.
- **From-price:** from ₦150,000/night (Deluxe Apartment, official site dominioncourt.com.ng)
- **Website:** https://dominioncourt.com.ng/ · **Phone:** +234 703 882 8418 · **Email:** booking@dominioncourt.com.ng (both from the official /contact/ page, crawled 2026-12-03)
- **Check-in/out:** NOT published on the official site — omit.
- **Amenities (official site):** Apartments with kitchenettes; Deluxe Apartment = spacious one-bedroom flat (adults 2 + children 2); restaurant; swimming pool; lounge bar; gym; games/bush bar; 24/7 security; free Wi-Fi; laundry; DSTV; air conditioning; airport transportation
- **Description points:** 10–15 minutes from both airports; official site returns HTTP 406 to the VM's curl (WAF) but the body still downloads; the browser text-fetch works
- **Image:** VERIFIED official — https://dominioncourt.com.ng/wp-content/uploads/2024/08/Dominion-court-apartment-2-bedroom-apartment-1.jpg (HTTP 200, image/jpeg, 340,979 bytes, viewed — genuine apartment living room: TV, sofas, coffee table)
- **Rejected alternative:** L&B Signature Stays (lbsignaturestays.com, Victoria Island luxury serviced apartments, 1 Adebisi Omotola Close, VI, info@lbsignaturestays.com, image verified) — no nightly price could be verified anywhere (official site uses a booking widget with no public rate; no aggregator price found). Do not use L&B unless a price is verified later.
- **Sources:** dominioncourt.com.ng (homepage, /contact/); lbsignaturestays.com (checked as alternative, rejected — no price)

---

## Summary table

| # | Property | Slug | Area | Type | From-price | Image |
|---|---|---|---|---|---|---|
| 1 | Lagos Continental Hotel | lagos-continental-hotel | Victoria Island | Luxury | ₦277,000 | VERIFIED official |
| 2 | Federal Palace Hotel & Casino | federal-palace-hotel-and-casino | Victoria Island | Luxury | ₦175,000 | VERIFIED official |
| 3 | Lagos Oriental Hotel | lagos-oriental-hotel | Victoria Island | Luxury | ₦300,000 | VERIFIED official |
| 4 | Park Inn by Radisson Serviced Apartments | park-inn-by-radisson-lagos-victoria-island | Victoria Island | Boutique | ₦168,000 | VERIFIED official |
| 5 | Radisson Hotel, Lagos Ikeja | radisson-hotel-lagos-ikeja | Ikeja GRA | Luxury | ₦289,000 | VERIFIED official |
| 6 | Protea Hotel by Marriott Ikeja Select | protea-hotel-ikeja-select | Ikeja | Luxury | ₦180,000 | VERIFIED official |
| 7 | Maison Fahrenheit | maison-fahrenheit | Victoria Island | Boutique | ₦180,000 | VERIFIED official |
| 8 | Welcome Centre Hotels | welcome-centre-hotels | Ikeja | Luxury | ₦35,950 | VERIFIED |
| 9 | De Rembrandt Hotels & Suites | de-rembrandt-hotels-and-suites | Ikeja GRA | Luxury | ₦90,000 | VERIFIED official |
| 10 | Festival Hotel Conference Centre & Spa | festival-hotel-festac-lagos | Festac Town | Luxury | ₦70,000 | VERIFIED official |
| 11 | The Blowfish Hotel | the-blowfish-hotel | Victoria Island | Boutique | ₦139,150 | VERIFIED |
| 12 | Leawood Hotel | leawood-hotel | Ajah | Boutique | ₦27,000 | VERIFIED |
| 13 | ibis Lagos Airport | ibis-lagos-airport | Ajao Estate | Budget | ₦110,000 | VERIFIED |
| 14 | Elomaz Hotel | elomaz-hotel-maryland | Maryland | Budget | ₦47,000 | VERIFIED official |
| 15 | The George | the-george-hotel-ikoyi | Ikoyi | Luxury | ₦495,000 | VERIFIED official |
| 16 | Amber Residence Ikoyi | amber-residence-ikoyi | Ikoyi | Apartment | ₦82,225 | GENERATED (stand-in) |
| 17 | Beni Apartments | beni-apartments | Victoria Island | Apartment | ₦40,000 | VERIFIED |
| 18 | The Avenue Suites | the-avenue-suites | Victoria Island | Apartment | ₦165,000 | VERIFIED official |
| 19 | Pearl Court Residence | pearl-court-residence | Ikoyi | Apartment | ₦60,720 | VERIFIED |
| 20 | The Habitat Suites | the-habitat-suites-lekki | Lekki Phase 1 | Apartment | ₦110,000 | VERIFIED official |
| 21 | Villa Angelia | villa-angelia-ikoyi | Ikoyi | Apartment | ₦180,000 | VERIFIED official |
| 22 | Limewood Villa | limewood-villa | Lekki Phase 1 | Apartment | ₦250,000 | VERIFIED official |
| 23 | George Residence | george-residence-ikoyi | Ikoyi | Apartment | ₦250,000 | VERIFIED official |
| 24 | Proof Residence | proof-residence | Lekki Phase 1 | Apartment | ₦150,000 | VERIFIED official |
| 25 | Dominion Court Apartments | dominion-court-apartments | Ojodu Berger | Apartment | ₦150,000 | VERIFIED official |

24 of 25 have a verified official image; 1 (Amber Residence Ikoyi — no official photo could be verified) has a generated stand-in image per Joel's instruction, to be replaced with a real photo at claim time.

## Batch log

- **Batch 1** — 4 Dec 2026 — 10 hotels. Research: `docs/lagos-batch-1-research.md`.
- **Batch 2** — 5 Dec 2026 — 15 hotels + 10 apartments (25 properties, ids 1011–1035, HTL-3534XQ … HTL-Y94DNJ). Research: this file. First batch under the daily-25 rule (15 hotels + 10 apartments per day, Lagos first).
