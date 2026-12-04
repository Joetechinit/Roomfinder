import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";

/**
 * GET /api/admin/reviews — every guest review for the admin, newest
 * first (pending first). Admin only, checked with requireRole().
 *
 * PATCH /api/admin/reviews — approve or reject one review:
 * { id, action: "approve" | "reject" }. Approved reviews appear on
 * the hotel page; rejected ones never do.
 */

export interface AdminHotelReview {
  id: string;
  hotelSlug: string;
  hotelName: string;
  guestName: string;
  rating: number;
  review: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET(request: Request) {
  const gate = await requireRole(request, ["admin"]);
  if (gate instanceof NextResponse) return gate;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  try {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("hotel_reviews")
      .select("id,hotel_slug,hotel_name,guest_name,rating,review,status,created_at")
      .order("created_at", { ascending: false });
    if (error) {
      // Migration 004 not run yet — no reviews table, no reviews.
      return NextResponse.json({ reviews: [] });
    }
    const reviews = (data as {
      id: string;
      hotel_slug: string;
      hotel_name: string;
      guest_name: string;
      rating: number;
      review: string;
      status: "pending" | "approved" | "rejected";
      created_at: string;
    }[]).map((row) => ({
      id: row.id,
      hotelSlug: row.hotel_slug,
      hotelName: row.hotel_name,
      guestName: row.guest_name,
      rating: row.rating,
      review: row.review,
      status: row.status,
      createdAt: row.created_at,
    }));
    // Pending first — those are the ones waiting on the admin.
    reviews.sort((a, b) => {
      const rank = (s: string) => (s === "pending" ? 0 : s === "approved" ? 1 : 2);
      return rank(a.status) - rank(b.status) || (a.createdAt < b.createdAt ? 1 : -1);
    });
    return NextResponse.json({ reviews });
  } catch {
    return apiError("Could not load the reviews.", 500);
  }
}

export async function PATCH(request: Request) {
  const gate = await requireRole(request, ["admin"]);
  if (gate instanceof NextResponse) return gate;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The request could not be read.", 400);
  }
  const id = asString(body.id);
  const action = asString(body.action);
  if (!id) return apiError("No review was selected.", 400);
  if (action !== "approve" && action !== "reject") {
    return apiError("Unknown action.", 400);
  }

  try {
    const supabase = getServerSupabase();
    const { error } = await supabase
      .from("hotel_reviews")
      .update({ status: action === "approve" ? "approved" : "rejected" })
      .eq("id", id);
    if (error) return apiError("Could not update the review.", 500);
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not update the review.", 500);
  }
}
