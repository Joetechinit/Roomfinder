-- RoomFinder initial schema — Phase 1 backend.
-- Run this whole file in the Supabase SQL Editor (Dashboard > SQL Editor
-- > New query > paste > Run). It is safe to run once on a fresh project.
-- It creates the tables, indexes, Row Level Security and policies.
-- Prices are whole naira (INTEGER). Ratings are out of 10, one decimal.
-- Demo listings keep their invented data; nothing here is real inventory.

-- ---------------------------------------------------------------- properties
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  property_type text not null check (property_type in ('Luxury', 'Budget', 'Resort', 'Apartment', 'Boutique')),
  city text not null default 'Lagos',
  area text not null,
  address text,
  stars integer not null check (stars between 1 and 5),
  rating numeric(3, 1) not null check (rating between 0 and 10),
  reviews_count integer not null default 0,
  price_per_night integer not null check (price_per_night > 0),
  image text not null,
  facilities text[] not null default '{}',
  description text not null default '',
  featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists properties_slug_idx on public.properties (slug);
create index if not exists properties_area_idx on public.properties (area);
create index if not exists properties_price_idx on public.properties (price_per_night);
create index if not exists properties_type_idx on public.properties (property_type);

-- --------------------------------------------------------------------- rooms
create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties (id) on delete cascade,
  slug text not null unique,
  name text not null,
  description text not null default '',
  capacity integer not null check (capacity > 0),
  bed_type text not null,
  size_sqm integer not null check (size_sqm > 0),
  price_per_night integer not null check (price_per_night > 0),
  image text not null,
  facilities text[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists rooms_property_idx on public.rooms (property_id);
create index if not exists rooms_slug_idx on public.rooms (slug);

-- --------------------------------------------------------------------- halls
create table if not exists public.halls (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  city text not null default 'Lagos',
  area text not null,
  capacity integer not null check (capacity > 0),
  rating numeric(3, 1) not null check (rating between 0 and 10),
  reviews_count integer not null default 0,
  price_per_day integer not null check (price_per_day > 0),
  image text not null,
  facilities text[] not null default '{}',
  description text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists halls_slug_idx on public.halls (slug);
create index if not exists halls_area_idx on public.halls (area);

-- ------------------------------------------------------------------ profiles
-- One row per Supabase Auth user. Role decides which dashboard they see.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'partner', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------------ bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  property_id uuid not null references public.properties (id),
  room_id uuid not null references public.rooms (id),
  user_id uuid references auth.users (id),
  guest_name text not null,
  guest_email text not null,
  guest_phone text not null,
  check_in date not null,
  check_out date not null,
  nights integer not null check (nights > 0),
  guests integer not null check (guests > 0),
  rooms_booked integer not null default 1 check (rooms_booked > 0),
  total_amount integer not null check (total_amount > 0),
  vat_amount integer not null default 0,
  service_fee integer not null default 2500,
  payment_method text not null default 'paystack',
  paystack_reference text,
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  status text not null default 'confirmed'
    check (status in ('confirmed', 'cancelled', 'completed')),
  created_at timestamptz not null default now(),
  constraint bookings_dates_check check (check_out > check_in)
);

create index if not exists bookings_reference_idx on public.bookings (reference);
create index if not exists bookings_user_idx on public.bookings (user_id);
create index if not exists bookings_property_idx on public.bookings (property_id);

-- ------------------------------------------------------------ hall enquiries
create table if not exists public.hall_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  hall_id uuid not null references public.halls (id),
  name text not null,
  phone text not null,
  event_date date not null,
  guests integer not null check (guests > 0),
  message text not null default '',
  status text not null default 'new'
    check (status in ('new', 'contacted', 'confirmed', 'declined')),
  created_at timestamptz not null default now()
);

create index if not exists hall_enquiries_reference_idx on public.hall_enquiries (reference);
create index if not exists hall_enquiries_hall_idx on public.hall_enquiries (hall_id);

-- ------------------------------------------------------- updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists properties_set_updated_at on public.properties;
create trigger properties_set_updated_at
  before update on public.properties
  for each row execute function public.set_updated_at();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ------------------------------------------------- Row Level Security (RLS)
-- RLS is ON everywhere. With no policy, a table is locked. The policies
-- below open only what the public site needs. Writes to bookings and
-- hall enquiries go through the Next.js API routes with the Secret key,
-- which bypasses RLS. Never open public INSERT on those tables.
alter table public.properties enable row level security;
alter table public.rooms enable row level security;
alter table public.halls enable row level security;
alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.hall_enquiries enable row level security;

-- Anyone may read active listings. Inactive listings stay hidden.
drop policy if exists properties_select_active on public.properties;
create policy properties_select_active on public.properties
  for select to anon, authenticated
  using (is_active = true);

-- Anyone may read rooms of active listings.
drop policy if exists rooms_select_active_property on public.rooms;
create policy rooms_select_active_property on public.rooms
  for select to anon, authenticated
  using (exists (
    select 1 from public.properties p
    where p.id = rooms.property_id and p.is_active = true
  ));

-- Anyone may read active halls.
drop policy if exists halls_select_active on public.halls;
create policy halls_select_active on public.halls
  for select to anon, authenticated
  using (is_active = true);

-- A signed-in customer reads only their own bookings.
drop policy if exists bookings_select_own on public.bookings;
create policy bookings_select_own on public.bookings
  for select to authenticated
  using (user_id = auth.uid());

-- A user reads and edits only their own profile row.
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
  for select to authenticated
  using (id = auth.uid());

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check (id = auth.uid());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());
