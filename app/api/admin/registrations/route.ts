import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiError, requireRole } from "@/lib/auth";

/**
 * GET /api/admin/registrations — who has registered, for the admin only.
 *
 * Returns { guests, hotels }:
 * - guests: every profiles row with role "customer" — name, email,
 *   sign-in method (Email or Google, from the auth identities) and
 *   the date the account was registered.
 * - hotels: every row in properties — hotel name, area, verification
 *   status, the owning owner's name and email (from claimed_by, when
 *   claimed), and the date it was listed. Unclaimed hotels have no
 *   owner yet and say so.
 *
 * Emails live in Auth, not in profiles, so the route reads them with
 * the Secret key (auth.admin.listUsers) and joins them in memory.
 * The Secret key also bypasses RLS — this route is admin-only and
 * the caller is checked with requireRole() first.
 */

export interface RegistrationGuest {
  id: string;
  name: string;
  email: string;
  method: "Google" | "Email";
  registeredAt: string | null;
}

export interface RegistrationHotel {
  id: string;
  name: string;
  area: string;
  status: string;
  ownerName: string | null;
  ownerEmail: string | null;
  listedAt: string | null;
}

export async function GET(request: Request) {
  const gate = await requireRole(request, ["admin"]);
  if (gate instanceof NextResponse) return gate;
  if (!isSupabaseConfigured()) {
    return apiError("The service is not connected yet.", 503);
  }

  try {
    const supabase = getServerSupabase();
    const [usersRes, profilesRes, propertiesRes] = await Promise.all([
      supabase.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      supabase
        .from("profiles")
        .select("id, full_name, username, role, created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("properties")
        .select("id, name, area, verification_status, claimed_by, created_at")
        .order("created_at", { ascending: false }),
    ]);
    if (usersRes.error) throw usersRes.error;
    if (profilesRes.error) throw profilesRes.error;
    if (propertiesRes.error) throw propertiesRes.error;

    type AuthUser = {
      id: string;
      email?: string;
      created_at: string;
      identities?: { provider?: string }[];
    };
    type ProfileRow = {
      id: string;
      full_name: string | null;
      username: string | null;
      role: string;
      created_at: string | null;
    };
    type PropertyRow = {
      id: string;
      name: string;
      area: string;
      verification_status: string | null;
      claimed_by: string | null;
      created_at: string | null;
    };

    const usersById = new Map<string, AuthUser>(
      (usersRes.data.users as AuthUser[]).map((u) => [u.id, u])
    );
    const profiles = profilesRes.data as ProfileRow[];
    const profilesById = new Map<string, ProfileRow>(
      profiles.map((p) => [p.id, p])
    );

    const guests: RegistrationGuest[] = profiles
      .filter((p) => p.role === "customer")
      .map((p) => {
        const user = usersById.get(p.id);
        const providers = (user?.identities ?? []).map((i) => i.provider);
        return {
          id: p.id,
          name: p.full_name ?? p.username ?? "No name given",
          email: user?.email ?? "No email on file",
          method: providers.includes("google") ? "Google" : "Email",
          registeredAt: p.created_at ?? user?.created_at ?? null,
        };
      });

    const hotels: RegistrationHotel[] = (
      propertiesRes.data as PropertyRow[]
    ).map((prop) => {
      const owner = prop.claimed_by
        ? profilesById.get(prop.claimed_by)
        : undefined;
      const ownerUser = owner ? usersById.get(owner.id) : undefined;
      return {
        id: prop.id,
        name: prop.name,
        area: prop.area,
        status: prop.verification_status ?? "unclaimed",
        ownerName: owner
          ? (owner.full_name ?? owner.username ?? "No name given")
          : null,
        ownerEmail: ownerUser?.email ?? null,
        listedAt: prop.created_at,
      };
    });

    return NextResponse.json({ guests, hotels });
  } catch {
    return apiError("Could not load the registrations.", 500);
  }
}
