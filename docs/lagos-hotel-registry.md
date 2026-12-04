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

## Names to AVOID (collisions / confusion)

- **Lagos Continental Hotel** (real, Victoria Island, 5★) — NOT in the registry yet. Do NOT add it until the invented demo entry "Lagos Continental Suites" in `data/hotels.ts` is retired or renamed; the two names are confusingly similar.
- **Ibis Lagos Airport (Ajao Estate)** — a separate Accor property from Ibis Lagos Ikeja (Toyin Street). If added later, it gets its own row; never merge the two.
- **Southern Sun Ikoyi** — old brand name of Mövenpick Hotel Ikoyi Lagos (row 4). It is an alias, not a separate hotel. Never add it as its own row.

## Batch log

- **Batch 1** — 4 Dec 2026 — 10 hotels (above). Research: `docs/lagos-batch-1-research.md`.
- **Batch 2** — not started. Next 10 Lagos hotels; check this file first.
