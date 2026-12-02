import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase clients for RoomFinder.
 *
 * Two clients, both created lazily so a build never crashes when the env
 * vars are absent (for example a deploy before the keys are set):
 *
 * - getBrowserSupabase() — the Publishable key. Runs in the browser and in
 *   server components that only read public listings. Row Level Security
 *   still applies, so it can only see what the public policies allow.
 * - getServerSupabase() — the Secret key. Server code only (API routes,
 *   server actions). It bypasses RLS, so never import it into a client
 *   component and never expose SUPABASE_SERVICE_ROLE_KEY to the browser.
 *
 * Env vars (see .env.local.example):
 *   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY,
 *   SUPABASE_SERVICE_ROLE_KEY
 */

let browserClient: SupabaseClient | null = null;
let serverClient: SupabaseClient | null = null;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `RoomFinder is not connected to Supabase yet: missing env var ${name}. ` +
        `Add it in Vercel (Project Settings > Environment Variables) or in .env.local.`
    );
  }
  return value;
}

export function getBrowserSupabase(): SupabaseClient {
  if (!browserClient) {
    browserClient = createClient(
      requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
      requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY")
    );
  }
  return browserClient;
}

export function getServerSupabase(): SupabaseClient {
  if (!serverClient) {
    serverClient = createClient(
      requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
      requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
      { auth: { autoRefreshToken: false, persistSession: false } }
    );
  }
  return serverClient;
}

/** True when the browser client has what it needs (safe to call anywhere). */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
