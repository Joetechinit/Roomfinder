import { cache } from "react";
import { connection } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { hotels as demoHotels, getHotelBySlug as demoHotelBySlug } from "@/data/hotels";
import { halls as demoHalls, getHallBySlug as demoHallBySlug } from "@/data/halls";
import { getRoomsForHotel as demoRoomsForHotel } from "@/data/rooms";
import { mapDbBookingToDemo, type DbBookingRow } from "@/lib/bookings";
import type { AccommodationType, DemoBooking, Hall, Hotel, Room } from "@/types";

/**
 * Server-side data layer — the single place the site reads listings,
 * rooms, bookings and enquiries from Supabase.
 *
 * SERVER ONLY: this module imports getServerSupabase() (Secret key,
 * bypasses RLS). Never import it from a client component — client
 * pages read through server components, API routes, or the browser
 * client in lib/supabase.ts.
 *
 * Every function falls back to the demo data files when Supabase is
 * not configured (env vars missing) or a query fails, so the site
 * always renders — never a crash or an empty page. Reads are cached
 * per request with React cache() so metadata + page share one query.
 * Each function awaits connection() first, so pages that read from
 * here render at request time (Cache Components has no
 * `dynamic = "force-dynamic"` — connection() is its replacement).
 */

/* ---------- Row shapes (PostgREST returns plain JSON) ---------- */

interface PropertyRow {
  slug: string;
  name: string;
  property_type: string;
  city: string;
  area: string;
  stars: number;
  rating: number;
  reviews_count: number;
  price_per_night: number;
  image: string;
  facilities: string[];
  description: string;
}

interface RoomRow {
  slug: string;
  name: string;
  description: string;
  capacity: number;
  bed_type: string;
  size_sqm: number;
  price_per_night: number;
  image: string;
  facilities: string[];
}

interface HallRow {
  slug: string;
  name: string;
  city: string;
  area: string;
  capacity: number;
  rating: number;
  reviews_count: number;
  price_per_day: number;
  image: string;
  facilities: string[];
  description: string;
}

/** The demo types use a numeric id; the database uses uuids. A stable
 *  hash of the slug keeps React keys and the demo room-image picker
 *  working without changing the shared types. */
function slugId(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return (hash % 900000) + 1000;
}

function mapProperty(row: PropertyRow): Hotel {
  return {
    id: slugId(row.slug),
    slug: row.slug,
    name: row.name,
    city: row.city,
    area: row.area,
    stars: row.stars,
    rating: Number(row.rating),
    reviewsCount: row.reviews_count,
    pricePerNight: row.price_per_night,
    image: row.image,
    type: row.property_type as AccommodationType,
    facilities: row.facilities ?? [],
    description: row.description ?? "",
  };
}

function mapRoom(row: RoomRow): Room {
  return {
    id: row.slug,
    name: row.name,
    description: row.description ?? "",
    capacity: row.capacity,
    bedType: row.bed_type,
    sizeSqm: row.size_sqm,
    pricePerNight: row.price_per_night,
    image: row.image,
    facilities: row.facilities ?? [],
  };
}

function mapHall(row: HallRow): Hall {
  return {
    id: slugId(row.slug),
    slug: row.slug,
    name: row.name,
    city: row.city,
    area: row.area,
    capacity: row.capacity,
    rating: Number(row.rating),
    reviewsCount: row.reviews_count,
    pricePerDay: row.price_per_day,
    image: row.image,
    facilities: row.facilities ?? [],
    description: row.description ?? "",
  };
}

/* ---------- Properties ---------- */

/** All active properties, best rated first. Demo data on any failure. */
export const getProperties = cache(async (): Promise<Hotel[]> => {
  await connection();
  try {
    if (!isSupabaseConfigured()) return demoHotels;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("properties")
      .select(
        "slug,name,property_type,city,area,stars,rating,reviews_count,price_per_night,image,facilities,description"
      )
      .eq("is_active", true)
      .order("rating", { ascending: false });
    if (error || !data || data.length === 0) return demoHotels;
    return (data as unknown as PropertyRow[]).map(mapProperty);
  } catch {
    return demoHotels;
  }
});

export const getPropertyBySlug = cache(
  async (slug: string): Promise<Hotel | undefined> => {
    await connection();
    try {
      if (!isSupabaseConfigured()) return demoHotelBySlug(slug);
      const supabase = getServerSupabase();
      const { data, error } = await supabase
        .from("properties")
        .select(
          "slug,name,property_type,city,area,stars,rating,reviews_count,price_per_night,image,facilities,description"
        )
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();
      if (error || !data) return demoHotelBySlug(slug);
      return mapProperty(data as unknown as PropertyRow);
    } catch {
      return demoHotelBySlug(slug);
    }
  }
);

/* ---------- Rooms ---------- */

/**
 * The rooms of one property, read straight from the rooms table —
 * the seeded prices already match the derived pricing (Standard
 * 0.85× / Deluxe base / Executive Suite 1.6×). Demo rooms on failure.
 */
export async function getRoomsForProperty(property: Hotel): Promise<Room[]> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return demoRoomsForHotel(property);
    const supabase = getServerSupabase();
    const { data: prop, error: propError } = await supabase
      .from("properties")
      .select("id")
      .eq("slug", property.slug)
      .maybeSingle();
    if (propError || !prop) return demoRoomsForHotel(property);
    const { data, error } = await supabase
      .from("rooms")
      .select(
        "slug,name,description,capacity,bed_type,size_sqm,price_per_night,image,facilities"
      )
      .eq("property_id", (prop as { id: string }).id)
      .order("price_per_night", { ascending: true });
    if (error || !data || data.length === 0) return demoRoomsForHotel(property);
    return (data as unknown as RoomRow[]).map(mapRoom);
  } catch {
    return demoRoomsForHotel(property);
  }
}

/* ---------- Halls ---------- */

/** All active event halls, best rated first. Demo data on any failure. */
export const getHalls = cache(async (): Promise<Hall[]> => {
  await connection();
  try {
    if (!isSupabaseConfigured()) return demoHalls;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("halls")
      .select(
        "slug,name,city,area,capacity,rating,reviews_count,price_per_day,image,facilities,description"
      )
      .eq("is_active", true)
      .order("rating", { ascending: false });
    if (error || !data || data.length === 0) return demoHalls;
    return (data as unknown as HallRow[]).map(mapHall);
  } catch {
    return demoHalls;
  }
});

export const getHallBySlug = cache(
  async (slug: string): Promise<Hall | undefined> => {
    await connection();
    try {
      if (!isSupabaseConfigured()) return demoHallBySlug(slug);
      const supabase = getServerSupabase();
      const { data, error } = await supabase
        .from("halls")
        .select(
          "slug,name,city,area,capacity,rating,reviews_count,price_per_day,image,facilities,description"
        )
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();
      if (error || !data) return demoHallBySlug(slug);
      return mapHall(data as unknown as HallRow);
    } catch {
      return demoHallBySlug(slug);
    }
  }
);

/* ---------- Bookings + enquiries (admin) ---------- */

/**
 * Every booking in the database, newest first, mapped to the shape
 * the dashboards render. Returns null when the database cannot be
 * reached — callers fall back to demo data. An empty array means the
 * database is live and simply has no bookings yet.
 */
export async function getAdminBookings(): Promise<DemoBooking[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("bookings")
      .select(
        "reference,check_in,check_out,nights,guests,rooms_booked,guest_name,guest_email,total_amount,payment_method,payment_status,status,created_at,properties(name,slug,area,city,image),rooms(name)"
      )
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) return null;
    return (data as unknown as DbBookingRow[]).map(mapDbBookingToDemo);
  } catch {
    return null;
  }
}

/** One hall enquiry from the database, in the admin's table shape. */
export interface AdminEnquiry {
  reference: string;
  hallName: string;
  hallSlug: string;
  name: string;
  phone: string;
  eventDate: string;
  guests: number;
  message: string;
  status: string;
  createdAt: string;
}

interface HallEnquiryRow {
  reference: string;
  event_date: string;
  guests: number;
  message: string;
  status: string;
  created_at: string;
  name: string;
  phone: string;
  halls: { name: string; slug: string } | null;
}

function capitalise(value: string): string {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}

/**
 * Every hall enquiry in the database, newest first. Returns null
 * when the database cannot be reached — callers fall back to hiding
 * the section. An empty array means the database is live with no
 * enquiries yet.
 */
export async function getHallEnquiries(): Promise<AdminEnquiry[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("hall_enquiries")
      .select(
        "reference,event_date,guests,message,status,created_at,name,phone,halls(name,slug)"
      )
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) return null;
    return (data as unknown as HallEnquiryRow[]).map((row) => ({
      reference: row.reference,
      hallName: row.halls?.name ?? "Event hall",
      hallSlug: row.halls?.slug ?? "",
      name: row.name,
      phone: row.phone,
      eventDate: row.event_date,
      guests: row.guests,
      message: row.message ?? "",
      status: capitalise(row.status ?? "new"),
      createdAt: row.created_at,
    }));
  } catch {
    return null;
  }
}
