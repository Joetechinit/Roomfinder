import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";
import {
  getAdminProperties,
  getPayoutDetails,
  getPropertyBySlugForOwner,
  getPropertyPhotoRows,
  getRoomsForProperty,
} from "@/lib/data";
import { createPropertyWithRooms, validateNewProperty } from "@/lib/propertyCreate";
import { ensureHotelId } from "@/lib/hotelId";

/**
 * /api/properties — the owner/admin property endpoint.
 *
 * GET ?slug= — one property for its owner or an admin, with its
 *   photos, rooms and payout details. Guests may not use it: the
 *   public site reads verified properties through lib/data instead.
 * GET ?list=all — admin only: every property in any status, for the
 *   admin properties section (mark verified from there).
 * POST — admin only: add a real hotel as "unclaimed" (the team adds
 *   it after a visit, the owner claims it later). Pass verified: true
 *   to mark it verified immediately — for hotels the team already
 *   visited. No claim row.
 * PATCH — the owner edits their own property (or an admin edits any):
 *   name, area, address, stars, price per night, description,
 *   facilities and house policies. Price changes apply to the headline
 *   price; room prices are edited through PATCH /api/rooms.
 * PATCH { action: "verify" } — admin only: mark any property
 *   verified from the team's own findings, no claim needed.
 * PATCH on an unclaimed property by a signed-in hotel owner — saving
 *   submits the claim: the edits are saved, claimed_by is set, the
 *   status becomes "claim_requested" and a claims row is created.
 *   Requires the ownership fields (name, phone, email, role at the
 *   hotel, CAC number, hotel contact, proof) — the same validation
 *   as POST /api/claims.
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

  const params = new URL(request.url).searchParams;
  if (params.get("list") === "all") {
    // Admin only: every property in any status. The queue page uses
    // this for the properties section (mark verified from there).
    if (user.role !== "admin") {
      return apiError("Only an admin can list all properties.", 403);
    }
    const properties = await getAdminProperties();
    if (!properties) return apiError("Could not load properties.", 500);
    return NextResponse.json({ properties });
  }

  const slug = params.get("slug") ?? "";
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
    // "Mark verified immediately" — the team already visited this
    // hotel, so it is visible to guests as soon as it is added.
    const verifyNow = body.verified === true;
    const created = await createPropertyWithRooms(supabase, input, {
      verificationStatus: verifyNow ? "verified" : "unclaimed",
      claimedBy: null,
      ...(verifyNow ? { verifiedBy: user.id } : {}),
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

  try {
    const supabase = getServerSupabase();
    const { data: property, error: propertyError } = await supabase
      .from("properties")
      .select("id,slug,claimed_by,verification_status")
      .eq("slug", slug)
      .maybeSingle();
    if (propertyError || !property) {
      return apiError("Property not found.", 404);
    }
    const row = property as {
      id: string;
      slug: string;
      claimed_by: string | null;
      verification_status: string;
    };

    // Admin marks a property verified from the team's own findings —
    // no claim needed. Any status can be verified this way.
    if (body.action === "verify") {
      if (user.role !== "admin") {
        return apiError("Only an admin can mark a hotel verified.", 403);
      }
      const { error: verifyError } = await supabase
        .from("properties")
        .update({
          verification_status: "verified",
          verified_by: user.id,
          verified_at: new Date().toISOString(),
        })
        .eq("id", row.id);
      if (verifyError) return apiError("Could not mark the hotel verified.", 500);
      return NextResponse.json({ ok: true, verified: true });
    }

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

    // Claim by editing: an unclaimed property saved by a signed-in
    // hotel owner submits the claim — the edits are saved, the owner
    // becomes the claimant, and a claims row is created for the
    // admin queue. The ownership fields are required for this path.
    const isClaimByEdit =
      row.verification_status === "unclaimed" && user.role === "hotel_owner";
    let claimFields: {
      name: string;
      phone: string;
      email: string;
      role: string;
      cacNumber: string;
      hotelContact: string;
      proof: string;
      proofUrl: string;
      proofFilePath: string;
    } | null = null;
    if (isClaimByEdit) {
      const claimantName = asString(body.claimantName);
      const claimantPhone = asString(body.claimantPhone);
      const claimantEmail = asString(body.claimantEmail);
      const claimantRole = asString(body.claimantRole);
      const cacNumber = asString(body.cacNumber);
      const hotelContact = asString(body.hotelContact);
      const proofText = asString(body.proofText);
      const proofUrl = asString(body.proofUrl);
      const proofFilePath = asString(body.proofFilePath);
      if (!claimantName) return apiError("Please enter your full name.", 400);
      const phoneDigits = claimantPhone.replace(/\D/g, "");
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        return apiError("Please enter a valid phone number (10–15 digits).", 400);
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claimantEmail)) {
        return apiError("Please enter a valid email address.", 400);
      }
      if (!claimantRole) {
        return apiError("Please say your role at the hotel — e.g. Owner or General Manager.", 400);
      }
      if (!cacNumber) {
        return apiError("Please enter the hotel's CAC / business registration number.", 400);
      }
      if (!hotelContact) {
        return apiError("Please enter the hotel's official contact for verification.", 400);
      }
      if (!proofText) {
        return apiError("Please say how you are connected to this hotel.", 400);
      }
      if (proofUrl && !/^https?:\/\//i.test(proofUrl)) {
        return apiError("The proof link must start with http:// or https://.", 400);
      }
      if (!proofUrl && !proofFilePath) {
        return apiError("Upload the proof document, or paste a link to it.", 400);
      }
      claimFields = {
        name: claimantName,
        phone: claimantPhone,
        email: claimantEmail,
        role: claimantRole,
        cacNumber,
        hotelContact,
        proof: proofText,
        proofUrl,
        proofFilePath,
      };
    } else if (user.role !== "admin" && row.claimed_by !== user.id) {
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
        ...(isClaimByEdit
          ? { claimed_by: user.id, verification_status: "claim_requested" }
          : {}),
      })
      .eq("id", row.id);
    if (updateError) return apiError("Could not save the changes.", 500);

    if (isClaimByEdit && claimFields) {
      // The client is cast to the minimal interface ensureHotelId
      // needs — checking the full generic client type against it
      // makes the compiler recurse too deep (TS2589).
      const hotelId = await ensureHotelId(
        supabase as unknown as Parameters<typeof ensureHotelId>[0],
        row.id
      );
      const { error: claimError } = await supabase.from("claims").insert({
        property_id: row.id,
        kind: "existing",
        claimant_id: user.id,
        claimant_name: claimFields.name,
        claimant_phone: claimFields.phone,
        claimant_email: claimFields.email,
        claimant_role: claimFields.role,
        cac_number: claimFields.cacNumber,
        hotel_contact: claimFields.hotelContact,
        proof_text: claimFields.proof,
        proof_url: claimFields.proofUrl,
        proof_file_path: claimFields.proofFilePath,
        status: "pending",
      });
      if (claimError) {
        // The new claim columns arrive with migration 003 — when
        // they are not there yet, save the claim without them.
        const retried = await supabase.from("claims").insert({
          property_id: row.id,
          kind: "existing",
          claimant_id: user.id,
          claimant_name: claimFields.name,
          claimant_phone: claimFields.phone,
          proof_text: claimFields.proof,
          proof_url: claimFields.proofUrl,
          status: "pending",
        });
        if (retried.error) {
          return apiError(
            "The changes were saved but the claim was not. Please try again.",
            500
          );
        }
      }
      return NextResponse.json({ ok: true, claimed: true, hotelId });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not save the changes.", 500);
  }
}
