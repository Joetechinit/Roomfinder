import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, authedUser, userIdFromRequest } from "@/lib/auth";

/**
 * GET /api/me — who is signed in and what role they hold.
 * The dashboards call this once to decide what to show. Returns
 * { userId, role } or { userId, role: null } when the account has no
 * profiles row yet (an account created before the database was
 * connected — the row is created on next sign-in).
 *
 * PATCH /api/me — a guest switches their own account to a hotel owner
 * account, so they can claim or list a hotel. Only customer → 
 * hotel_owner, only their own row, and never to admin.
 *
 * POST /api/me/ensure lives in app/api/me/ensure/route.ts — it
 * creates the caller's profiles row server-side (service key) when
 * it does not exist yet. The browser-side insert used to fail
 * silently (RLS / a column migration 002 had not added yet) and
 * leave a signed-in user with no profiles row — so every owner API
 * 401d with no clue why. An existing row keeps its role and is
 * never overwritten.
 */

export async function GET(request: Request) {
  const user = await authedUser(request);
  if (!user) return apiError("Sign in to continue.", 401);
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }
  return NextResponse.json({ userId: user.id, role: user.role });
}

export async function PATCH(request: Request) {
  const userId = await userIdFromRequest(request);
  if (!userId) return apiError("Sign in to continue.", 401);
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiError("The request could not be read.", 400);
  }
  if (body.role !== "hotel_owner") {
    return apiError("Only switching to a hotel owner account is allowed.", 400);
  }

  try {
    const supabase = getServerSupabase();
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();
    if (profileError || !profile) {
      return apiError("Your profile was not found. Sign out and sign in again.", 400);
    }
    if ((profile as { role: string }).role !== "customer") {
      return apiError("Only a guest account can switch to hotel owner.", 400);
    }
    const { error: updateError } = await supabase
      .from("profiles")
      .update({ role: "hotel_owner" })
      .eq("id", userId);
    if (updateError) return apiError("Could not switch the account.", 500);
    return NextResponse.json({ ok: true, role: "hotel_owner" });
  } catch {
    return apiError("Could not switch the account.", 500);
  }
}
