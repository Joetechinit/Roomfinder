import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { generateBookingReference, nightsBetween, todayISO } from "@/lib/utils";

/**
 * POST /api/bookings — save a booking to the database.
 *
 * The booking flow posts here; the route validates the stay, resolves
 * the hotel and room by slug, recomputes the price server-side, and
 * inserts with the Secret key (bypasses RLS — there is no public
 * INSERT). No payment is processed here: payment_status stays
 * "pending" and the demo payment choice is recorded only.
 *
 * If the guest is signed in, the browser sends its access token and
 * the booking is linked to their account (user_id). Otherwise the
 * booking is a guest booking (user_id null) and only the admin can
 * see it. On any failure the client falls back to a local reference
 * and its own browser storage, so checkout never breaks.
 *
 * PATCH /api/bookings — cancel one of the signed-in user's bookings.
 */

const PAYMENT_METHODS = ["paystack", "flutterwave", "bank-transfer", "pay-at-hotel"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asInt(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? value : parseInt(String(value ?? ""), 10);
  return Number.isNaN(n) ? fallback : n;
}

/** The signed-in user's id from a Bearer token, or null for guests. */
async function userIdFromRequest(request: Request): Promise<string | null> {
  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;
  try {
    const supabase = getServerSupabase();
    const { data } = await supabase.auth.getUser(header.slice(7));
    return data.user?.id ?? null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return error("The booking details could not be read. Please try again.", 400);
  }

  const hotelSlug = asString(body.hotelSlug);
  const roomSlug = asString(body.roomSlug);
  const guestName = asString(body.guestName);
  const guestEmail = asString(body.guestEmail);
  const guestPhone = asString(body.guestPhone);
  const checkIn = asString(body.checkIn);
  const checkOut = asString(body.checkOut);
  const guests = asInt(body.guests, 0);
  const roomsBooked = asInt(body.rooms, 1);
  const paymentMethod = asString(body.paymentMethod);

  if (!hotelSlug || !roomSlug) {
    return error("No hotel or room was selected.", 400);
  }
  if (!guestName) return error("Please enter the guest name.", 400);
  if (!EMAIL_RE.test(guestEmail)) return error("Please enter a valid email address.", 400);
  const phoneDigits = guestPhone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return error("Please enter a valid phone number (10–15 digits).", 400);
  }
  if (!checkIn || !checkOut) {
    return error("Please choose your check-in and check-out dates.", 400);
  }
  if (checkIn < todayISO()) return error("Check-in cannot be in the past.", 400);
  if (checkOut <= checkIn) return error("Check-out must be after check-in.", 400);
  if (guests < 1) return error("At least one guest is required.", 400);
  if (roomsBooked < 1) return error("At least one room is required.", 400);
  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    return error("Please choose a payment method.", 400);
  }

  if (!isSupabaseConfigured()) {
    return error("The booking service is not connected yet.", 503);
  }

  try {
    const supabase = getServerSupabase();

    const { data: property, error: propertyError } = await supabase
      .from("properties")
      .select("id,slug")
      .eq("slug", hotelSlug)
      .eq("is_active", true)
      .maybeSingle();
    if (propertyError || !property) {
      return error("We could not find that hotel.", 400);
    }

    // Guests may only book verified hotels. The check is best-effort:
    // before migration 002 runs there is no verification_status
    // column, so a failed check means "not set up yet" and booking
    // proceeds — the hotel detail page already hides unclaimed stays.
    try {
      const { data: statusRow } = await supabase
        .from("properties")
        .select("verification_status")
        .eq("id", (property as { id: string }).id)
        .maybeSingle();
      const status = (statusRow as { verification_status?: string } | null)
        ?.verification_status;
      if (status && status !== "verified") {
        return error("That hotel is not open for bookings yet.", 400);
      }
    } catch {
      // Column missing (pre-migration) — proceed.
    }

    const { data: room, error: roomError } = await supabase
      .from("rooms")
      .select("id,slug,price_per_night")
      .eq("slug", roomSlug)
      .eq("property_id", (property as { id: string }).id)
      .maybeSingle();
    if (roomError || !room) {
      return error("We could not find that room.", 400);
    }

    // Price is recomputed here so the stored total never trusts the browser.
    const nights = nightsBetween(checkIn, checkOut);
    const roomRow = room as { price_per_night: number };
    const subtotal = roomRow.price_per_night * nights * roomsBooked;
    const vatAmount = Math.round(subtotal * 0.075);
    const serviceFee = 2500;
    const totalAmount = subtotal + vatAmount + serviceFee;

    const userId = await userIdFromRequest(request);

    // References are unique — retry with a fresh one on a collision.
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const reference = generateBookingReference();
      const { error: insertError } = await supabase.from("bookings").insert({
        reference,
        property_id: (property as { id: string }).id,
        room_id: (room as { id: string }).id,
        user_id: userId,
        guest_name: guestName,
        guest_email: guestEmail,
        guest_phone: guestPhone,
        check_in: checkIn,
        check_out: checkOut,
        nights,
        guests,
        rooms_booked: roomsBooked,
        total_amount: totalAmount,
        vat_amount: vatAmount,
        service_fee: serviceFee,
        payment_method: paymentMethod,
        payment_status: "pending",
        status: "confirmed",
      });
      if (!insertError) {
        return NextResponse.json({ reference }, { status: 201 });
      }
      if (insertError.code !== "23505") {
        return error("Could not save the booking. Please try again.", 500);
      }
    }
    return error("Could not save the booking. Please try again.", 500);
  } catch {
    return error("Could not save the booking. Please try again.", 500);
  }
}

export async function PATCH(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return error("The request could not be read.", 400);
  }
  const reference = asString(body.reference);
  if (!reference) return error("Missing booking reference.", 400);
  if (!isSupabaseConfigured()) {
    return error("The booking service is not connected yet.", 503);
  }

  try {
    const supabase = getServerSupabase();
    const userId = await userIdFromRequest(request);
    if (!userId) return error("Sign in to cancel a booking.", 401);

    const { data, error: updateError } = await supabase
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("reference", reference)
      .eq("user_id", userId)
      .select("reference")
      .maybeSingle();
    if (updateError) return error("Could not cancel the booking.", 500);
    if (!data) return error("Booking not found.", 404);
    return NextResponse.json({ ok: true });
  } catch {
    return error("Could not cancel the booking.", 500);
  }
}
