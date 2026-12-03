import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";
import { getPayoutDetails } from "@/lib/data";

/**
 * /api/payout-details — a property's bank details for payouts.
 *
 * GET ?slug= — the owning owner or an admin reads the details.
 *   Guests and other owners get a 404 (the property is "not found"
 *   to them) — payout details are never listed anywhere else.
 * POST — the owning owner or an admin saves the details
 *   { slug, bankName, accountNumber, accountName }. One record per
 *   property; saving again replaces it.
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
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!slug) return apiError("Choose a property.", 400);

  try {
    const supabase = getServerSupabase();
    const { data: property, error: propertyError } = await supabase
      .from("properties")
      .select("id,claimed_by")
      .eq("slug", slug)
      .maybeSingle();
    if (propertyError || !property) return apiError("Property not found.", 404);
    const row = property as { id: string; claimed_by: string | null };
    if (user.role !== "admin" && row.claimed_by !== user.id) {
      return apiError("Property not found.", 404);
    }
    const payout = await getPayoutDetails(row.id);
    return NextResponse.json({ payout });
  } catch {
    return apiError("Could not load the payout details.", 500);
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
    return apiError("The details could not be read.", 400);
  }
  const slug = asString(body.slug);
  const bankName = asString(body.bankName);
  const accountNumber = asString(body.accountNumber);
  const accountName = asString(body.accountName);
  if (!slug) return apiError("Choose a property.", 400);
  if (!bankName) return apiError("Please enter the bank name.", 400);
  const digits = accountNumber.replace(/\D/g, "");
  if (digits.length !== 10) {
    return apiError("Please enter the 10-digit account number.", 400);
  }
  if (!accountName) return apiError("Please enter the account name.", 400);

  try {
    const supabase = getServerSupabase();
    const { data: property, error: propertyError } = await supabase
      .from("properties")
      .select("id,claimed_by")
      .eq("slug", slug)
      .maybeSingle();
    if (propertyError || !property) return apiError("Property not found.", 404);
    const row = property as { id: string; claimed_by: string | null };
    if (user.role !== "admin" && row.claimed_by !== user.id) {
      return apiError("Property not found.", 404);
    }
    const { error: upsertError } = await supabase
      .from("payout_details")
      .upsert(
        {
          property_id: row.id,
          bank_name: bankName,
          account_number: digits,
          account_name: accountName,
        },
        { onConflict: "property_id" }
      );
    if (upsertError) return apiError("Could not save the payout details.", 500);
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not save the payout details.", 500);
  }
}
