import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { getRealHotelBySlug } from "@/data/real-hotels";

/**
 * GET /api/reviews?slug= — approved guest reviews for one hotel,
 * newest first. Public: only status = 'approved' rows are ever
 * returned. When the database is not connected (or migration 004
 * has not been run yet) the page shows "No reviews yet" instead of
 * an error.
 *
 * POST /api/reviews — a guest submits a review. The review is stored
 * with status 'pending' and only appears on the hotel page once an
 * admin approves it from /admin/reviews. No sign-in is needed, so
 * the route validates strictly: the hotel must exist, the name must
 * be a real name, the rating 1–5, and the review 10–1000 characters.
 */

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

interface ReviewRow {
  id: string;
  hotel_slug: string;
  hotel_name: string;
  guest_name: string;
  rating: number;
  review: string;
  created_at: string;
}

function mapReview(row: ReviewRow) {
  return {
    id: row.id,
    hotelSlug: row.hotel_slug,
    hotelName: row.hotel_name,
    guestName: row.guest_name,
    rating: row.rating,
    review: row.review,
    createdAt: row.created_at,
  };
}

export async function GET(request: Request) {
  const slug = asString(new URL(request.url).searchParams.get("slug"));
  if (!slug) return error("No hotel was selected.", 400);
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ reviews: [] });
  }
  try {
    const supabase = getServerSupabase();
    const { data, error: dbError } = await supabase
      .from("hotel_reviews")
      .select("id,hotel_slug,hotel_name,guest_name,rating,review,created_at")
      .eq("hotel_slug", slug)
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    if (dbError) {
      // Migration 004 not run yet, or the table is missing — the
      // page treats it as "no reviews yet", never an error.
      return NextResponse.json({ reviews: [] });
    }
    return NextResponse.json({
      reviews: (data as ReviewRow[]).map(mapReview),
    });
  } catch {
    return NextResponse.json({ reviews: [] });
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return error("The review details could not be read. Please try again.", 400);
  }

  const hotelSlug = asString(body.hotelSlug);
  const guestName = asString(body.name);
  const review = asString(body.review);
  const rating =
    typeof body.rating === "number"
      ? body.rating
      : parseInt(String(body.rating ?? ""), 10);

  if (!hotelSlug) return error("No hotel was selected.", 400);
  if (guestName.length < 2 || guestName.length > 60) {
    return error("Please add your name (2–60 characters).", 400);
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return error("Please choose a rating from 1 to 5 stars.", 400);
  }
  if (review.length < 10 || review.length > 1000) {
    return error("Please write a review of 10–1000 characters.", 400);
  }

  // The hotel must exist — a real directory hotel, or a property row
  // in the database (a claimed hotel). Anything else is rejected so
  // reviews cannot be filed against invented slugs.
  const fileHotel = getRealHotelBySlug(hotelSlug);
  let hotelName = fileHotel?.name ?? "";
  if (!fileHotel) {
    if (!isSupabaseConfigured()) {
      return error("We could not find that hotel.", 400);
    }
    try {
      const supabase = getServerSupabase();
      const { data } = await supabase
        .from("properties")
        .select("name")
        .eq("slug", hotelSlug)
        .eq("is_active", true)
        .maybeSingle();
      if (!data) return error("We could not find that hotel.", 400);
      hotelName = (data as { name: string }).name;
    } catch {
      return error("We could not find that hotel.", 400);
    }
  }

  if (!isSupabaseConfigured()) {
    return error("The review service is not connected yet.", 503);
  }

  try {
    const supabase = getServerSupabase();
    const { error: insertError } = await supabase
      .from("hotel_reviews")
      .insert({
        hotel_slug: hotelSlug,
        hotel_name: hotelName,
        guest_name: guestName,
        rating,
        review,
        status: "pending",
      });
    if (insertError) {
      return error(
        "Your review could not be saved. Please try again.",
        500
      );
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return error("Your review could not be saved. Please try again.", 500);
  }
}
