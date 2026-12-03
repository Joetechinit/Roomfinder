import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";
import type { UserRole } from "@/types";

/**
 * Server-side auth helpers for API routes.
 *
 * The browser sends its Supabase access token as a Bearer token.
 * The route checks the token with the Secret key (auth.getUser) and
 * then reads the caller's role from their profiles row. Admin-only
 * routes and owner-only routes both go through here — the browser
 * can never be trusted to say who it is.
 *
 * No route in this file is public: callers that need a role pass it
 * to requireRole(). Returns null when there is no signed-in user.
 */

export interface AuthedUser {
  id: string;
  role: UserRole;
}

/** The signed-in user's id from a Bearer token, or null. */
export async function userIdFromRequest(request: Request): Promise<string | null> {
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

/** The role on a user's profiles row, or null when there is no row. */
export async function roleForUser(userId: string): Promise<UserRole | null> {
  try {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();
    if (error || !data) return null;
    const role = (data as { role: string }).role;
    if (role === "customer" || role === "hotel_owner" || role === "admin") {
      return role;
    }
    // Rows created before migration 002 carry the old "partner" role.
    if (role === "partner") return "hotel_owner";
    return null;
  } catch {
    return null;
  }
}

/**
 * The signed-in user plus their role, or null when not signed in or
 * the profiles row is missing (e.g. an account created before the
 * database was connected).
 */
export async function authedUser(request: Request): Promise<AuthedUser | null> {
  const userId = await userIdFromRequest(request);
  if (!userId) return null;
  const role = await roleForUser(userId);
  if (!role) return null;
  return { id: userId, role };
}

/** JSON error helper shared by the claim-system routes. */
export function apiError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Guard for a route: the caller must be signed in and hold one of the
 * given roles. Returns the user, or a NextResponse to return early.
 */
export async function requireRole(
  request: Request,
  roles: UserRole[]
): Promise<AuthedUser | NextResponse> {
  const user = await authedUser(request);
  if (!user) return apiError("Sign in to continue.", 401);
  if (!roles.includes(user.role)) {
    return apiError("Your account does not have access to this.", 403);
  }
  return user;
}

/** True when the user is the admin (Joel or his team). */
export function isAdmin(user: AuthedUser): boolean {
  return user.role === "admin";
}
