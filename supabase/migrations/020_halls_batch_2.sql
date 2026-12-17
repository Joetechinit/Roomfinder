-- 020_halls_batch_2.sql
-- RoomFinder event halls batch 2 (researched 16 Dec 2026, renumbered 17 Dec 2026): 5 more real Lagos
-- halls as UNCLAIMED directory listings (ids 106-110 in
-- data/real-halls.ts). Runs AFTER migrations 001-019 (017 adds the
-- hall directory columns and price-on-request support). Safe to
-- re-run: ON CONFLICT (slug) DO NOTHING inserts.

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('balmoral-convention-centre', 'Balmoral Convention Centre', 'Lagos', 'Victoria Island', 4000, 0, 0, 0, '/images/halls/balmoral-convention-centre.jpg', array['Secured parking','Security','Changing rooms','Sound, lighting and screens via technical partners','Hotel rooms on site'], 'A very large convention centre on the Federal Palace Hotel premises on Ahmadu Bello Way, Victoria Island, expandable for conferences, exhibitions, banquets and concerts.', 'unclaimed', '6-8 Ahmadu Bello Way, Victoria Island, Lagos', '+234 700 700 6000', '', 'https://balmoral.com.ng/why-us/balmoral-convention-centre-vi/')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('harbour-point', 'Harbour Point', 'Lagos', 'Victoria Island', 1200, 0, 0, 0, '/images/halls/harbour-point.jpg', array['Fully air-conditioned','Changing rooms','Four caterer serveries','Multimedia facilities','Enclosed parking for 500+ cars','Three standby generators'], 'A waterfront events venue on Wilmot Point Road, Victoria Island, run by Eventful Nigeria, with a main hall for banquets and conferences plus board and seminar rooms.', 'unclaimed', '4 Wilmot Point Road, off Ahmadu Bello Way, Victoria Island, Lagos', '', '', 'https://eventfulnigeria.com/harbour-point/')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('the-lekki-coliseum', 'The Lekki Coliseum', 'Lagos', 'Lekki Phase 1', 1800, 0, 0, 0, '/images/halls/the-lekki-coliseum.jpg', array['Imperial Hall with mezzanine','Skyview rooftop','Conference rooms','Parking for 500 cars','44-room hotel on site','Cinema and pool'], 'A Lekki Phase 1 events complex off Admiralty Way with the Imperial Hall, a rooftop space and conference rooms, plus a hotel, cinema and pool on site.', 'unclaimed', 'Plot 14 Providence Street, off Admiralty Way, Lekki Phase 1, Lagos', '+234 701 278 4393', 'sales@thelekkicoliseum.com', 'https://thelekkicoliseum.com/')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('sheba-centre', 'Sheba Centre', 'Lagos', 'Maryland, Ikeja', 1000, 0, 0, 0, '/images/halls/sheba-centre.jpg', array['Marquee hall','Conference and training room','Parking','CCTV and security','Green photo area','Children''s play garden'], 'A Maryland, Ikeja events centre on Mobolaji Bank Anthony Way with a 1,000-seater marquee and a smaller conference and training room.', 'unclaimed', '20 Mobolaji Bank Anthony Way, Maryland, Ikeja, Lagos', '', '', '')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('the-monarch-event-centre', 'The Monarch Event Centre', 'Lagos', 'Ikate Elegushi, Lekki', 1500, 0, 0, 0, '/images/halls/the-monarch-event-centre.jpg', array['Six halls','Throne Room main hall','Rooftop space','Cathedral ceremony area','Smaller private rooms'], 'A multi-hall events centre at Ikate Elegushi on the Lekki-Epe Expressway, with a large Throne Room, rooftop and smaller rooms for weddings and corporate events.', 'unclaimed', 'Ikate Elegushi, Lekki-Epe Expressway, Lekki, Lagos', '', '', '')
on conflict (slug) do nothing;
