import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { generateBookingReference, nightsBetween, todayISO } from "@/lib/utils";

/**
 * POST /api/bookings — save a booking to the database.
 *
 * Guest checkout: no sign-in is required. The booking flow posts
 * the guest's name, email and phone; the route validates the stay,
 * resolves the hotel and room by slug, recomputes the price
 * server-side, and inserts with the Secret key (bypasses RLS —
 * there is no public INSERT). No payment is processed here:
 * payment_status stays "pending" and the demo payment choice is
 * recorded only.
 *
 * If the guest is signed in, the browser sends its access token and
 * the booking is linked to their account (user_id). Otherwise the
 * booking is a guest booking (user_id null) and only the admin can
 * see it. On any failure the client falls back to a local reference
 * and its own browser storage, so checkout never breaks.
 *
 * GET /api/bookings?reference=RF-XXXXXX&email=… — look a booking up
 * by reference + email, so a guest can manage it without an account.
 * The pair must match exactly; anything else gets the same generic
 * 404, so the endpoint cannot be used to probe for references.
 *
 * PATCH /api/bookings — cancel a booking. Two ways in: the signed-in
 * owner (Bearer token, user_id must match) or a guest with the
 * matching reference + email.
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

    // Guests may only book verified hotels — fail closed: if the
    // status cannot be shown to be "verified" (missing column before
    // migration 002 runs, or any read error), the booking is refused.
    // A guest can only reach this route for a verified hotel anyway —
    // the hotel page hides every other stay.
    const { data: statusRow, error: statusError } = await supabase
      .from("properties")
      .select("verification_status")
      .eq("id", (property as { id: string }).id)
      .maybeSingle();
    const status = (statusRow as { verification_status?: string } | null)
      ?.verification_status;
    if (statusError || status !== "verified") {
      return error("That hotel is not open for bookings yet.", 400);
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

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const reference = (params.get("reference") ?? "").trim().toUpperCase();
  const email = (params.get("email") ?? "").trim().toLowerCase();
  if (!reference || !EMAIL_RE.test(email)) {
    // Same generic 404 as a mismatch — no probing.
    return error("Booking not found.", 404);
  }
  if (!isSupabaseConfigured()) {
    return error("The booking service is not connected yet.", 503);
  }
  try {
    const supabase = getServerSupabase();
    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .select(
        "reference,guest_name,check_in,check_out,nights,guests,rooms_booked,total_amount,payment_method,payment_status,status,guest_email,property_id,room_id"
      )
      .eq("reference", reference)
      .maybeSingle();
    const row = booking as {
      reference: string;
      guest_name: string;
      check_in: string;
      check_out: string;
      nights: number;
      guests: number;
      rooms_booked: number;
      total_amount: number;
      payment_method: string;
      payment_status: string;
      status: string;
      guest_email: string;
      property_id: string;
      room_id: string;
    } | null;
    if (bookingError || !row || row.guest_email.toLowerCase() !== email) {
      return error("Booking not found.", 404);
    }
    const [{ data: property }, { data: room }] = await Promise.all([
      supabase
        .from("properties")
        .select("name,slug")
        .eq("id", row.property_id)
        .maybeSingle(),
      supabase
        .from("rooms")
        .select("name")
        .eq("id", row.room_id)
        .maybeSingle(),
    ]);
    const propertyRow = property as { name: string; slug: string } | null;
    const roomRow = room as { name: string } | null;
    return NextResponse.json({
      reference: row.reference,
      hotelName: propertyRow?.name ?? "Hotel",
      hotelSlug: propertyRow?.slug ?? "",
      roomName: roomRow?.name ?? "Room",
      guestName: row.guest_name,
      checkIn: row.check_in,
      checkOut: row.check_out,
      nights: row.nights,
      guests: row.guests,
      roomsBooked: row.rooms_booked,
      totalAmount: row.total_amount,
      paymentMethod: row.payment_method,
      paymentStatus: row.payment_status,
      status: row.status,
    });
  } catch {
    return error("Could not find the booking.", 500);
  }
}

export async function PATCH(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return error("The request could not be read.", 400);
  }
  const reference = asString(body.reference).toUpperCase();
  if (!reference) return error("Missing booking reference.", 400);
  if (!isSupabaseConfigured()) {
    return error("The booking service is not connected yet.", 503);
  }

  try {
    const supabase = getServerSupabase();
    const userId = await userIdFromRequest(request);
    if (userId) {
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
    }

    // Guest cancel: the reference + the email the booking was made
    // with must match. The same generic 404 covers both.
    const email = asString(body.email).toLowerCase();
    if (!EMAIL_RE.test(email)) return error("Booking not found.", 404);
    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .select("reference,guest_email,status")
      .eq("reference", reference)
      .maybeSingle();
    const row = booking as
      | { reference: string; guest_email: string; status: string }
      | null;
    if (bookingError || !row || row.guest_email.toLowerCase() !== email) {
      return error("Booking not found.", 404);
    }
    if (row.status === "cancelled") return NextResponse.json({ ok: true });
    const { error: updateError } = await supabase
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("reference", reference);
    if (updateError) return error("Could not cancel the booking.", 500);
    return NextResponse.json({ ok: true });
  } catch {
    return error("Could not cancel the booking.", 500);
  }
}
