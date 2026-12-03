import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";

/**
 * PATCH /api/claims/[id] — admin verification actions.
 *
 *   { action: "visit", notes? }    — the team has been to the hotel:
 *     claim → "verifying", property → "verifying".
 *   { action: "approve", notes? }  — ownership confirmed:
 *     claim → "approved", property → "verified" (verified_at/by set).
 *     The hotel goes live for guests immediately.
 *   { action: "reject", notes? }   — ownership not confirmed:
 *     claim → "rejected". An existing listing goes back to
 *     "unclaimed" so the real owner can still claim it; a new
 *     listing goes to "rejected" and stays hidden.
 */

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireRole(request, ["admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }
  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The request could not be read.", 400);
  }
  const action = asString(body.action);
  const notes = asString(body.notes);
  if (!["visit", "approve", "reject"].includes(action)) {
    return apiError("Choose visit, approve or reject.", 400);
  }

  try {
    const supabase = getServerSupabase();
    const { data: claim, error: claimError } = await supabase
      .from("claims")
      .select("id,property_id,kind,status")
      .eq("id", id)
      .maybeSingle();
    if (claimError || !claim) return apiError("Claim not found.", 404);
    const row = claim as {
      id: string;
      property_id: string;
      kind: string;
      status: string;
    };
    if (row.status === "approved" || row.status === "rejected") {
      return apiError("That claim has already been decided.", 400);
    }

    const now = new Date().toISOString();
    if (action === "visit") {
      const { error } = await supabase
        .from("claims")
        .update({ status: "verifying", admin_notes: notes })
        .eq("id", row.id);
      if (error) return apiError("Could not update the claim.", 500);
      await supabase
        .from("properties")
        .update({ verification_status: "verifying", verification_notes: notes })
        .eq("id", row.property_id);
      return NextResponse.json({ ok: true, status: "verifying" });
    }

    if (action === "approve") {
      const { error } = await supabase
        .from("claims")
        .update({
          status: "approved",
          admin_notes: notes,
          decided_by: user.id,
          decided_at: now,
        })
        .eq("id", row.id);
      if (error) return apiError("Could not update the claim.", 500);
      await supabase
        .from("properties")
        .update({
          verification_status: "verified",
          verified_at: now,
          verified_by: user.id,
          verification_notes: notes,
        })
        .eq("id", row.property_id);
      return NextResponse.json({ ok: true, status: "approved" });
    }

    // reject
    const { error } = await supabase
      .from("claims")
      .update({
        status: "rejected",
        admin_notes: notes,
        decided_by: user.id,
        decided_at: now,
      })
      .eq("id", row.id);
    if (error) return apiError("Could not update the claim.", 500);
    // A rejected claim on an existing listing frees it for the real
    // owner: back to "unclaimed" with no claimant. A rejected new
    // listing stays "rejected" and hidden.
    await supabase
      .from("properties")
      .update({
        verification_status: row.kind === "new" ? "rejected" : "unclaimed",
        claimed_by: null,
        verification_notes: notes,
      })
      .eq("id", row.property_id);
    return NextResponse.json({ ok: true, status: "rejected" });
  } catch {
    return apiError("Could not update the claim.", 500);
  }
}
