import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, userIdFromRequest } from "@/lib/auth";

/**
 * POST /api/me/ensure — create the caller's profiles row server-side
 * (service key) when it does not exist yet, with the requested role.
 *
 * The browser-side insert used to fail silently (RLS, or the username
 * column migration 002 had not added yet) and leave a signed-in user
 * with no profiles row — so every owner API 401d with no clue why.
 * The callback page and the owner sign-up call this after the user
 * signs in; an existing row keeps its role and is never overwritten.
 */
export async function POST(request: Request) {
  // The Bearer token is verified server-side (auth.getUser with the
  // Secret key), so the id always comes from the session — a caller
  // can never create a profile row for someone else.
  const userId = await userIdFromRequest(request);
  if (!userId) return apiError("Sign in to continue.", 401);
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    body = {};
  }
  const role = body.role === "hotel_owner" ? "hotel_owner" : "customer";
  const username =
    typeof body.username === "string" && body.username ? body.username : null;
  const fullName =
    typeof body.full_name === "string" && body.full_name
      ? body.full_name
      : null;

  try {
    const supabase = getServerSupabase();
    const { data: existing } = await supabase
      .from("profiles")
      .select("id, role")
      .eq("id", userId)
      .maybeSingle();
    if (existing) {
      // Never overwrite an existing row — signing in must not change
      // an account's role (an admin stays an admin).
      return NextResponse.json({
        ok: true,
        userId,
        role: (existing as { role: string }).role,
        created: false,
      });
    }
    const { error } = await supabase.from("profiles").insert({
      id: userId,
      username,
      full_name: fullName,
      role,
    });
    if (error) {
      // The username column arrives with migration 002 — if it has
      // not run yet, retry without it so the role is still recorded.
      const { error: retryError } = await supabase.from("profiles").insert({
        id: userId,
        role,
      });
      if (retryError) {
        return apiError(
          "Your profile could not be created. Please try signing in again.",
          500
        );
      }
    }
    return NextResponse.json({ ok: true, userId, role, created: true });
  } catch {
    return apiError(
      "Your profile could not be created. Please try signing in again.",
      500
    );
  }
}
