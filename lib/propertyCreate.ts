import type { SupabaseClient } from "@supabase/supabase-js";
import { slugify } from "@/lib/utils";
import { generateHotelId } from "@/lib/hotelId";

/**
 * Creating a property row (claim a new listing, or the admin adding a
 * real hotel as unclaimed). Shared by POST /api/claims and POST
 * /api/properties so both paths make the same rows.
 *
 * A new property starts with three rooms derived from its nightly
 * price — the same derivation the demo data uses (Standard 0.85× /
 * Deluxe base / Executive Suite 1.6×; apartments by unit size).
 * The owner edits the rooms and prices afterwards from their
 * dashboard; the three starter rooms just keep the hotel page working
 * from day one.
 */

export interface NewPropertyInput {
  name: string;
  propertyType: string;
  area: string;
  address: string;
  stars: number;
  pricePerNight: number;
  description: string;
  facilities: string[];
  image: string;
}

const PROPERTY_TYPES = ["Luxury", "Budget", "Resort", "Apartment", "Boutique"];

export function validateNewProperty(body: Record<string, unknown>): {
  input: NewPropertyInput | null;
  error: string | null;
} {
  const asString = (value: unknown): string =>
    typeof value === "string" ? value.trim() : "";
  const asInt = (value: unknown, fallback: number): number => {
    const n = typeof value === "number" ? value : parseInt(String(value ?? ""), 10);
    return Number.isNaN(n) ? fallback : n;
  };

  const name = asString(body.name);
  const propertyType = asString(body.propertyType);
  const area = asString(body.area);
  const address = asString(body.address);
  const stars = asInt(body.stars, 0);
  const pricePerNight = asInt(body.pricePerNight, 0);
  const description = asString(body.description);
  const image = asString(body.image);
  const rawFacilities = Array.isArray(body.facilities)
    ? (body.facilities as unknown[]).map((f) => asString(f)).filter(Boolean)
    : [];

  if (!name) return { input: null, error: "Please enter the hotel name." };
  if (!PROPERTY_TYPES.includes(propertyType)) {
    return { input: null, error: "Please choose a property type." };
  }
  if (!area) return { input: null, error: "Please enter the area (e.g. Lekki)." };
  if (stars < 1 || stars > 5) return { input: null, error: "Stars must be between 1 and 5." };
  if (pricePerNight <= 0) {
    return { input: null, error: "Please enter a price per night above ₦0." };
  }
  return {
    input: {
      name,
      propertyType,
      area,
      address,
      stars,
      pricePerNight,
      description,
      facilities: rawFacilities,
      image,
    },
    error: null,
  };
}

function roundToThousand(n: number): number {
  return Math.round(n / 1000) * 1000;
}

/** A unique slug for the property name, with a -2, -3 suffix when taken. */
export async function uniqueSlug(
  supabase: SupabaseClient,
  name: string
): Promise<string> {
  const base = slugify(name) || "hotel";
  let slug = base;
  for (let suffix = 2; suffix < 100; suffix += 1) {
    const { data } = await supabase
      .from("properties")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (!data) return slug;
    slug = `${base}-${suffix}`;
  }
  return `${base}-${Date.now()}`;
}

interface RoomSeed {
  slug: string;
  name: string;
  description: string;
  capacity: number;
  bedType: string;
  sizeSqm: number;
  pricePerNight: number;
  image: string;
  facilities: string[];
}

function roomSeeds(
  slug: string,
  propertyType: string,
  base: number,
  image: string
): RoomSeed[] {
  if (propertyType === "Apartment") {
    return [
      {
        slug: `${slug}-one-bedroom`,
        name: "One Bedroom Apartment",
        description:
          "A comfortable one-bedroom unit with a living room, a fitted kitchen and everything you need for a relaxed stay.",
        capacity: 2,
        bedType: "Queen bed",
        sizeSqm: 45,
        pricePerNight: roundToThousand(base * 0.85),
        image,
        facilities: ["Free Wi-Fi", "Air conditioning", "Full kitchen", "Flat-screen TV", "Tea & coffee"],
      },
      {
        slug: `${slug}-two-bedroom`,
        name: "Two Bedroom Apartment",
        description:
          "More space for families or small groups — two bedrooms, a large living room and a full kitchen.",
        capacity: 4,
        bedType: "2 bedrooms · King + Queen",
        sizeSqm: 70,
        pricePerNight: base,
        image,
        facilities: ["Free Wi-Fi", "Air conditioning", "Full kitchen", "Living room", "Work desk", "Balcony"],
      },
      {
        slug: `${slug}-three-bedroom`,
        name: "Three Bedroom Duplex",
        description:
          "The largest unit — three bedrooms over two floors, a dining area and a terrace, ideal for families or longer stays.",
        capacity: 6,
        bedType: "3 bedrooms · King + 2 Queens",
        sizeSqm: 110,
        pricePerNight: roundToThousand(base * 1.6),
        image,
        facilities: ["Free Wi-Fi", "Air conditioning", "Full kitchen", "Dining area", "Terrace", "Washer/dryer"],
      },
    ];
  }
  return [
    {
      slug: `${slug}-standard`,
      name: "Standard Room",
      description:
        "A comfortable room with everything you need for a good night's rest — a quality bed, work space and a modern bathroom.",
      capacity: 2,
      bedType: "Queen bed",
      sizeSqm: 28,
      pricePerNight: roundToThousand(base * 0.85),
      image,
      facilities: ["Free Wi-Fi", "Air conditioning", "Flat-screen TV", "En-suite bathroom", "Tea & coffee"],
    },
    {
      slug: `${slug}-deluxe`,
      name: "Deluxe Room",
      description:
        "More space and a better view, with a larger bed, a sitting area and thoughtful extras for a relaxed stay.",
      capacity: 2,
      bedType: "King bed",
      sizeSqm: 38,
      pricePerNight: base,
      image,
      facilities: ["Free Wi-Fi", "Air conditioning", "Flat-screen TV", "Mini bar", "Work desk", "City view"],
    },
    {
      slug: `${slug}-executive-suite`,
      name: "Executive Suite",
      description:
        "Our finest room — a separate living area, premium touches and the best view in the house.",
      capacity: 3,
      bedType: "King bed",
      sizeSqm: 60,
      pricePerNight: roundToThousand(base * 1.6),
      image,
      facilities: ["Free Wi-Fi", "Air conditioning", "Flat-screen TV", "Mini bar", "Work desk", "City view", "Living room"],
    },
  ];
}

/**
 * Insert the property plus its three starter rooms. Returns the new
 * property's id, slug and hotel ID. Throws an Error with a plain
 * message on failure — callers turn it into a 400/500 response.
 *
 * The hotel ID (HTL-XXXXXX) is generated here and uniqueness-checked,
 * so every property has one from birth. When the hotel_id column does
 * not exist yet (migration 003 not run) the insert retries without it
 * and hotelId comes back null — migration 003 backfills it later.
 */
export async function createPropertyWithRooms(
  supabase: SupabaseClient,
  input: NewPropertyInput,
  opts: {
    verificationStatus: "unclaimed" | "claim_requested" | "verified";
    claimedBy: string | null;
    /** Admin only: who marked it verified (sets verified_by/at). */
    verifiedBy?: string | null;
    /** Keep an existing slug (directory claim) instead of deriving one. */
    slug?: string;
  }
): Promise<{ id: string; slug: string; hotelId: string | null }> {
  const slug = opts.slug ?? (await uniqueSlug(supabase, input.name));
  const cover =
    input.image ||
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80";
  // A unique hotel ID, checked against the table. If the column is
  // not there yet the check finds nothing and the insert below
  // retries without the ID.
  let hotelId: string | null = null;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const candidate = generateHotelId();
    const { data } = await supabase
      .from("properties")
      .select("id")
      .eq("hotel_id", candidate)
      .maybeSingle();
    if (!data) {
      hotelId = candidate;
      break;
    }
  }
  const base = {
    slug,
    name: input.name,
    property_type: input.propertyType,
    city: "Lagos",
    area: input.area,
    address: input.address || null,
    stars: input.stars,
    rating: 0,
    reviews_count: 0,
    price_per_night: input.pricePerNight,
    image: cover,
    facilities: input.facilities,
    description: input.description,
    featured: false,
    is_active: true,
    verification_status: opts.verificationStatus,
    claimed_by: opts.claimedBy,
    ...(opts.verificationStatus === "verified"
      ? { verified_by: opts.verifiedBy ?? null, verified_at: new Date().toISOString() }
      : {}),
  };
  let property: { id: string; slug: string } | null = null;
  const withId = await supabase
    .from("properties")
    .insert({ ...base, ...(hotelId ? { hotel_id: hotelId } : {}) })
    .select("id,slug")
    .single();
  if (!withId.error && withId.data) {
    property = withId.data as { id: string; slug: string };
  } else if (
    withId.error &&
    ((withId.error as { code?: string }).code === "42703" ||
      String((withId.error as { message?: string }).message ?? "").includes("hotel_id"))
  ) {
    // The hotel_id column is not there yet — save without it.
    hotelId = null;
    const fallback = await supabase
      .from("properties")
      .insert(base)
      .select("id,slug")
      .single();
    if (!fallback.error && fallback.data) {
      property = fallback.data as { id: string; slug: string };
    }
  }
  if (!property) {
    throw new Error("Could not save the property. Please try again.");
  }
  const propertyId = (property as { id: string }).id;
  const propertySlug = (property as { slug: string }).slug;
  const seeds = roomSeeds(propertySlug, input.propertyType, input.pricePerNight, cover);
  const { error: roomsError } = await supabase.from("rooms").insert(
    seeds.map((room) => ({ ...room, property_id: propertyId }))
  );
  if (roomsError) {
    // The property exists; rooms can be added later from the dashboard.
    // Do not fail the whole claim over starter rooms.
  }
  return { id: propertyId, slug: propertySlug, hotelId };
}
