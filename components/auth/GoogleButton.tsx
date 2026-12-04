"use client";

import { useState } from "react";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";

/**
 * "Continue with Google" — Supabase Auth OAuth, no NextAuth, no Clerk.
 *
 * How it works: the button stores the intended role (which side the
 * click came from — guest or owner) in localStorage, then calls
 * signInWithOAuth({ provider: "google" }) with redirectTo
 * <site>/auth/callback. Google sends the user back there with a
 * code; the browser client exchanges it for a session automatically
 * (detectSessionInUrl) and /auth/callback creates the profile row
 * with the stored role.
 *
 * The button never fails silently: if the database is not connected,
 * or Google has not been enabled in the Supabase project yet, the
 * click shows a plain message saying so. Setup steps for the admin
 * are in docs/google-signin-setup.md — until those are done, Google
 * sign-in cannot work (Supabase returns "provider is not enabled").
 */

/** localStorage key for the role the Google click came from. */
export const OAUTH_ROLE_KEY = "roomfinder-oauth-role";

/** localStorage key for where an owner should land after sign-in
 * (set by the owner sign-in when it was reached with ?next=…). */
export const OAUTH_NEXT_KEY = "roomfinder-oauth-next";

export type OAuthRole = "customer" | "hotel_owner";

/** The multicolour Google "G" mark. */
function GoogleMark() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.98 11.98 0 0 0 12 0 11.99 11.99 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

export function GoogleButton({
  role,
  label = "Continue with Google",
}: {
  /** Which side the click came from — decides the profile role. */
  role: OAuthRole;
  label?: string;
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    setError("");
    if (!isSupabaseConfigured()) {
      setError("Google sign-in is not connected yet — the database is not set up.");
      return;
    }
    setBusy(true);
    try {
      const supabase = getBrowserSupabase();
      try {
        window.localStorage.setItem(OAUTH_ROLE_KEY, role);
      } catch {
        // Private browsing — the callback falls back to a guest profile.
      }
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (oauthError) {
        const message = oauthError.message.toLowerCase();
        if (
          message.includes("provider") &&
          (message.includes("not enabled") ||
            message.includes("disabled") ||
            message.includes("unsupported") ||
            message.includes("not found"))
        ) {
          setError(
            "Google sign-in is not set up yet — the admin needs to connect Google in Supabase first. Use email instead for now."
          );
        } else {
          setError(oauthError.message);
        }
        setBusy(false);
      }
      // On success the browser leaves for Google, so busy stays on.
    } catch {
      setError("Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className="flex w-full items-center justify-center gap-2.5 rounded-full border border-mist-300 bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-navy-900 hover:bg-mist-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <GoogleMark />
        {busy ? "Opening Google…" : label}
      </button>
      {error && (
        <p
          className="mt-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
