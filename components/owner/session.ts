"use client";

import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";

/**
 * Client-side helpers for the owner and admin dashboards.
 *
 * Every claim-system API call carries the browser's Supabase access
 * token as a Bearer token; the route checks it and the caller's role
 * server-side. When Supabase is not configured (demo mode) every
 * call fails fast with the "not connected" message.
 */

/** Authorization header for the signed-in user, or null when signed out. */
export async function authHeaders(): Promise<Record<string, string> | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = getBrowserSupabase();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) return null;
  return { Authorization: `Bearer ${token}` };
}

/**
 * An authenticated JSON call. Throws an Error with the server's
 * message (or a plain fallback) so forms can show it as-is.
 */
export async function api<T>(
  path: string,
  init?: Omit<RequestInit, "body"> & { body?: unknown }
): Promise<T> {
  const headers = await authHeaders();
  if (!headers) {
    throw new Error("Sign in to continue.");
  }
  const response = await fetch(path, {
    ...init,
    headers: {
      ...headers,
      ...(init?.body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(init?.headers ?? {}),
    },
    body:
      init?.body !== undefined ? JSON.stringify(init.body) : init?.body,
  });
  let data: { error?: string } & Record<string, unknown> = {};
  try {
    data = (await response.json()) as typeof data;
  } catch {
    data = {};
  }
  if (!response.ok) {
    throw new Error(
      typeof data.error === "string" && data.error
        ? data.error
        : "Something went wrong. Please try again."
    );
  }
  return data as T;
}

/** A multipart upload call (photo files). Same auth + error handling. */
export async function apiForm<T>(path: string, form: FormData): Promise<T> {
  const headers = await authHeaders();
  if (!headers) {
    throw new Error("Sign in to continue.");
  }
  const response = await fetch(path, {
    method: "POST",
    headers,
    body: form,
  });
  let data: { error?: string } & Record<string, unknown> = {};
  try {
    data = (await response.json()) as typeof data;
  } catch {
    data = {};
  }
  if (!response.ok) {
    throw new Error(
      typeof data.error === "string" && data.error
        ? data.error
        : "Something went wrong. Please try again."
    );
  }
  return data as T;
}

/** The signed-in user's role, from GET /api/me. Null when signed out. */
export async function fetchMyRole(): Promise<{
  userId: string;
  role: string;
} | null> {
  const headers = await authHeaders();
  if (!headers) return null;
  const response = await fetch("/api/me", { headers });
  if (!response.ok) return null;
  return (await response.json()) as { userId: string; role: string };
}
