"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { OAUTH_NEXT_KEY, OAUTH_ROLE_KEY, type OAuthRole } from "@/components/auth/GoogleButton";

/**
 * Google sign-in landing page (/auth/callback).
 *
 * Google sends the user back here with a ?code= in the URL. The
 * Supabase browser client exchanges that code for a session
 * automatically (detectSessionInUrl), so this page only has to wait
 * for the session, then finish the account:
 *
 * - The intended role was stored in localStorage by the Google
 *   button before the redirect ("customer" from the guest side,
 *   "hotel_owner" from the owner side). If it is missing (private
 *   browsing, or a stale link) the account is a guest.
 * - A profile row is created when the user has none, with that
 *   role. An existing profile keeps its role — signing in with
 *   Google never silently changes an account's role.
 * - Then the user lands by role: owner → /partner/start (edit an
 *   existing hotel or register a new one), admin → /admin,
 *   guest → /account. When the owner flow carried a ?next= link
 *   (stored in localStorage as OAUTH_NEXT_KEY), an owner lands there
 *   instead — e.g. back to /partner/claim?hotel=… to finish a claim.
 *
 * The page never leaves the user hanging: a failed or denied
 * sign-in shows the reason and a way back to sign in.
 */

const errorCls =
  "rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState("Signing you in with Google…");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function finish() {
      if (!isSupabaseConfigured()) {
        setError("Sign-in is not connected yet. Please try again later.");
        return;
      }
      const params = new URLSearchParams(window.location.search);
      const urlError =
        params.get("error_description") || params.get("error");
      if (urlError) {
        setError(
          urlError === "access_denied"
            ? "Google sign-in was cancelled. You can try again or sign in with email."
            : `Google sign-in did not complete: ${urlError}`
        );
        return;
      }

      const supabase = getBrowserSupabase();
      // The code in the URL is exchanged for a session automatically;
      // getSession() waits for that. If it is not ready yet, wait for
      // the auth state change instead (up to 8 seconds).
      let session = (await supabase.auth.getSession()).data.session;
      if (!session) {
        session = await new Promise((resolve) => {
          const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, next) => {
              if (next) {
                listener.subscription.unsubscribe();
                resolve(next);
              }
            }
          );
          setTimeout(() => {
            listener.subscription.unsubscribe();
            resolve(null);
          }, 8000);
        });
      }
      if (cancelled) return;
      if (!session?.user) {
        setError(
          "Google sign-in did not complete. Please try again, or sign in with email."
        );
        return;
      }

      // Intended role from the button that started the flow, and the
      // return link the owner flow stored (a /partner/… page only).
      let intended: OAuthRole = "customer";
      let next: string | null = null;
      try {
        const stored = window.localStorage.getItem(OAUTH_ROLE_KEY);
        if (stored === "hotel_owner") intended = "hotel_owner";
        window.localStorage.removeItem(OAUTH_ROLE_KEY);
        const storedNext = window.localStorage.getItem(OAUTH_NEXT_KEY);
        if (storedNext && storedNext.startsWith("/partner/")) {
          next = storedNext;
        }
        window.localStorage.removeItem(OAUTH_NEXT_KEY);
      } catch {
        // No stored role — the account stays a guest account.
      }

      const user = session.user;
      const meta = user.user_metadata as Record<string, unknown> | undefined;
      const fullName =
        typeof meta?.full_name === "string"
          ? meta.full_name
          : typeof meta?.name === "string"
            ? meta.name
            : null;

      // Create the profiles row SERVER-SIDE (POST /api/me/ensure):
      // a browser-side insert can fail silently and leave a signed-in
      // user with no profiles row, so every owner API 401s with no
      // clue why. The server verifies the session token and upserts
      // the row; an existing profile keeps its role. If it fails, say
      // so here instead of landing on a dashboard that cannot work.
      let role: OAuthRole | "admin" = intended;
      try {
        const response = await fetch("/api/me/ensure", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ role: intended, full_name: fullName }),
        });
        if (!response.ok) {
          let message =
            "Your profile could not be created. Please try signing in again.";
          try {
            const payload = (await response.json()) as { error?: unknown };
            if (typeof payload.error === "string" && payload.error) {
              message = payload.error;
            }
          } catch {
            // Keep the plain fallback.
          }
          setError(message);
          return;
        }
        const ensured = (await response.json()) as { role?: unknown };
        const ensuredRole =
          typeof ensured.role === "string" ? ensured.role : null;
        if (
          ensuredRole === "customer" ||
          ensuredRole === "hotel_owner" ||
          ensuredRole === "admin"
        ) {
          role = ensuredRole;
        } else if (ensuredRole === "partner") {
          role = "hotel_owner";
        }
      } catch {
        setError(
          "Your profile could not be created. Please try signing in again."
        );
        return;
      }

      if (cancelled) return;
      setStatus("Signed in — taking you to your dashboard…");
      router.replace(
        role === "hotel_owner"
          ? next ?? "/partner/start"
          : role === "admin"
            ? "/admin"
            : "/account"
      );
      router.refresh();
    }

    void finish();
    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 shadow-lg sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy-900">
            Signing you in
          </h1>
          {error ? (
            <>
              <p className={`${errorCls} mt-4`} role="alert">
                {error}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/auth/login"
                  className="rounded-full bg-royal-600 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-royal-700"
                >
                  Back to sign in
                </Link>
                <Link
                  href="/"
                  className="text-center text-sm font-bold text-royal-600 hover:underline"
                >
                  Back to the homepage
                </Link>
              </div>
            </>
          ) : (
            <p className="mt-1 animate-pulse text-sm text-slate-500">{status}</p>
          )}
        </div>
      </div>
    </main>
  );
}
