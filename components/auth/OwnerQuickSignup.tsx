"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { api, fetchMyRole } from "@/components/owner/session";
import { resolveOwnerIdentifier } from "@/lib/ownerAuth";

/**
 * The short way in for hotel owners: one field for an email address
 * OR a username, plus a password — nothing else. No full name, no
 * phone; those come later, when the owner claims or lists a hotel.
 *
 * On success the account is created with role "hotel_owner", the
 * owner is signed in, and they land directly on the properties-to-
 * claim list (/partner/claim). A signed-in owner who opens this page
 * is sent straight there too.
 */

const inputCls =
  "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
const labelCls =
  "mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500";

/** Create the profiles row for a new owner. Never blocks the flow. */
async function ensureOwnerProfile(
  userId: string,
  username: string | null
): Promise<void> {
  try {
    const supabase = getBrowserSupabase();
    const { data } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", userId)
      .maybeSingle();
    if (data) return;
    const { error } = await supabase.from("profiles").insert({
      id: userId,
      username,
      role: "hotel_owner",
    });
    if (error) {
      // The username column arrives with migration 002 — if it has
      // not run yet, retry without it so the role is still recorded.
      await supabase.from("profiles").insert({
        id: userId,
        role: "hotel_owner",
      });
    }
  } catch {
    // Profile creation must never block sign-in.
  }
}

export function OwnerQuickSignup() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [switchError, setSwitchError] = useState("");
  // Start signed-out so the form renders immediately (and in the
  // server HTML); the effect below upgrades this when a session is
  // found — an owner is sent straight to the claim list, a guest is
  // offered the one-tap switch, an admin gets the queue link.
  const [signedIn, setSignedIn] = useState<
    "signed-out" | "customer" | "hotel_owner" | "admin" | "error"
  >("signed-out");

  useEffect(() => {
    let cancelled = false;
    fetchMyRole()
      .then((me) => {
        if (cancelled) return;
        if (!me) setSignedIn("signed-out");
        else if (me.role === "hotel_owner") setSignedIn("hotel_owner");
        else if (me.role === "admin") setSignedIn("admin");
        else setSignedIn("customer");
      })
      .catch(() => {
        if (!cancelled) setSignedIn("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // An owner who is already signed in goes straight to the list.
  useEffect(() => {
    if (signedIn === "hotel_owner") router.replace("/partner/claim");
  }, [signedIn, router]);

  async function switchToOwner() {
    setSwitchError("");
    setSwitching(true);
    try {
      await api("/api/me", { method: "PATCH", body: { role: "hotel_owner" } });
      router.push("/partner/claim");
      router.refresh();
    } catch (e: unknown) {
      setSwitchError(e instanceof Error ? e.message : "Could not switch the account.");
    } finally {
      setSwitching(false);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!isSupabaseConfigured()) {
      setError("Sign-in is not connected yet. Please try again later.");
      return;
    }
    const resolved = resolveOwnerIdentifier(identifier);
    if ("error" in resolved) {
      setError(resolved.error);
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      const supabase = getBrowserSupabase();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: resolved.authEmail,
        password,
        options: {
          data: { username: resolved.username, role: "hotel_owner" },
        },
      });
      if (signUpError) {
        const message = signUpError.message.toLowerCase();
        if (message.includes("already registered") || message.includes("already exists")) {
          setError(
            resolved.kind === "username"
              ? "That username is already taken — pick another one, or sign in instead."
              : "That email already has an account — sign in instead."
          );
        } else {
          setError(signUpError.message);
        }
        return;
      }
      if (data.session?.user) {
        await ensureOwnerProfile(data.session.user.id, resolved.username);
        router.push("/partner/claim");
        router.refresh();
      } else {
        // Email confirmation is switched on: no session until the
        // confirmation link is clicked.
        if (resolved.kind === "username") {
          setInfo(
            "Your username account was created, but email confirmation is switched on and no confirmation link can reach a username account. Sign up with a real email address instead, or ask the RoomFinder team to switch email confirmation off."
          );
        } else {
          setInfo(
            "Account created — check your email for the confirmation link, then sign in."
          );
        }
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (signedIn === "hotel_owner") {
    return (
      <div className="mt-6 animate-pulse space-y-4" aria-busy="true">
        <div className="h-11 rounded-xl bg-mist-100" />
        <div className="h-11 rounded-xl bg-mist-100" />
        <div className="h-12 rounded-full bg-mist-100" />
      </div>
    );
  }

  if (signedIn === "admin") {
    return (
      <div className="mt-6 rounded-2xl border border-mist-200 bg-mist-50 p-5 text-center">
        <p className="text-sm font-bold text-navy-900">You are signed in as an admin</p>
        <p className="mt-1 text-sm text-slate-500">
          Hotel claims and verification live in the admin queue.
        </p>
        <Link
          href="/admin/claims"
          className="mt-4 inline-block rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
        >
          Open the verification queue
        </Link>
      </div>
    );
  }

  if (signedIn === "customer") {
    return (
      <div className="mt-6 rounded-2xl border border-mist-200 bg-mist-50 p-5 text-center">
        <p className="text-sm font-bold text-navy-900">This is a guest account</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          Your account books stays. To claim or list a hotel, switch it to
          a hotel owner account — it takes one tap and you keep the same
          email and password.
        </p>
        {switchError && (
          <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600" role="alert">
            {switchError}
          </p>
        )}
        <button
          type="button"
          onClick={switchToOwner}
          disabled={switching}
          className="mt-4 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {switching ? "Switching…" : "Switch to a hotel owner account"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
      <div>
        <label htmlFor="owner-identifier" className={labelCls}>
          Email or username
        </label>
        <input
          id="owner-identifier"
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="you@example.com or your username"
          className={inputCls}
          autoComplete="username"
        />
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          Any email address works, or pick a username (3–30 characters).
          No full name or phone needed now — those come later.
        </p>
      </div>
      <div>
        <label htmlFor="owner-password" className={labelCls}>
          Password
        </label>
        <input
          id="owner-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 6 characters"
          className={inputCls}
          autoComplete="new-password"
        />
      </div>
      {error && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
      {info && (
        <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700" role="status">
          {info}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Please wait…" : "Create my owner account"}
      </button>
      <p className="text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link href="/auth/login" className="font-bold text-royal-600 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
