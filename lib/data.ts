import { cache } from "react";
import { connection } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { halls as demoHalls, getHallBySlug as demoHallBySlug } from "@/data/halls";
import { getRoomsForHotel as demoRoomsForHotel } from "@/data/rooms";
import { mapDbBookingToDemo, type DbBookingRow } from "@/lib/bookings";
import type {
  AccommodationType,
  Claim,
  DemoBooking,
  Hall,
  Hotel,
  PayoutDetails,
  PropertyPhoto,
  Room,
  VerificationStatus,
} from "@/types";

/**
 * Server-side data layer — the single place the site reads listings,
 * rooms, bookings and enquiries from Supabase.
 *
 * SERVER ONLY: this module imports getServerSupabase() (Secret key,
 * bypasses RLS). Never import it from a client component — client
 * pages read through server components, API routes, or the browser
 * client in lib/supabase.ts.
 *
 * Every function falls back to the demo data files for halls, rooms
 * and bookings when Supabase is not configured (env vars missing) or
 * a query fails, so the site always renders — never a crash. But
 * PROPERTIES never fall back to demo data: a guest sees a property
 * only when it is verified, and the 16 demo listings were never
 * verified (no visit, no owner), so in demo mode the public site
 * shows no hotels at all — with honest empty states — until a real
 * hotel is verified. Reads are cached per request with React cache()
 * so metadata + page share one query. Each function awaits
 * connection() first, so pages that read from here render at request
 * time (Cache Components has no `dynamic = "force-dynamic"` —
 * connection() is its replacement).
 */

/* ---------- Row shapes (PostgREST returns plain JSON) ---------- */

interface PropertyRow {
  id?: string;
  slug: string;
  name: string;
  property_type: string;
  city: string;
  area: string;
  address?: string | null;
  stars: number;
  rating: number;
  reviews_count: number;
  price_per_night: number;
  image: string;
  facilities: string[];
  description: string;
  verification_status?: string | null;
  claimed_by?: string | null;
  verified_at?: string | null;
  verified_by?: string | null;
  policies?: string | null;
}

interface ClaimRow {
  id: string;
  property_id: string;
  kind: string;
  claimant_id: string;
  claimant_name: string;
  claimant_phone: string;
  proof_text: string;
  proof_url: string | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
  properties: { name: string; slug: string; area: string; city: string } | null;
  profiles: { full_name: string | null } | null;
}

interface PropertyPhotoRow {
  id: string;
  property_id: string;
  url: string;
  sort_order: number;
  is_primary: boolean;
}

interface PayoutDetailsRow {
  property_id: string;
  bank_name: string;
  account_number: string;
  account_name: string;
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

const VERIFICATION_STATUSES: VerificationStatus[] = [
  "unclaimed",
  "claim_requested",
  "verifying",
  "verified",
  "rejected",
];

function asVerificationStatus(value: string | null | undefined): VerificationStatus {
  if (value && (VERIFICATION_STATUSES as string[]).includes(value)) {
    return value as VerificationStatus;
  }
  // Rows written before migration 002 carry no status, and the demo
  // data files carry none either. Neither is verified — a property
  // is verified only after the RoomFinder team has visited it in
  // person and confirmed it with the owner — so unknown means
  // unclaimed, never verified.
  return "unclaimed";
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
    verificationStatus: asVerificationStatus(row.verification_status),
    photos: [row.image],
    policies: row.policies ?? "",
    address: row.address ?? "",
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

const PROPERTY_COLUMNS =
  "slug,name,property_type,city,area,address,stars,rating,reviews_count,price_per_night,image,facilities,description,verification_status,claimed_by,verified_at,verified_by,policies";

/* ---------- Properties ---------- */

/**
 * Verified properties only — what guests may see and book. Unclaimed,
 * verifying and rejected stays never reach the public site, search or
 * sitemap. There is NO demo exception: the demo listings were never
 * verified, so without a connected database — or with no verified
 * properties yet — this returns an empty list and the public pages
 * show their honest "no verified stays yet" empty states.
 */
export const getProperties = cache(async (): Promise<Hotel[]> => {
  await connection();
  try {
    if (!isSupabaseConfigured()) return [];
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("properties")
      .select(PROPERTY_COLUMNS)
      .eq("is_active", true)
      .eq("verification_status", "verified")
      .order("rating", { ascending: false });
    if (error || !data || data.length === 0) return [];
    return (data as unknown as PropertyRow[]).map(mapProperty);
  } catch {
    return [];
  }
});

export const getPropertyBySlug = cache(
  async (slug: string): Promise<Hotel | undefined> => {
    await connection();
    try {
      if (!isSupabaseConfigured()) return undefined;
      const supabase = getServerSupabase();
      const { data, error } = await supabase
        .from("properties")
        .select(PROPERTY_COLUMNS)
        .eq("slug", slug)
        .eq("is_active", true)
        .eq("verification_status", "verified")
        .maybeSingle();
      if (error || !data) return undefined;
      return mapProperty(data as unknown as PropertyRow);
    } catch {
      return undefined;
    }
  }
);

/**
 * One property for its owner (or an admin): any status, as long as it
 * is theirs, unclaimed, or the caller is an admin. Returns undefined
 * when the property does not exist or the caller may not see it.
 */
export async function getPropertyBySlugForOwner(
  slug: string,
  userId: string,
  isAdmin: boolean
): Promise<Hotel | undefined> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return undefined;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("properties")
      .select(PROPERTY_COLUMNS)
      .eq("slug", slug)
      .maybeSingle();
    if (error || !data) return undefined;
    const row = data as unknown as PropertyRow;
    const status = asVerificationStatus(row.verification_status);
    if (isAdmin) return mapProperty(row);
    if (row.claimed_by === userId) return mapProperty(row);
    if (status === "unclaimed") return mapProperty(row);
    return undefined;
  } catch {
    return undefined;
  }
}

/** Every property one owner has claimed, in any status. Null when the database cannot be reached. */
export async function getOwnerProperties(userId: string): Promise<Hotel[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("properties")
      .select(PROPERTY_COLUMNS)
      .eq("claimed_by", userId)
      .order("created_at", { ascending: false });
    if (error) return null;
    return (data as unknown as PropertyRow[]).map(mapProperty);
  } catch {
    return null;
  }
}

/** Unclaimed properties — the pool an owner searches to claim a hotel. Null when the database cannot be reached. */
export async function getUnclaimedProperties(): Promise<Hotel[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("properties")
      .select(PROPERTY_COLUMNS)
      .eq("is_active", true)
      .eq("verification_status", "unclaimed")
      .order("name", { ascending: true });
    if (error) return null;
    return (data as unknown as PropertyRow[]).map(mapProperty);
  } catch {
    return null;
  }
}

/** Every property in any status, for the admin. Null when the database cannot be reached. */
export async function getAdminProperties(): Promise<Hotel[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("properties")
      .select(PROPERTY_COLUMNS)
      .order("created_at", { ascending: false });
    if (error) return null;
    return (data as unknown as PropertyRow[]).map(mapProperty);
  } catch {
    return null;
  }
}

/* ---------- Property photos ---------- */

/**
 * A property's photos in display order, cover first. Returns null
 * when the database cannot be reached or the photos table is not
 * there yet (migration 002 not run) — callers fall back to the cover
 * plus room photos, so the gallery never breaks.
 */
export async function getPropertyPhotos(propertySlug: string): Promise<string[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data: prop, error: propError } = await supabase
      .from("properties")
      .select("id")
      .eq("slug", propertySlug)
      .maybeSingle();
    if (propError || !prop) return null;
    const { data, error } = await supabase
      .from("property_photos")
      .select("url")
      .eq("property_id", (prop as { id: string }).id)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return null;
    return (data as { url: string }[]).map((row) => row.url);
  } catch {
    return null;
  }
}

/** Photo rows for the owner photo manager. Null when the database cannot be reached. */
export async function getPropertyPhotoRows(propertyId: string): Promise<PropertyPhoto[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("property_photos")
      .select("id,property_id,url,sort_order,is_primary")
      .eq("property_id", propertyId)
      .order("sort_order", { ascending: true });
    if (error) return null;
    return (data as unknown as PropertyPhotoRow[]).map((row) => ({
      id: row.id,
      propertyId: row.property_id,
      url: row.url,
      sortOrder: row.sort_order,
      isPrimary: row.is_primary,
    }));
  } catch {
    return null;
  }
}

/* ---------- Claims ---------- */

export function mapClaim(row: ClaimRow): Claim {
  return {
    id: row.id,
    propertyId: row.property_id,
    propertySlug: row.properties?.slug ?? "",
    propertyName: row.properties?.name ?? "Unknown property",
    kind: row.kind === "new" ? "new" : "existing",
    claimantId: row.claimant_id,
    claimantName: row.claimant_name || row.profiles?.full_name || "Unknown",
    claimantPhone: row.claimant_phone,
    proofText: row.proof_text,
    proofUrl: row.proof_url ?? "",
    status:
      row.status === "verifying" || row.status === "approved" || row.status === "rejected"
        ? row.status
        : "pending",
    adminNotes: row.admin_notes ?? "",
    createdAt: row.created_at,
  };
}

/** Every claim, newest first, for the admin queue. Null when the database cannot be reached. */
export async function getClaims(): Promise<Claim[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("claims")
      .select(
        "id,property_id,kind,claimant_id,claimant_name,claimant_phone,proof_text,proof_url,status,admin_notes,created_at,properties(name,slug,area,city),profiles(full_name)"
      )
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) return null;
    return (data as unknown as ClaimRow[]).map(mapClaim);
  } catch {
    return null;
  }
}

/** One owner's claims, newest first. Null when the database cannot be reached. */
export async function getClaimsForOwner(userId: string): Promise<Claim[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("claims")
      .select(
        "id,property_id,kind,claimant_id,claimant_name,claimant_phone,proof_text,proof_url,status,admin_notes,created_at,properties(name,slug,area,city),profiles(full_name)"
      )
      .eq("claimant_id", userId)
      .order("created_at", { ascending: false });
    if (error) return null;
    return (data as unknown as ClaimRow[]).map(mapClaim);
  } catch {
    return null;
  }
}

/* ---------- Payout details ---------- */

/** A property's payout bank details (admin + owning owner only — the
 *  callers enforce who may ask). Null when there are none or the
 *  database cannot be reached. */
export async function getPayoutDetails(propertyId: string): Promise<PayoutDetails | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("payout_details")
      .select("property_id,bank_name,account_number,account_name")
      .eq("property_id", propertyId)
      .maybeSingle();
    if (error || !data) return null;
    const row = data as unknown as PayoutDetailsRow;
    return {
      propertyId: row.property_id,
      bankName: row.bank_name,
      accountNumber: row.account_number,
      accountName: row.account_name,
    };
  } catch {
    return null;
  }
}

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
