"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { api, fetchMyRole } from "@/components/owner/session";
import {
  GoogleButton,
  OAUTH_NEXT_KEY,
  OAUTH_ROLE_KEY,
} from "@/components/auth/GoogleButton";
import { isValidEmail, isValidUsername, usernameError } from "@/lib/ownerAuth";

/**
 * The way in for hotel owners, kept as simple as possible:
 *
 * 1. Register — two fields only: username and email. RoomFinder
 *    sends a magic link to that email; the owner clicks it and lands
 *    on the two-option screen (/partner/start): edit an existing
 *    hotel, or register a new one. No password, no code to type in.
 * 2. A returning owner signs in with email only — same magic link,
 *    no password, no code.
 *
 * The magic link points at /auth/callback, which exchanges it for a
 * session and creates the profiles row server-side
 * (POST /api/me/ensure). The intended role ("hotel_owner") and the
 * return link (?next=, e.g. back to /partner/claim?hotel=…) are
 * stored in localStorage before the link is sent — the same pattern
 * the Google button uses — so the claim redirect survives the
 * round trip through the email inbox.
 *
 * A `?next=` parameter (set when the claim page sends a signed-out
 * owner here) is honoured after sign-in: the owner lands back on
 * that owner page — e.g. /partner/claim?hotel=eko-hotels-and-suites
 * — instead of /partner/start. Only /partner/… links are accepted.
 *
 * The username is for the profile only. Login always uses the real
 * email — there is no username sign-in and no internal-email mapping
 * (the old <username>@roomfinder.local scheme could not receive a
 * link, so it was removed).
 */

/** Where the owner lands after sign-in, from ?next= — /partner/… only. */
function safeNext(raw: string | null): string | null {
  return raw && raw.startsWith("/partner/") ? raw : null;
}

const inputCls =
  "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
const labelCls =
  "mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500";

/**
 * Create the profiles row for a new owner, SERVER-SIDE
 * (POST /api/me/ensure). The old browser-side insert failed silently
 * (RLS, or the username column migration 002 had not added yet) and
 * left the owner signed in with no profiles row — so every owner API
 * 401d with no clue why. This throws on failure so the caller can
 * show the error instead of landing the owner on a broken dashboard.
 */
async function ensureOwnerProfile(username: string | null): Promise<void> {
  const supabase = getBrowserSupabase();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Sign in to continue.");
  const response = await fetch("/api/me/ensure", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ role: "hotel_owner", username }),
  });
  let payload: { error?: unknown } = {};
  try {
    payload = (await response.json()) as typeof payload;
  } catch {
    payload = {};
  }
  if (!response.ok) {
    throw new Error(
      typeof payload.error === "string" && payload.error
        ? payload.error
        : "Your profile could not be created. Please try signing in again."
    );
  }
}

type SignedIn = "signed-out" | "customer" | "hotel_owner" | "admin" | "error";
type View = "register" | "signin" | "sent";

export function OwnerQuickSignup() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  // Keep the return link for the magic-link round trip: the owner
  // leaves for their inbox and comes back through /auth/callback,
  // which reads this key to land them where they started.
  useEffect(() => {
    if (!next) return;
    try {
      window.localStorage.setItem(OAUTH_NEXT_KEY, next);
    } catch {
      // Private browsing — the owner lands on /partner/start instead.
    }
  }, [next]);
  const [view, setView] = useState<View>("register");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  // The address the magic link went to, and which send it belongs to.
  const [sentEmail, setSentEmail] = useState("");
  const [sentMode, setSentMode] = useState<"register" | "signin">("register");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const [switching, setSwitching] = useState(false);
  const [switchError, setSwitchError] = useState("");
  // Start signed-out so the form renders immediately (and in the
  // server HTML); the effect below upgrades this when a session is
  // found — an owner is sent straight to the two-option screen, a
  // guest is offered the one-tap switch, an admin gets the queue link.
  const [signedIn, setSignedIn] = useState<SignedIn>("signed-out");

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

  // Resend cooldown countdown (Supabase also rate-limits link emails).
  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = setTimeout(() => setResendIn((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  // A verified owner who is already signed in goes straight to the
  // two-option screen — edit an existing hotel or register a new
  // one — or back to the page that sent them here (?next=).
  useEffect(() => {
    if (signedIn === "hotel_owner") router.replace(next ?? "/partner/start");
  }, [signedIn, router, next]);

  async function switchToOwner() {
    setSwitchError("");
    setSwitching(true);
    try {
      await api("/api/me", { method: "PATCH", body: { role: "hotel_owner" } });
      router.push(next ?? "/partner/start");
      router.refresh();
    } catch (e: unknown) {
      setSwitchError(e instanceof Error ? e.message : "Could not switch the account.");
    } finally {
      setSwitching(false);
    }
  }

  /**
   * Store the magic-link return details before the owner leaves for
   * their inbox: /auth/callback reads these to give the new profile
   * the owner role and to land the owner back where they started.
   */
  function storeMagicLinkReturn() {
    try {
      window.localStorage.setItem(OAUTH_ROLE_KEY, "hotel_owner");
      if (next) window.localStorage.setItem(OAUTH_NEXT_KEY, next);
    } catch {
      // Private browsing — the callback falls back to /partner/start.
    }
  }

  /** Send the magic link for a new registration or a returning sign-in.
   * Both go through signInWithOtp (passwordless): for a new owner it
   * creates the account (shouldCreateUser defaults to true) and the
   * username + role travel as user metadata; for a returning owner it
   * only sends the link (shouldCreateUser: false). signUp() cannot be
   * used here — this supabase-js version types it as password-only.
   */
  async function sendMagicLink(mode: "register" | "signin"): Promise<boolean> {
    const supabase = getBrowserSupabase();
    const address = email.trim().toLowerCase();
    const callbackUrl = `${window.location.origin}/auth/callback`;
    storeMagicLinkReturn();
    const { error: linkError } = await supabase.auth.signInWithOtp({
      email: address,
      options: {
        ...(mode === "register"
          ? { data: { username: username.trim().toLowerCase(), role: "hotel_owner" } }
          : { shouldCreateUser: false }),
        emailRedirectTo: callbackUrl,
      },
    });
    if (linkError) {
      const message = linkError.message.toLowerCase();
      if (
        mode === "signin" &&
        (message.includes("not found") ||
          message.includes("no user") ||
          message.includes("unable to validate"))
      ) {
        setError(
          "No owner account with that email yet — create one below, it takes a minute."
        );
        setView("register");
      } else {
        setError(linkError.message);
      }
      return false;
    }
    if (mode === "register") {
      // Email confirmation is switched off: sending the link also
      // signs the owner straight in — check for a live session. If
      // there is one, finish the profile here; if the profile cannot
      // be created, say so instead of landing on a dashboard whose
      // owner pages would all fail.
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session?.user) {
        try {
          await ensureOwnerProfile(username.trim().toLowerCase());
        } catch (e: unknown) {
          setError(
            e instanceof Error
              ? e.message
              : "Your profile could not be created. Please try signing in again."
          );
          return false;
        }
        setSignedIn("hotel_owner");
        return true;
      }
    }
    setSentEmail(address);
    setSentMode(mode);
    setResendIn(60);
    setView("sent");
    return true;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!isSupabaseConfigured()) {
      setError("Sign-in is not connected yet. Please try again later.");
      return;
    }
    if (!isValidUsername(username)) {
      setError(usernameError(username));
      return;
    }
    if (!isValidEmail(email)) {
      setError("Enter a valid email address — the sign-in link goes there.");
      return;
    }
    setBusy(true);
    try {
      await sendMagicLink("register");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleSignin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!isSupabaseConfigured()) {
      setError("Sign-in is not connected yet. Please try again later.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    try {
      await sendMagicLink("signin");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleResend = async () => {
    if (resendIn > 0) return;
    setError("");
    setInfo("");
    setBusy(true);
    try {
      await sendMagicLink(sentMode);
      setInfo(`A new sign-in link is on its way to ${sentEmail}.`);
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

  if (view === "sent") {
    return (
      <div className="mt-6 space-y-4 text-center">
        <p className="text-base font-bold text-navy-900">Check your email</p>
        <p className="text-sm leading-relaxed text-slate-500">
          We sent a sign-in link to{" "}
          <span className="font-bold text-navy-900">{sentEmail}</span>.
          Click the link and you will land straight on your hotels — no
          password, no code to type in. The link expires after a short
          time, and if it does not arrive, check your spam folder.
        </p>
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
          type="button"
          onClick={handleResend}
          disabled={busy || resendIn > 0}
          className="w-full rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy
            ? "Please wait…"
            : resendIn > 0
              ? `Send the link again in ${resendIn}s`
              : "Send the link again"}
        </button>
        <p className="text-sm text-slate-500">
          Wrong email?{" "}
          <button
            type="button"
            onClick={() => {
              setView(sentMode === "register" ? "register" : "signin");
              setError("");
              setInfo("");
            }}
            className="font-bold text-royal-600 hover:underline"
          >
            Go back
          </button>
        </p>
      </div>
    );
  }

  if (view === "signin") {
    return (
      <div className="mt-6 space-y-4">
        <GoogleButton role="hotel_owner" />
        <div className="flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-mist-200" />
          <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
            or with email
          </span>
          <span className="h-px flex-1 bg-mist-200" />
        </div>
        <form onSubmit={handleSignin} className="space-y-4" noValidate>
        <div>
          <label htmlFor="owner-email" className={labelCls}>
            Email address
          </label>
          <input
            id="owner-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputCls}
            autoComplete="email"
          />
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            No password needed — we send a sign-in link to this email and
            clicking it signs you in.
          </p>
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
          {busy ? "Please wait…" : "Email me a sign-in link"}
        </button>
        <p className="text-center text-sm text-slate-500">
          New here?{" "}
          <button
            type="button"
            onClick={() => {
              setView("register");
              setError("");
              setInfo("");
            }}
            className="font-bold text-royal-600 hover:underline"
          >
            Create an owner account
          </button>
        </p>
        <p className="text-center text-sm text-slate-500">
          Prefer a password?{" "}
          <Link href="/auth/login" className="font-bold text-royal-600 hover:underline">
            Sign in with password
          </Link>
        </p>
        </form>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <GoogleButton role="hotel_owner" />
      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-mist-200" />
        <span className="text-xs font-bold uppercase tracking-wide text-slate-400">
          or with email
        </span>
        <span className="h-px flex-1 bg-mist-200" />
      </div>
      <form onSubmit={handleRegister} className="space-y-4" noValidate>
      <div>
        <label htmlFor="owner-username" className={labelCls}>
          Username
        </label>
        <input
          id="owner-username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="e.g. adaezehotels"
          className={inputCls}
          autoComplete="username"
        />
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          3–30 characters, letters, numbers, dots, underscores and hyphens.
        </p>
      </div>
      <div>
        <label htmlFor="owner-email" className={labelCls}>
          Email address
        </label>
        <input
          id="owner-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputCls}
          autoComplete="email"
        />
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
          Any email address works. We send a sign-in link here — click it
          and you are in, no password needed.
        </p>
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
        {busy ? "Please wait…" : "Email me a sign-in link"}
      </button>
      <p className="text-center text-sm text-slate-500">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => {
            setView("signin");
            setError("");
            setInfo("");
          }}
          className="font-bold text-royal-600 hover:underline"
        >
          Sign in with email
        </button>
      </p>
      </form>
    </div>
  );
}
