import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";
import {
  getClaimsForOwner,
  getOwnerProperties,
  getUnclaimedProperties,
} from "@/lib/data";

/**
 * GET /api/owner — everything the owner dashboard needs in one call:
 * the owner's own properties (any status), their claims (newest
 * first), and the unclaimed hotels they can claim. Hotel owners only;
 * an admin uses /admin/claims and /api/properties instead.
 */

export async function GET(request: Request) {
  const user = await requireRole(request, ["hotel_owner", "admin"]);
  if (user instanceof NextResponse) return user;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  try {
    const [properties, claims, unclaimed] = await Promise.all([
      getOwnerProperties(user.id),
      getClaimsForOwner(user.id),
      getUnclaimedProperties(),
    ]);
    if (properties === null || claims === null || unclaimed === null) {
      return apiError(
        "The owner data is not ready yet (the claim system tables have not been set up).",
        503
      );
    }
    return NextResponse.json({ properties, claims, unclaimed });
  } catch {
    return apiError("Could not load the owner dashboard.", 500);
  }
}
