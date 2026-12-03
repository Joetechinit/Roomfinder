import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";
import { getClaims, getClaimsForOwner } from "@/lib/data";
import { createPropertyWithRooms, validateNewProperty } from "@/lib/propertyCreate";

/**
 * POST /api/claims — submit a claim (hotel owner only).
 *
 * Two kinds:
 *   { kind: "existing", propertySlug, claimantName, claimantPhone,
 *     proofText, proofUrl? }
 *     Claim a hotel already listed as unclaimed. The property moves
 *     to "claim_requested" and the claim waits in the admin queue.
 *   { kind: "new", claimantName, claimantPhone, proofText, proofUrl?,
 *     hotel: { name, propertyType, area, address, stars,
 *     pricePerNight, description, facilities, image? } }
 *     List a hotel from scratch. The property is created as
 *     "claim_requested" with starter rooms, plus a claim row.
 *
 * Proof is one document linking the claimant to the hotel — written
 * as text (e.g. "CAC certificate, RC 1234567" or "utility bill in my
 * name") plus an optional link to the document. The RoomFinder team
 * checks it in person before approving.
 */

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  try {
    const claims =
      user.role === "admin"
        ? await getClaims()
        : await getClaimsForOwner(user.id);
    if (claims === null) return apiError("Could not load the claims.", 500);
    return NextResponse.json({ claims });
  } catch {
    return apiError("Could not load the claims.", 500);
  }
}

export async function POST(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The claim could not be read. Please try again.", 400);
  }

  const kind = asString(body.kind);
  const claimantName = asString(body.claimantName);
  const claimantPhone = asString(body.claimantPhone);
  const proofText = asString(body.proofText);
  const proofUrl = asString(body.proofUrl);

  if (!claimantName) return apiError("Please enter your full name.", 400);
  const phoneDigits = claimantPhone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return apiError("Please enter a valid phone number (10–15 digits).", 400);
  }
  if (!proofText) {
    return apiError(
      "Please tell us your proof — for example your CAC certificate number or a utility bill in your name.",
      400
    );
  }
  if (proofUrl && !/^https?:\/\//i.test(proofUrl)) {
    return apiError("The proof link must start with http:// or https://.", 400);
  }

  try {
    const supabase = getServerSupabase();

    if (kind === "existing") {
      const propertySlug = asString(body.propertySlug);
      if (!propertySlug) return apiError("Choose the hotel you want to claim.", 400);
      const { data: property, error: propertyError } = await supabase
        .from("properties")
        .select("id,slug,verification_status,claimed_by")
        .eq("slug", propertySlug)
        .maybeSingle();
      if (propertyError || !property) {
        return apiError("We could not find that hotel.", 400);
      }
      const row = property as {
        id: string;
        slug: string;
        verification_status: string;
        claimed_by: string | null;
      };
      if (row.verification_status !== "unclaimed") {
        return apiError("That hotel is no longer open for claiming.", 400);
      }
      const { data: claim, error: claimError } = await supabase
        .from("claims")
        .insert({
          property_id: row.id,
          kind: "existing",
          claimant_id: user.id,
          claimant_name: claimantName,
          claimant_phone: claimantPhone,
          proof_text: proofText,
          proof_url: proofUrl,
          status: "pending",
        })
        .select("id")
        .single();
      if (claimError || !claim) {
        return apiError("Could not save the claim. Please try again.", 500);
      }
      const { error: updateError } = await supabase
        .from("properties")
        .update({ verification_status: "claim_requested", claimed_by: user.id })
        .eq("id", row.id);
      if (updateError) {
        return apiError("Could not save the claim. Please try again.", 500);
      }
      return NextResponse.json(
        { ok: true, claimId: (claim as { id: string }).id, propertySlug: row.slug },
        { status: 201 }
      );
    }

    if (kind === "new") {
      const hotel = (body.hotel ?? {}) as Record<string, unknown>;
      const { input, error: validationError } = validateNewProperty(hotel);
      if (!input || validationError) {
        return apiError(validationError ?? "Please check the hotel details.", 400);
      }
      let created: { id: string; slug: string };
      try {
        created = await createPropertyWithRooms(supabase, input, {
          verificationStatus: "claim_requested",
          claimedBy: user.id,
        });
      } catch (e) {
        return apiError(
          e instanceof Error ? e.message : "Could not save the property.",
          500
        );
      }
      const { data: claim, error: claimError } = await supabase
        .from("claims")
        .insert({
          property_id: created.id,
          kind: "new",
          claimant_id: user.id,
          claimant_name: claimantName,
          claimant_phone: claimantPhone,
          proof_text: proofText,
          proof_url: proofUrl,
          status: "pending",
        })
        .select("id")
        .single();
      if (claimError || !claim) {
        return apiError("The hotel was saved but the claim was not. Please contact us.", 500);
      }
      return NextResponse.json(
        { ok: true, claimId: (claim as { id: string }).id, propertySlug: created.slug },
        { status: 201 }
      );
    }

    return apiError("Choose whether to claim a hotel or list a new one.", 400);
  } catch {
    return apiError("Could not save the claim. Please try again.", 500);
  }
}
