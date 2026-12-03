import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";

/**
 * PATCH /api/rooms — the owner changes one of their rooms' nightly
 * price (or an admin changes any room's price). The room is found by
 * id; ownership is checked through the room's property. Only the
 * price changes here — room names and sizes are fixed once listed.
 */

export async function PATCH(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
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
  const roomId = typeof body.id === "string" ? body.id.trim() : "";
  const price =
    typeof body.pricePerNight === "number"
      ? body.pricePerNight
      : parseInt(String(body.pricePerNight ?? ""), 10);
  if (!roomId) return apiError("Choose a room.", 400);
  if (Number.isNaN(price) || price <= 0) {
    return apiError("Please enter a price above ₦0.", 400);
  }

  try {
    const supabase = getServerSupabase();
    const { data: room, error: roomError } = await supabase
      .from("rooms")
      .select("id,property_id")
      .eq("id", roomId)
      .maybeSingle();
    if (roomError || !room) return apiError("Room not found.", 404);

    const { data: property, error: propertyError } = await supabase
      .from("properties")
      .select("id,claimed_by")
      .eq("id", (room as { property_id: string }).property_id)
      .maybeSingle();
    if (propertyError || !property) return apiError("Room not found.", 404);
    if (
      user.role !== "admin" &&
      (property as { claimed_by: string | null }).claimed_by !== user.id
    ) {
      return apiError("That room is not yours to edit.", 403);
    }

    const { error: updateError } = await supabase
      .from("rooms")
      .update({ price_per_night: price })
      .eq("id", roomId);
    if (updateError) return apiError("Could not save the price.", 500);
    return NextResponse.json({ ok: true });
  } catch {
    return apiError("Could not save the price.", 500);
  }
}
