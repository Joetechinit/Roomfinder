-- RoomFinder claim system — Phase 2 (owner claims + verification).
-- Run this whole file in the Supabase SQL Editor (Dashboard > SQL Editor
-- > New query > paste > Run), AFTER 001_initial_schema.sql. It is safe
-- to run once; every statement is guarded with IF NOT EXISTS / IF EXISTS.
--
-- What it does:
--   * properties gain a verification status (unclaimed by default) plus
--     who claimed it and who verified it. The rows already in the table
--     are the seeded demo listings — they were never visited or
--     verified, so they stay 'unclaimed' and hidden from guests, exactly
--     like any real hotel that has not been verified yet. Real hotels
--     added after this migration also start as 'unclaimed' and stay
--     hidden from guests until the RoomFinder team has visited and
--     approved them (or an admin marks a hotel verified from the team's
--     own findings).
--   * claims table — one row per claim (existing hotel or new listing).
--   * property_photos — ordered photos per property (carousel).
--   * payout_details — a property's bank details, admin + owning owner
--     only, never visible to guests or other owners.
--   * profiles.role gains 'hotel_owner' (replacing the old 'partner').
--   * storage bucket 'property-photos' (public read) for owner uploads.
--   * RLS: the public site reads verified properties only; a signed-in
--     hotel owner reads unclaimed properties (to claim) and their own;
--     admin reads everything. Writes go through the Next.js API routes
--     with the Secret key, which bypasses RLS.

-- ------------------------------------------------- role: partner -> hotel_owner
-- Drop the old check first: it forbids 'hotel_owner', so the update
-- below would fail while it is still in place.
alter table public.profiles drop constraint if exists profiles_role_check;
update public.profiles set role = 'hotel_owner' where role = 'partner';
alter table public.profiles
  add constraint profiles_role_check
  check (role in ('customer', 'hotel_owner', 'admin'));

-- ------------------------------------------------------- owner usernames
-- The short "List your property" form accepts an email OR a username.
-- Supabase Auth only takes an email, so a username is mapped to an
-- internal email <username>@roomfinder.local (see lib/ownerAuth.ts);
-- the chosen username is stored here so the owner can be shown and
-- found by it. Unique, so two owners can never claim the same name.
-- (A signed-out visitor cannot read profiles, so a taken username is
-- reported from the sign-up error — the internal email collides, and
-- Supabase answers "User already registered".)
alter table public.profiles
  add column if not exists username text;
create unique index if not exists profiles_username_idx
  on public.profiles (username) where username is not null;

-- ------------------------------------------------------- verification status
alter table public.properties
  add column if not exists verification_status text not null default 'unclaimed'
  check (verification_status in ('unclaimed', 'claim_requested', 'verifying', 'verified', 'rejected'));
alter table public.properties
  add column if not exists claimed_by uuid references public.profiles (id) on delete set null;
alter table public.properties
  add column if not exists verified_at timestamptz;
alter table public.properties
  add column if not exists verified_by uuid references public.profiles (id) on delete set null;
alter table public.properties
  add column if not exists verification_notes text not null default '';
-- Owner-editable house policies (check-in, cancellation, pets...).
-- Shown on the hotel page when set; the site-wide defaults apply
-- when it is empty.
alter table public.properties
  add column if not exists policies text not null default '';

create index if not exists properties_verification_idx
  on public.properties (verification_status);
create index if not exists properties_claimed_by_idx
  on public.properties (claimed_by);

-- The seeded demo rows were never visited or verified, so they stay
-- 'unclaimed' — the same as any real hotel that has not been verified.
-- Guests see a property only once its status is 'verified'; owners see
-- unclaimed properties so they can claim them. (The column default is
-- already 'unclaimed', so this UPDATE is a no-op for the seeded rows —
-- it is written out so the intent is explicit and so a re-run after a
-- bad earlier run puts them back.)
update public.properties
  set verification_status = 'unclaimed'
  where verification_status = 'verified'
    and claimed_by is null
    and verified_at is null;

-- -------------------------------------------------------------------- claims
create table if not exists public.claims (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  kind text not null check (kind in ('existing', 'new')),
  claimant_id uuid not null references public.profiles (id) on delete cascade,
  claimant_name text not null,
  claimant_phone text not null,
  proof_text text not null,
  proof_url text not null default '',
  status text not null default 'pending'
    check (status in ('pending', 'verifying', 'approved', 'rejected')),
  admin_notes text not null default '',
  decided_by uuid references public.profiles (id) on delete set null,
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists claims_property_idx on public.claims (property_id);
create index if not exists claims_claimant_idx on public.claims (claimant_id);
create index if not exists claims_status_idx on public.claims (status);

drop trigger if exists claims_set_updated_at on public.claims;
create trigger claims_set_updated_at
  before update on public.claims
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------ property_photos
create table if not exists public.property_photos (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  url text not null,
  sort_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists property_photos_property_idx
  on public.property_photos (property_id);

-- ------------------------------------------------------------ payout_details
-- One payout record per property. Bank details are sensitive: no
-- public policy on this table at all.
create table if not exists public.payout_details (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null unique references public.properties (id) on delete cascade,
  bank_name text not null,
  account_number text not null,
  account_name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists payout_details_set_updated_at on public.payout_details;
create trigger payout_details_set_updated_at
  before update on public.payout_details
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------- storage: photo bucket
insert into storage.buckets (id, name, public)
values ('property-photos', 'property-photos', true)
on conflict (id) do nothing;

-- ------------------------------------------------- role helper (RLS policies)
-- Security-definer so it can read the caller's own profiles row even
-- though profiles RLS only allows reading your own row.
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- ------------------------------------------------- Row Level Security (RLS)
alter table public.claims enable row level security;
alter table public.property_photos enable row level security;
alter table public.payout_details enable row level security;

-- Properties: the public site reads verified listings only. The old
-- "any active listing" policy is replaced — it would have leaked
-- unclaimed hotels to guests.
drop policy if exists properties_select_active on public.properties;
drop policy if exists properties_select_verified on public.properties;
create policy properties_select_verified on public.properties
  for select to anon, authenticated
  using (is_active = true and verification_status = 'verified');

drop policy if exists properties_select_own on public.properties;
create policy properties_select_own on public.properties
  for select to authenticated
  using (claimed_by = auth.uid());

drop policy if exists properties_select_unclaimed on public.properties;
create policy properties_select_unclaimed on public.properties
  for select to authenticated
  using (
    verification_status = 'unclaimed'
    and public.current_user_role() in ('hotel_owner', 'admin')
  );

drop policy if exists properties_select_admin on public.properties;
create policy properties_select_admin on public.properties
  for select to authenticated
  using (public.current_user_role() = 'admin');

-- Rooms: public reads rooms of verified listings; an owner reads the
-- rooms of their own properties, an admin reads all.
drop policy if exists rooms_select_active_property on public.rooms;
drop policy if exists rooms_select_visible on public.rooms;
create policy rooms_select_visible on public.rooms
  for select to anon, authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = rooms.property_id
      and p.is_active = true
      and (
        p.verification_status = 'verified'
        or p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

-- Claims: a claimant reads their own claims, an admin reads all.
-- Inserts are by the claimant themself; updates are admin-only
-- (the app updates through the API route with the Secret key).
drop policy if exists claims_select_own on public.claims;
create policy claims_select_own on public.claims
  for select to authenticated
  using (claimant_id = auth.uid());

drop policy if exists claims_select_admin on public.claims;
create policy claims_select_admin on public.claims
  for select to authenticated
  using (public.current_user_role() = 'admin');

drop policy if exists claims_insert_own on public.claims;
create policy claims_insert_own on public.claims
  for insert to authenticated
  with check (claimant_id = auth.uid());

drop policy if exists claims_update_admin on public.claims;
create policy claims_update_admin on public.claims
  for update to authenticated
  using (public.current_user_role() = 'admin')
  with check (public.current_user_role() = 'admin');

-- Photos: public reads photos of verified listings; owners read their
-- own properties' photos, admin reads all. Writes go through the API
-- route with the Secret key; the policies below also allow an owner
-- to manage their own property's photos directly.
drop policy if exists property_photos_select_visible on public.property_photos;
create policy property_photos_select_visible on public.property_photos
  for select to anon, authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = property_photos.property_id
      and (
        p.verification_status = 'verified'
        or p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

drop policy if exists property_photos_insert_owner on public.property_photos;
create policy property_photos_insert_owner on public.property_photos
  for insert to authenticated
  with check (exists (
    select 1 from public.properties p
    where p.id = property_photos.property_id
      and (
        p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

drop policy if exists property_photos_update_owner on public.property_photos;
create policy property_photos_update_owner on public.property_photos
  for update to authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = property_photos.property_id
      and (
        p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

drop policy if exists property_photos_delete_owner on public.property_photos;
create policy property_photos_delete_owner on public.property_photos
  for delete to authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = property_photos.property_id
      and (
        p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

-- Payout details: only the owning owner and the admin. No anon
-- policy, no policy for other owners, no policy for customers.
drop policy if exists payout_details_select_owner_admin on public.payout_details;
create policy payout_details_select_owner_admin on public.payout_details
  for select to authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = payout_details.property_id
      and (
        p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

drop policy if exists payout_details_insert_owner on public.payout_details;
create policy payout_details_insert_owner on public.payout_details
  for insert to authenticated
  with check (exists (
    select 1 from public.properties p
    where p.id = payout_details.property_id
      and (
        p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

drop policy if exists payout_details_update_owner on public.payout_details;
create policy payout_details_update_owner on public.payout_details
  for update to authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = payout_details.property_id
      and (
        p.claimed_by = auth.uid()
        or public.current_user_role() = 'admin'
      )
  ));

-- Storage objects for the photo bucket: anyone may read a photo
-- (they are shown on public hotel pages); only signed-in users may
-- write, and only into this bucket. The app uploads through the API
-- route with the Secret key, which bypasses these policies.
drop policy if exists property_photos_storage_read on storage.objects;
create policy property_photos_storage_read on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'property-photos');

drop policy if exists property_photos_storage_write on storage.objects;
create policy property_photos_storage_write on storage.objects
  for insert to authenticated
  with check (bucket_id = 'property-photos');

drop policy if exists property_photos_storage_update on storage.objects;
create policy property_photos_storage_update on storage.objects
  for update to authenticated
  using (bucket_id = 'property-photos')
  with check (bucket_id = 'property-photos');

drop policy if exists property_photos_storage_delete on storage.objects;
create policy property_photos_storage_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'property-photos');
