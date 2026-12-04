import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";

/**
 * POST /api/bookings/link — attach a guest booking to the signed-in
 * account, right after the guest creates one from the booking
 * confirmation. Body: { reference: "RF-XXXXXX" }.
 *
 * The booking is linked only when all three hold: the reference
 * exists, the booking was made with the signed-in user's email, and
 * it has no account yet (user_id is null). A booking that already
 * belongs to an account is never re-linked — so this endpoint cannot
 * be used to take over someone else's booking.
 */

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const user = await requireRole(request, ["customer", "hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The request could not be read.", 400);
  }
  const reference = asString(body.reference).toUpperCase();
  if (!reference) return apiError("Missing booking reference.", 400);

  try {
    const supabase = getServerSupabase();
    // The user's email comes from the Auth record — the link only
    // works when it matches the email the booking was made with.
    const { data: authUser } = await supabase.auth.admin.getUserById(user.id);
    const email = authUser?.user?.email?.toLowerCase() ?? "";
    if (!email) return apiError("Could not find that booking.", 404);

    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .select("reference,guest_email,user_id")
      .eq("reference", reference)
      .maybeSingle();
    const row = booking as
      | { reference: string; guest_email: string; user_id: string | null }
      | null;
    if (
      bookingError ||
      !row ||
      row.guest_email.toLowerCase() !== email ||
      row.user_id !== null
    ) {
      return apiError("Could not find that booking.", 404);
    }
    const { error: updateError } = await supabase
      .from("bookings")
      .update({ user_id: user.id })
      .eq("reference", reference);
    if (updateError) return apiError("Could not link the booking.", 500);
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not link the booking.", 500);
  }
}
