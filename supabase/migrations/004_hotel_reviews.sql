-- RoomFinder hotel reviews — guest reviews on hotel pages.
-- Run this whole file in the Supabase SQL Editor (Dashboard > SQL Editor
-- > New query > paste > Run), AFTER 002_claim_system.sql and
-- 003_real_hotels_directory.sql. It is safe to run once; every
-- statement is guarded with IF NOT EXISTS / IF EXISTS.
--
-- What it does:
--   * hotel_reviews table — one row per guest review, with the hotel
--     slug, the guest's name, a 1–5 star rating and the review text.
--     status starts at 'pending': a review only appears on the hotel
--     page once an admin approves it from /admin/reviews.
--   * RLS: the public site reads approved reviews only; writes go
--     through the Next.js API routes with the Secret key, which
--     bypasses RLS. Admins read and moderate everything through
--     /api/admin/reviews (role-checked server-side).

create table if not exists public.hotel_reviews (
  id uuid primary key default gen_random_uuid(),
  hotel_slug text not null,
  hotel_name text not null,
  guest_name text not null,
  rating integer not null check (rating between 1 and 5),
  review text not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.hotel_reviews enable row level security;

drop policy if exists hotel_reviews_select_approved on public.hotel_reviews;
create policy hotel_reviews_select_approved on public.hotel_reviews
  for select using (status = 'approved');

create index if not exists hotel_reviews_slug_status_idx
  on public.hotel_reviews (hotel_slug, status, created_at desc);
