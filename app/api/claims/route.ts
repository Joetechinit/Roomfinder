import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";
import { getClaims, getClaimsForOwner } from "@/lib/data";
import { getRealHotelBySlug } from "@/data/real-hotels";
import { ensureHotelId } from "@/lib/hotelId";
import { createPropertyWithRooms, validateNewProperty } from "@/lib/propertyCreate";

/**
 * POST /api/claims — submit a claim (hotel owner only).
 *
 * Two kinds:
 *   { kind: "existing", propertySlug, claimantName, claimantPhone,
 *     claimantEmail, claimantRole, cacNumber, hotelContact,
 *     proofText, proofUrl?, proofFilePath? }
 *     Claim a hotel already listed as unclaimed. The property moves
 *     to "claim_requested" and the claim waits in the admin queue.
 *     When the hotel is in the directory data file but not yet in the
 *     database (migration 003 not run), the property row is created
 *     from the data file first, so claiming works either way.
 *   { kind: "new", claimantName, claimantPhone, claimantEmail,
 *     claimantRole, cacNumber, hotelContact, proofText, proofUrl?,
 *     proofFilePath?, hotel: { name, propertyType, area, address,
 *     stars, pricePerNight, description, facilities, image? } }
 *     List a hotel from scratch. The property is created as
 *     "claim_requested" with starter rooms, plus a claim row.
 *
 * Ownership validation (required on every claim): the claimant's full
 * name, phone, email, role at the hotel and CAC / business
 * registration number, the hotel's official contact for verification,
 * and proof — a document description plus either an uploaded file
 * (proofFilePath, from POST /api/claim-proof) or a link to the
 * document. The RoomFinder team checks it in person before approving.
 *
 * Every claim assigns the hotel its RoomFinder ID (HTL-XXXXXX) — the
 * existing one when the property already has it, otherwise a fresh
 * unique one — and returns it, so the owner can quote it.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

interface ClaimFields {
  claimantName: string;
  claimantPhone: string;
  claimantEmail: string;
  claimantRole: string;
  cacNumber: string;
  hotelContact: string;
  proofText: string;
  proofUrl: string;
  proofFilePath: string;
}

/** Validate the ownership fields shared by both claim kinds. */
function validateClaimFields(body: Record<string, unknown>): {
  fields: ClaimFields | null;
  error: string | null;
} {
  const claimantName = asString(body.claimantName);
  const claimantPhone = asString(body.claimantPhone);
  const claimantEmail = asString(body.claimantEmail);
  const claimantRole = asString(body.claimantRole);
  const cacNumber = asString(body.cacNumber);
  const hotelContact = asString(body.hotelContact);
  const proofText = asString(body.proofText);
  const proofUrl = asString(body.proofUrl);
  const proofFilePath = asString(body.proofFilePath);

  if (!claimantName) return { fields: null, error: "Please enter your full name." };
  const phoneDigits = claimantPhone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return { fields: null, error: "Please enter a valid phone number (10–15 digits)." };
  }
  if (!EMAIL_RE.test(claimantEmail)) {
    return { fields: null, error: "Please enter a valid email address." };
  }
  if (!claimantRole) {
    return { fields: null, error: "Please say your role at the hotel — e.g. Owner or General Manager." };
  }
  if (!cacNumber) {
    return { fields: null, error: "Please enter the hotel's CAC / business registration number." };
  }
  if (!hotelContact) {
    return { fields: null, error: "Please enter the hotel's official contact for verification — a phone number or email." };
  }
  if (!proofText) {
    return {
      fields: null,
      error: "Please tell us your proof — for example your CAC certificate number or a utility bill in your name.",
    };
  }
  if (proofUrl && !/^https?:\/\//i.test(proofUrl)) {
    return { fields: null, error: "The proof link must start with http:// or https://." };
  }
  if (!proofUrl && !proofFilePath) {
    return {
      fields: null,
      error: "Upload the proof document, or paste a link to it — one of the two is required.",
    };
  }
  return {
    fields: {
      claimantName,
      claimantPhone,
      claimantEmail,
      claimantRole,
      cacNumber,
      hotelContact,
      proofText,
      proofUrl,
      proofFilePath,
    },
    error: null,
  };
}

/**
 * Insert the claim row. Tries the full column list first (migration
 * 003); when the new columns do not exist yet, retries with the
 * migration 002 columns so the claim still lands.
 */
async function insertClaim(
  supabase: SupabaseClient,
  values: {
    property_id: string;
    kind: string;
    claimant_id: string;
    fields: ClaimFields;
  }
): Promise<{ id: string } | null> {
  const full = {
    property_id: values.property_id,
    kind: values.kind,
    claimant_id: values.claimant_id,
    claimant_name: values.fields.claimantName,
    claimant_phone: values.fields.claimantPhone,
    claimant_email: values.fields.claimantEmail,
    claimant_role: values.fields.claimantRole,
    cac_number: values.fields.cacNumber,
    hotel_contact: values.fields.hotelContact,
    proof_text: values.fields.proofText,
    proof_url: values.fields.proofUrl,
    proof_file_path: values.fields.proofFilePath,
    status: "pending",
  };
  const { data, error } = await supabase
    .from("claims")
    .insert(full)
    .select("id")
    .single();
  if (!error && data) return data as { id: string };
  if (
    error &&
    ((error as { code?: string }).code === "42703" ||
      String((error as { message?: string }).message ?? "").includes("claimant_email"))
  ) {
    const { data: retry, error: retryError } = await supabase
      .from("claims")
      .insert({
        property_id: values.property_id,
        kind: values.kind,
        claimant_id: values.claimant_id,
        claimant_name: values.fields.claimantName,
        claimant_phone: values.fields.claimantPhone,
        proof_text: values.fields.proofText,
        proof_url: values.fields.proofUrl,
        status: "pending",
      })
      .select("id")
      .single();
    if (!retryError && retry) return retry as { id: string };
  }
  return null;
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
  const { fields, error: fieldsError } = validateClaimFields(body);
  if (!fields || fieldsError) {
    return apiError(fieldsError ?? "Please check the claim details.", 400);
  }

  try {
    const supabase = getServerSupabase();

    if (kind === "existing") {
      const propertySlug = asString(body.propertySlug);
      if (!propertySlug) return apiError("Choose the hotel you want to claim.", 400);
      let { data: property, error: propertyError } = await supabase
        .from("properties")
        .select("id,slug,verification_status,claimed_by,hotel_id")
        .eq("slug", propertySlug)
        .maybeSingle();
      if (propertyError) {
        return apiError("We could not find that hotel.", 400);
      }
      // Not in the database yet: create it from the directory data
      // file, so a batch-1 hotel can be claimed before migration 003.
      if (!property) {
        const fileHotel = getRealHotelBySlug(propertySlug);
        if (!fileHotel) {
          return apiError("We could not find that hotel.", 400);
        }
        let created: { id: string; slug: string; hotelId: string | null };
        try {
          created = await createPropertyWithRooms(
            supabase,
            {
              name: fileHotel.name,
              propertyType: fileHotel.type,
              area: fileHotel.area,
              address: fileHotel.address ?? "",
              stars: fileHotel.stars,
              pricePerNight: fileHotel.pricePerNight,
              description: fileHotel.description,
              facilities: fileHotel.facilities,
              image: fileHotel.image,
            },
            {
              verificationStatus: "unclaimed",
              claimedBy: null,
              slug: fileHotel.slug,
            }
          );
        } catch (e) {
          return apiError(
            e instanceof Error ? e.message : "Could not save the hotel.",
            500
          );
        }
        const refetched = await supabase
          .from("properties")
          .select("id,slug,verification_status,claimed_by,hotel_id")
          .eq("id", created.id)
          .maybeSingle();
        property = (refetched.data ?? null) as {
          id: string;
          slug: string;
          verification_status: string;
          claimed_by: string | null;
          hotel_id: string | null;
        } | null;
        if (!property) {
          return apiError("Could not save the hotel. Please try again.", 500);
        }
      }
      const row = property as {
        id: string;
        slug: string;
        verification_status: string;
        claimed_by: string | null;
        hotel_id: string | null;
      };
      if (row.verification_status !== "unclaimed") {
        return apiError("That hotel is no longer open for claiming.", 400);
      }
      // The client is cast to the minimal interface ensureHotelId
      // needs — checking the full generic client type against it
      // makes the compiler recurse too deep (TS2589).
      const hotelId = await ensureHotelId(
        supabase as unknown as Parameters<typeof ensureHotelId>[0],
        row.id,
        row.hotel_id
      );
      const claim = await insertClaim(supabase, {
        property_id: row.id,
        kind: "existing",
        claimant_id: user.id,
        fields,
      });
      if (!claim) {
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
        {
          ok: true,
          claimId: claim.id,
          propertySlug: row.slug,
          hotelId,
        },
        { status: 201 }
      );
    }

    if (kind === "new") {
      const hotel = (body.hotel ?? {}) as Record<string, unknown>;
      const { input, error: validationError } = validateNewProperty(hotel);
      if (!input || validationError) {
        return apiError(validationError ?? "Please check the hotel details.", 400);
      }
      let created: { id: string; slug: string; hotelId: string | null };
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
      const claim = await insertClaim(supabase, {
        property_id: created.id,
        kind: "new",
        claimant_id: user.id,
        fields,
      });
      if (!claim) {
        return apiError("The hotel was saved but the claim was not. Please contact us.", 500);
      }
      return NextResponse.json(
        {
          ok: true,
          claimId: claim.id,
          propertySlug: created.slug,
          hotelId: created.hotelId,
        },
        { status: 201 }
      );
    }

    return apiError("Choose whether to claim a hotel or list a new one.", 400);
  } catch {
    return apiError("Could not save the claim. Please try again.", 500);
  }
}
