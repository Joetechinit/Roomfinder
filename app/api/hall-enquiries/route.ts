import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { generateEnquiryReference, todayISO } from "@/lib/utils";

/**
 * POST /api/hall-enquiries — save a hall enquiry to the database.
 *
 * The hall page posts here; the route validates the enquiry, resolves
 * the hall by slug, and inserts with the Secret key (bypasses RLS —
 * there is no public INSERT). No payment is involved. On any failure
 * the client falls back to a local reference and its own browser
 * storage, so the enquiry form never breaks.
 */

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return error("The enquiry details could not be read. Please try again.", 400);
  }

  const hallSlug = asString(body.hallSlug);
  const name = asString(body.name);
  const phone = asString(body.phone);
  const eventDate = asString(body.eventDate);
  const guests = typeof body.guests === "number" ? body.guests : parseInt(String(body.guests ?? ""), 10);
  const message = asString(body.message);

  if (!hallSlug) return error("No hall was selected.", 400);
  if (!name || !phone) {
    return error("Please add your name and phone number so the hall can reach you.", 400);
  }
  if (!eventDate) return error("Please choose your event date.", 400);
  if (eventDate < todayISO()) return error("The event date cannot be in the past.", 400);
  if (Number.isNaN(guests) || guests < 1) {
    return error("Please enter the number of guests.", 400);
  }

  if (!isSupabaseConfigured()) {
    return error("The enquiry service is not connected yet.", 503);
  }

  try {
    const supabase = getServerSupabase();

    const { data: hall, error: hallError } = await supabase
      .from("halls")
      .select("id,slug,capacity")
      .eq("slug", hallSlug)
      .eq("is_active", true)
      .maybeSingle();
    if (hallError || !hall) {
      return error("We could not find that hall.", 400);
    }
    if (guests > (hall as { capacity: number }).capacity) {
      return error(
        `This hall takes up to ${(hall as { capacity: number }).capacity} guests.`,
        400
      );
    }

    // References are unique — retry with a fresh one on a collision.
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const reference = generateEnquiryReference();
      const { error: insertError } = await supabase.from("hall_enquiries").insert({
        reference,
        hall_id: (hall as { id: string }).id,
        name,
        phone,
        event_date: eventDate,
        guests,
        message,
        status: "new",
      });
      if (!insertError) {
        return NextResponse.json({ reference }, { status: 201 });
      }
      if (insertError.code !== "23505") {
        return error("Could not save the enquiry. Please try again.", 500);
      }
    }
    return error("Could not save the enquiry. Please try again.", 500);
  } catch {
    return error("Could not save the enquiry. Please try again.", 500);
  }
}
