import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";
import {
  getPayoutDetails,
  getPropertyBySlugForOwner,
  getPropertyPhotoRows,
  getRoomsForProperty,
} from "@/lib/data";
import { createPropertyWithRooms, validateNewProperty } from "@/lib/propertyCreate";

/**
 * /api/properties — the owner/admin property endpoint.
 *
 * GET ?slug= — one property for its owner or an admin, with its
 *   photos, rooms and payout details. Guests may not use it: the
 *   public site reads verified properties through lib/data instead.
 * POST — admin only: add a real hotel as "unclaimed" (the team adds
 *   it after a visit, the owner claims it later). No claim row.
 * PATCH — the owner edits their own property (or an admin edits any):
 *   name, area, address, stars, price per night, description,
 *   facilities and house policies. Price changes apply to the headline
 *   price; room prices are edited through PATCH /api/rooms.
 */

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asInt(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? value : parseInt(String(value ?? ""), 10);
  return Number.isNaN(n) ? fallback : n;
}

export async function GET(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!slug) return apiError("Choose a property.", 400);

  try {
    const property = await getPropertyBySlugForOwner(
      slug,
      user.id,
      user.role === "admin"
    );
    if (!property) return apiError("Property not found.", 404);

    const supabase = getServerSupabase();
    const { data: propRow } = await supabase
      .from("properties")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    const propertyId = (propRow as { id: string } | null)?.id ?? "";
    const [photos, rooms, payout] = await Promise.all([
      propertyId ? getPropertyPhotoRows(propertyId) : Promise.resolve([]),
      getRoomsForProperty(property),
      propertyId ? getPayoutDetails(propertyId) : Promise.resolve(null),
    ]);
    return NextResponse.json({
      property: { ...property, propertyId },
      photos: photos ?? [],
      rooms,
      payout,
    });
  } catch {
    return apiError("Could not load the property.", 500);
  }
}

export async function POST(request: Request) {
  const user = await requireRole(request, ["admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The hotel details could not be read.", 400);
  }
  const { input, error: validationError } = validateNewProperty(
    (body.hotel ?? body) as Record<string, unknown>
  );
  if (!input || validationError) {
    return apiError(validationError ?? "Please check the hotel details.", 400);
  }

  try {
    const supabase = getServerSupabase();
    const created = await createPropertyWithRooms(supabase, input, {
      verificationStatus: "unclaimed",
      claimedBy: null,
    });
    return NextResponse.json(
      { ok: true, slug: created.slug },
      { status: 201 }
    );
  } catch (e) {
    return apiError(
      e instanceof Error ? e.message : "Could not save the property.",
      500
    );
  }
}

export async function PATCH(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The changes could not be read.", 400);
  }
  const slug = asString(body.slug);
  if (!slug) return apiError("Choose a property.", 400);

  const name = asString(body.name);
  const area = asString(body.area);
  const address = asString(body.address);
  const stars = asInt(body.stars, 0);
  const pricePerNight = asInt(body.pricePerNight, 0);
  const description = asString(body.description);
  const policies = asString(body.policies);
  const facilities = Array.isArray(body.facilities)
    ? (body.facilities as unknown[]).map((f) => asString(f)).filter(Boolean)
    : undefined;

  if (name === "") return apiError("Please enter the hotel name.", 400);
  if (area === "") return apiError("Please enter the area.", 400);
  if (stars < 1 || stars > 5) return apiError("Stars must be between 1 and 5.", 400);
  if (pricePerNight <= 0) {
    return apiError("Please enter a price per night above ₦0.", 400);
  }

  try {
    const supabase = getServerSupabase();
    const { data: property, error: propertyError } = await supabase
      .from("properties")
      .select("id,slug,claimed_by")
      .eq("slug", slug)
      .maybeSingle();
    if (propertyError || !property) {
      return apiError("Property not found.", 404);
    }
    const row = property as { id: string; slug: string; claimed_by: string | null };
    if (user.role !== "admin" && row.claimed_by !== user.id) {
      return apiError("That property is not yours to edit.", 403);
    }
    const { error: updateError } = await supabase
      .from("properties")
      .update({
        name,
        area,
        address: address || null,
        stars,
        price_per_night: pricePerNight,
        description,
        policies,
        ...(facilities !== undefined ? { facilities } : {}),
      })
      .eq("id", row.id);
    if (updateError) return apiError("Could not save the changes.", 500);
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not save the changes.", 500);
  }
}
