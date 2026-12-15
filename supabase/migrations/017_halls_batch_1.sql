-- 017_halls_batch_1.sql
-- RoomFinder event halls batch 1 (15 Dec 2026): first 5 real Lagos
-- halls as UNCLAIMED directory listings, plus hall directory columns
-- and price-on-request support (price_per_day = 0). Runs AFTER
-- migrations 001-016. Safe to re-run: guarded columns, ON CONFLICT
-- DO NOTHING inserts, idempotent demo deactivation.
-- The 8 invented demo halls are deactivated here; the site also
-- excludes their slugs in code, so guests never see them either way.

alter table public.halls add column if not exists verification_status text not null default 'unclaimed';
alter table public.halls add column if not exists address text;
alter table public.halls add column if not exists phone text;
alter table public.halls add column if not exists email text;
alter table public.halls add column if not exists website text;

alter table public.halls drop constraint if exists halls_price_per_day_check;
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'halls_price_per_day_nonnegative') then
    alter table public.halls add constraint halls_price_per_day_nonnegative check (price_per_day >= 0);
  end if;
end $$;

update public.halls set is_active = false where slug in (
  'lekki-grand-banquet-hall','victoria-island-conference-centre',
  'ikoyi-royal-events-hall','ikeja-city-events-arena',
  'ajah-lagoon-events-pavilion','surulere-community-events-hall',
  'yaba-heritage-events-hall','ikorodu-riverside-events-centre'
);


insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('landmark-centre', 'Landmark Centre', 'Lagos', 'Victoria Island Annex, Oniru', 2500, 0, 0, 0, '/images/halls/landmark-centre.jpg', array['Two subdividable halls','Conference and meeting rooms','Green rooms','In-house catering','Exhibition vehicle access','Beachfront setting'], 'A large beachfront exhibition and events centre in Landmark Village, Victoria Island Annex, with two subdividable halls, meeting rooms and green rooms for exhibitions, conferences, banquets and concerts.', 'unclaimed', 'Plot 3 & 4 Water Corporation Road, Victoria Island Annex, Lagos', '+234 700 777 7777', 'info@landmarklagos.com', 'https://landmarklagos.com/')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('the-civic-centre', 'The Civic Centre', 'Lagos', 'Victoria Island', 800, 0, 0, 6950000, '/images/halls/the-civic-centre.jpg', array['Stage and podium','Audio-visuals and projector','Tables and chairs','Wheelchair access','Parking with security','Waterfront setting'], 'A waterfront events centre opposite 1004 Estate on Ozumba Mbadiwe Avenue, Victoria Island, with five halls from meeting rooms to a grand banquet hall for weddings, galas and corporate events.', 'unclaimed', 'Opposite 1004 Estate, Ozumba Mbadiwe Avenue, Victoria Island, Lagos', '+234 704 700 6770', 'info@theciviccentre.com', 'https://www.theciviccentre.com/')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('eko-convention-centre', 'Eko Convention Centre', 'Lagos', 'Victoria Island', 6000, 0, 0, 0, '/images/halls/eko-convention-centre.jpg', array['Divisible main hall','Built-in sound system','Professional lighting','Roll-away stage','Grand Ballroom','13 meeting rooms'], 'A very large multipurpose conference, banquet and exhibition centre inside Eko Hotels & Suites, Victoria Island, divisible for smaller events, with a separate ballroom and 13 meeting rooms.', 'unclaimed', 'Plot 1415 Adetokunbo Ademola Street, Victoria Island, Lagos', '+234 909 277 2700', 'banquet@ekohotels.com', 'https://www.ekohotels.com/eko-convention-center.php')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('muson-centre', 'MUSON Centre', 'Lagos', 'Onikan, Lagos Island', 1000, 0, 0, 0, '/images/halls/muson-centre.jpg', array['Shell Zenith Bank Hall','Agip Recital Hall','School of Music on site','Orchestra and choir home'], 'A long-established Onikan arts centre run by the Musical Society of Nigeria, with a main multipurpose hall and a recital hall used for concerts, AGMs, conferences and ceremonies.', 'unclaimed', '8/9 Marina Road, Onikan, Lagos', '+234 807 760 7675', '', 'https://muson.org/')
on conflict (slug) do nothing;

insert into public.halls (slug, name, city, area, capacity, rating, reviews_count, price_per_day, image, facilities, description, verification_status, address, phone, email, website)
values ('classique-events-place', 'Classique Events Place', 'Lagos', 'Oregun, Ikeja', 1200, 0, 0, 0, '/images/halls/classique-events-place.jpg', array['Air-conditioned halls','Theatrical lighting','Audio/video multimedia','LED screens','Changing rooms and VIP lounges','On-site parking'], 'An Ikeja events and conference venue on Kudirat Abiola Way, Oregun, with several air-conditioned halls, built-in lighting and multimedia for weddings, corporate events and banquets.', 'unclaimed', '7A Kudirat Abiola Way, Oregun, Ikeja, Lagos', '+234 818 515 0080', 'info@classique.ng', 'https://classique.ng/')
on conflict (slug) do nothing;
