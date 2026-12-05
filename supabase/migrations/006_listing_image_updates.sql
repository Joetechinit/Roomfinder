-- RoomFinder migration 006 — listing image updates.
-- Run AFTER migrations 002, 003, 004 and 005, in the Supabase SQL Editor
-- (Dashboard > SQL Editor > New query > paste > Run). Safe to re-run.
--
-- What it does:
--   Sets the verified official photo for De Phantom Continental Hotel
--   Chevron, whose listing was created by migration 003 (already run)
--   with the '/hotel-photo-coming-soon.svg' placeholder. The photo is
--   the hotel's own night exterior with its illuminated "DE PHANTOM"
--   signage, recovered from a Wayback Machine capture of the hotel's
--   own website (dephantomhotelgroup.com is currently unreachable —
--   expired certificate — so the archived copy is used).
--
--   De Phantom Continental Hotel Ikate still has no verifiable official
--   photo and is intentionally left on the placeholder.
--
-- The batch-2 image updates (Welcome Centre, Blowfish, Leawood,
-- ibis Airport, Beni, Pearl Court) are NOT here — migration 005 was
-- edited in place before it was run.

update public.properties
set image = 'https://web.archive.org/web/20220919175144id_/https://dephantomhotelgroup.com/wp-content/uploads/2019/10/IMGL8780-1-scaled.jpg'
where slug = 'de-phantom-continental-hotel-chevron';
