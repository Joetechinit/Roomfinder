import { cache } from "react";
import { connection } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { halls as demoHalls } from "@/data/halls";
import { getRealHallBySlug, realHalls } from "@/data/real-halls";
import { getRoomsForHotel as demoRoomsForHotel } from "@/data/rooms";
import { getRealHotelBySlug, realHotels } from "@/data/real-hotels";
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
 * Two hotel sources, by design:
 *   - VERIFIED hotels (bookable) come from the database only —
 *     getProperties() / getPropertyBySlug(). There is NO demo
 *     exception: without a connected database — or with no verified
 *     properties yet — these return an empty list and the public
 *     pages show their honest "no verified stays yet" empty states.
 *   - The DIRECTORY (getDirectoryProperties() /
 *     getDirectoryPropertyBySlug()) lists every real Lagos hotel the
 *     team has added, verified or not, as "not yet bookable" so its
 *     owner can claim it. It reads the database when connected and
 *     always falls back to the data file (data/real-hotels.ts), so
 *     the directory renders even before the migrations are run.
 * Halls, rooms and bookings still fall back to the demo data files
 * when Supabase is not configured or a query fails, so the site
 * always renders — never a crash. Reads are cached per request with
 * React cache() so metadata + page share one query. Each function
 * awaits connection() first, so pages that read from here render at
 * request time (Cache Components has no `dynamic = "force-dynamic"` —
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
  /** Migration 003. Null on rows written before it runs. */
  hotel_id?: string | null;
  /** Migration 003. Null on rows written before it runs. */
  stars_confirmed?: boolean | null;
}

interface ClaimRow {
  id: string;
  property_id: string;
  kind: string;
  claimant_id: string;
  claimant_name: string;
  claimant_phone: string;
  claimant_email?: string | null;
  claimant_role?: string | null;
  cac_number?: string | null;
  hotel_contact?: string | null;
  proof_text: string;
  proof_url: string | null;
  proof_file_path?: string | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
  properties: {
    name: string;
    slug: string;
    area: string;
    city: string;
    hotel_id?: string | null;
  } | null;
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
    // A null means the column does not exist yet (migration 003 not
    // run) or the row predates it — show the stars rather than hide
    // them for an old row.
    starsConfirmed: row.stars_confirmed ?? true,
    rating: Number(row.rating),
    reviewsCount: row.reviews_count,
    pricePerNight: row.price_per_night,
    image: row.image,
    type: row.property_type as AccommodationType,
    facilities: row.facilities ?? [],
    description: row.description ?? "",
    verificationStatus: asVerificationStatus(row.verification_status),
    hotelId: row.hotel_id ?? undefined,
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
  "slug,name,property_type,city,area,address,stars,rating,reviews_count,price_per_night,image,facilities,description,verification_status,claimed_by,verified_at,verified_by,policies,hotel_id,stars_confirmed";

/** The same list without the migration 003 columns — used as a
 *  fallback when the database has migration 002 but not 003 yet. */
const PROPERTY_COLUMNS_002 =
  "slug,name,property_type,city,area,address,stars,rating,reviews_count,price_per_night,image,facilities,description,verification_status,claimed_by,verified_at,verified_by,policies";

/**
 * Run a properties select with the full column list, falling back to
 * the pre-003 list when the hotel_id / stars_confirmed columns do
 * not exist yet. Keeps the site working when Joel has run migration
 * 002 but not 003 — the hotel ID is simply absent until 003 runs.
 */
async function selectProperties<T>(
  run: (columns: string) => PromiseLike<{ data: unknown; error: unknown }>
): Promise<{ data: T | null; error: unknown }> {
  const full = (await run(PROPERTY_COLUMNS)) as {
    data: T | null;
    error: unknown;
  };
  if (!full.error) return full;
  return (await run(PROPERTY_COLUMNS_002)) as {
    data: T | null;
    error: unknown;
  };
}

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
    const { data, error } = await selectProperties<PropertyRow[]>((columns) =>
      supabase
        .from("properties")
        .select(columns)
        .eq("is_active", true)
        .eq("verification_status", "verified")
        .order("rating", { ascending: false })
    );
    if (error || !data || data.length === 0) return [];
    return data.map(mapProperty);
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
      const { data, error } = await selectProperties<PropertyRow>((columns) =>
        supabase
          .from("properties")
          .select(columns)
          .eq("slug", slug)
          .eq("is_active", true)
          .eq("verification_status", "verified")
          .maybeSingle()
      );
      if (error || !data) return undefined;
      return mapProperty(data);
    } catch {
      return undefined;
    }
  }
);

/**
 * Merge one database row over its data-file entry. The database wins
 * for status, price, stars and facilities (the owner edits those);
 * the data file wins for the editorial fields the database has no
 * columns for — guide copy, SEO, contact details and the photo
 * placeholder flag.
 */
function mergeDirectoryHotel(fileHotel: Hotel, dbHotel: Hotel): Hotel {
  return {
    ...dbHotel,
    guide: fileHotel.guide,
    metaTitle: fileHotel.metaTitle ?? dbHotel.metaTitle,
    metaDescription: fileHotel.metaDescription ?? dbHotel.metaDescription,
    phone: fileHotel.phone,
    email: fileHotel.email,
    website: fileHotel.website,
    checkIn: fileHotel.checkIn,
    checkOut: fileHotel.checkOut,
    priceNote: fileHotel.priceNote,
    imageMissing: fileHotel.imageMissing,
    eventHalls: fileHotel.eventHalls,
    image: dbHotel.image || fileHotel.image,
  };
}

/**
 * The directory — every real Lagos hotel the team has added, in any
 * status, as "not yet bookable" until claimed + verified. Database
 * rows (unclaimed) override the data file by slug; the data file
 * guarantees the directory renders even before migrations 002/003
 * are run. Sorted by name.
 */
export const getDirectoryProperties = cache(async (): Promise<Hotel[]> => {
  await connection();
  const bySlug = new Map<string, Hotel>();
  for (const hotel of realHotels) bySlug.set(hotel.slug, hotel);
  try {
    if (isSupabaseConfigured()) {
      const supabase = getServerSupabase();
      const { data, error } = await selectProperties<PropertyRow[]>((columns) =>
        supabase
          .from("properties")
          .select(columns)
          .eq("is_active", true)
          .eq("verification_status", "unclaimed")
          .order("name", { ascending: true })
      );
      if (!error && data) {
        for (const row of data) {
          const dbHotel = mapProperty(row);
          const fileHotel = bySlug.get(row.slug);
          bySlug.set(
            row.slug,
            fileHotel ? mergeDirectoryHotel(fileHotel, dbHotel) : dbHotel
          );
        }
      }
    }
  } catch {
    // The data file still renders.
  }
  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
});

/**
 * One directory hotel by slug, any status — the database row first
 * (merged over the data file), then the data file alone. Used by the
 * hotel detail page and its metadata, which must resolve unclaimed
 * hotels too.
 */
export const getDirectoryPropertyBySlug = cache(
  async (slug: string): Promise<Hotel | undefined> => {
    await connection();
    const fileHotel = getRealHotelBySlug(slug);
    try {
      if (isSupabaseConfigured()) {
        const supabase = getServerSupabase();
        const { data, error } = await selectProperties<PropertyRow>((columns) =>
          supabase
            .from("properties")
            .select(columns)
            .eq("slug", slug)
            .eq("is_active", true)
            .maybeSingle()
        );
        if (!error && data) {
          const dbHotel = mapProperty(data);
          return fileHotel ? mergeDirectoryHotel(fileHotel, dbHotel) : dbHotel;
        }
      }
    } catch {
      // Fall through to the data file.
    }
    return fileHotel;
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
    const { data, error } = await selectProperties<PropertyRow>((columns) =>
      supabase.from("properties").select(columns).eq("slug", slug).maybeSingle()
    );
    if (error || !data) return undefined;
    const row = data;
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
    const { data, error } = await selectProperties<PropertyRow[]>((columns) =>
      supabase
        .from("properties")
        .select(columns)
        .eq("claimed_by", userId)
        .order("created_at", { ascending: false })
    );
    if (error) return null;
    return (data ?? []).map(mapProperty);
  } catch {
    return null;
  }
}

/**
 * Unclaimed properties — the pool an owner searches to claim a hotel.
 * The data file's hotels are always in the pool, so an owner can
 * claim a batch-1 hotel even before migration 003 inserts it; the
 * claim route creates the database row from the data file when it
 * is missing. Null only when the database cannot be reached AND the
 * data file is empty (it never is).
 */
export async function getUnclaimedProperties(): Promise<Hotel[] | null> {
  await connection();
  const bySlug = new Map<string, Hotel>();
  for (const hotel of realHotels) bySlug.set(hotel.slug, hotel);
  try {
    if (!isSupabaseConfigured()) return [...bySlug.values()];
    const supabase = getServerSupabase();
    const { data, error } = await selectProperties<PropertyRow[]>((columns) =>
      supabase
        .from("properties")
        .select(columns)
        .eq("is_active", true)
        .eq("verification_status", "unclaimed")
        .order("name", { ascending: true })
    );
    if (error) return null;
    for (const row of data ?? []) {
      const dbHotel = mapProperty(row);
      const fileHotel = bySlug.get(row.slug);
      bySlug.set(
        row.slug,
        fileHotel ? mergeDirectoryHotel(fileHotel, dbHotel) : dbHotel
      );
    }
    return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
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
    const { data, error } = await selectProperties<PropertyRow[]>((columns) =>
      supabase
        .from("properties")
        .select(columns)
        .order("created_at", { ascending: false })
    );
    if (error) return null;
    return (data ?? []).map(mapProperty);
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
    claimantEmail: row.claimant_email ?? "",
    claimantRole: row.claimant_role ?? "",
    cacNumber: row.cac_number ?? "",
    hotelContact: row.hotel_contact ?? "",
    proofText: row.proof_text,
    proofUrl: row.proof_url ?? "",
    proofFilePath: row.proof_file_path ?? "",
    hotelId: row.properties?.hotel_id ?? "",
    status:
      row.status === "verifying" || row.status === "approved" || row.status === "rejected"
        ? row.status
        : "pending",
    adminNotes: row.admin_notes ?? "",
    createdAt: row.created_at,
  };
}

/**
 * The claimant's name comes from the embedded profiles row. The embed
 * MUST name the foreign key (profiles!claims_claimant_id_fkey) — a
 * bare profiles(full_name) is ambiguous because claims references
 * profiles twice (claimant_id and decided_by), and PostgREST rejects
 * it with PGRST201. That rejection made every claims read return
 * null, which /api/owner reported as "tables have not been set up".
 * The embedded object still arrives under the key `profiles`, so
 * mapClaim reads it unchanged.
 */
const CLAIM_COLUMNS =
  "id,property_id,kind,claimant_id,claimant_name,claimant_phone,claimant_email,claimant_role,cac_number,hotel_contact,proof_text,proof_url,proof_file_path,status,admin_notes,created_at,properties(name,slug,area,city,hotel_id),profiles!claims_claimant_id_fkey(full_name)";

/** The same list without the migration 003 columns — used as a
 *  fallback when the database has migration 002 but not 003 yet. */
const CLAIM_COLUMNS_002 =
  "id,property_id,kind,claimant_id,claimant_name,claimant_phone,proof_text,proof_url,status,admin_notes,created_at,properties(name,slug,area,city),profiles!claims_claimant_id_fkey(full_name)";

/** Run a claims select with the full column list, falling back to
 *  the pre-003 list when the new columns do not exist yet. */
async function selectClaims(
  run: (columns: string) => PromiseLike<{ data: unknown; error: unknown }>
): Promise<{ data: ClaimRow[] | null; error: unknown }> {
  const full = (await run(CLAIM_COLUMNS)) as {
    data: ClaimRow[] | null;
    error: unknown;
  };
  if (!full.error) return full;
  return (await run(CLAIM_COLUMNS_002)) as {
    data: ClaimRow[] | null;
    error: unknown;
  };
}

/** Every claim, newest first, for the admin queue. Null when the database cannot be reached. */
export async function getClaims(): Promise<Claim[] | null> {
  await connection();
  try {
    if (!isSupabaseConfigured()) return null;
    const supabase = getServerSupabase();
    const { data, error } = await selectClaims((columns) =>
      supabase
        .from("claims")
        .select(columns)
        .order("created_at", { ascending: false })
        .limit(200)
    );
    if (error) return null;
    return (data ?? []).map(mapClaim);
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
    const { data, error } = await selectClaims((columns) =>
      supabase
        .from("claims")
        .select(columns)
        .eq("claimant_id", userId)
        .order("created_at", { ascending: false })
    );
    if (error) return null;
    return (data ?? []).map(mapClaim);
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

/** The 8 invented demo halls — kept in data/halls.ts and seeded in
 *  the database for the frontend demo, but never guest-facing now
 *  that real directory halls exist. */
const DEMO_HALL_SLUGS = new Set(demoHalls.map((h) => h.slug));

function mergeHall(fileHall: Hall, dbHall: Hall): Hall {
  return {
    ...dbHall,
    verificationStatus: fileHall.verificationStatus,
    address: fileHall.address,
    phone: fileHall.phone,
    email: fileHall.email,
    website: fileHall.website,
    metaTitle: fileHall.metaTitle,
    metaDescription: fileHall.metaDescription,
    priceNote: fileHall.priceNote,
    guide: fileHall.guide,
    imageMissing: fileHall.imageMissing,
    image: dbHall.image || fileHall.image,
    pricePerDay: dbHall.pricePerDay || fileHall.pricePerDay,
  };
}

/**
 * Real event halls — the directory (data/real-halls.ts) merged with
 * database rows by slug, demo halls excluded. The data file
 * guarantees halls render before migrations are run, same model as
 * the hotel directory. Sorted by name.
 */
export const getHalls = cache(async (): Promise<Hall[]> => {
  await connection();
  const bySlug = new Map<string, Hall>();
  for (const hall of realHalls) bySlug.set(hall.slug, hall);
  try {
    if (isSupabaseConfigured()) {
      const supabase = getServerSupabase();
      const { data, error } = await supabase
        .from("halls")
        .select(
          "slug,name,city,area,capacity,rating,reviews_count,price_per_day,image,facilities,description"
        )
        .eq("is_active", true);
      if (!error && data) {
        for (const row of data as unknown as HallRow[]) {
          if (DEMO_HALL_SLUGS.has(row.slug)) continue;
          const dbHall = mapHall(row);
          const fileHall = bySlug.get(row.slug);
          bySlug.set(row.slug, fileHall ? mergeHall(fileHall, dbHall) : dbHall);
        }
      }
    }
  } catch {
    // The data file still renders.
  }
  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
});

export const getHallBySlug = cache(
  async (slug: string): Promise<Hall | undefined> => {
    await connection();
    if (DEMO_HALL_SLUGS.has(slug)) return undefined;
    const fileHall = getRealHallBySlug(slug);
    try {
      if (isSupabaseConfigured()) {
        const supabase = getServerSupabase();
        const { data, error } = await supabase
          .from("halls")
          .select(
            "slug,name,city,area,capacity,rating,reviews_count,price_per_day,image,facilities,description"
          )
          .eq("slug", slug)
          .eq("is_active", true)
          .maybeSingle();
        if (!error && data) {
          const dbHall = mapHall(data as unknown as HallRow);
          return fileHall ? mergeHall(fileHall, dbHall) : dbHall;
        }
      }
    } catch {
      // Fall through to the data file.
    }
    return fileHall;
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
