"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { api, fetchMyRole } from "@/components/owner/session";
import { GoogleButton, OAUTH_NEXT_KEY } from "@/components/auth/GoogleButton";
import { isValidEmail, isValidUsername, usernameError } from "@/lib/ownerAuth";

/**
 * The way in for hotel owners, kept as simple as possible:
 *
 * 1. Register — three fields only: username, email, password.
 * 2. RoomFinder sends a 6-digit code to that email; the owner types
 *    it in here. (Supabase Auth email OTP: signUp then verifyOtp
 *    type "signup". The code only arrives if the project's "Confirm
 *    signup" email template includes the 6-digit token
 *    {{ .Token }} — with the default link-only template the owner
 *    gets a link instead of a code.)
 * 3. Once verified, the owner lands on the two-option screen
 *    (/partner/start): edit an existing hotel, or register a new one.
 *
 * A returning owner can also sign in with email only — no password:
 * "Already have an account? Sign in with email" sends a 6-digit code
 * (signInWithOtp, then verifyOtp type "email"; the "Magic Link"
 * template must likewise include {{ .Token }}). The email+password
 * sign-in at /auth/login stays as a fallback.
 *
 * The username is for the profile only. Login and verification
 * always use the real email — there is no username sign-in and no
 * internal-email mapping (the old <username>@roomfinder.local scheme
 * could not receive a code, so it was removed).
 *
 * A `?next=` parameter (set when the claim page sends a signed-out
 * owner here) is honoured after sign-in: the owner lands back on
 * that owner page — e.g. /partner/claim?hotel=eko-hotels-and-suites
 * — instead of /partner/start. Only /partner/… links are accepted,
 * and the Google path carries it through localStorage, read by
 * /auth/callback.
 */

/** Where the owner lands after sign-in, from ?next= — /partner/… only. */
function safeNext(raw: string | null): string | null {
  return raw && raw.startsWith("/partner/") ? raw : null;
}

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

type SignedIn = "signed-out" | "customer" | "hotel_owner" | "admin" | "error";
type View = "register" | "passwordless" | "code";

export function OwnerQuickSignup() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  // Keep the return link for the Google path, which leaves the page.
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
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  // The address the code went to, and which OTP flow it belongs to:
  // "signup" for a new registration, "email" for passwordless sign-in.
  const [pendingEmail, setPendingEmail] = useState("");
  const [otpType, setOtpType] = useState<"signup" | "email">("signup");
  const [codePurpose, setCodePurpose] = useState<"register" | "passwordless">(
    "register"
  );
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

  // Resend cooldown countdown (Supabase also rate-limits code emails).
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

  /** After a code is verified: finish the profile, then land by role. */
  async function finishVerifiedSignIn(userId: string, name: string | null) {
    if (codePurpose === "register") {
      await ensureOwnerProfile(userId, name);
    }
    const me = await fetchMyRole();
    if (me?.role === "hotel_owner") setSignedIn("hotel_owner");
    else if (me?.role === "admin") setSignedIn("admin");
    else if (me) setSignedIn("customer");
    else setSignedIn("error");
    router.refresh();
  }

  function startCodeStep(
    address: string,
    type: "signup" | "email",
    purpose: "register" | "passwordless"
  ) {
    setPendingEmail(address);
    setOtpType(type);
    setCodePurpose(purpose);
    setCode("");
    setError("");
    setInfo(`We sent a 6-digit code to ${address}. Enter it below.`);
    setResendIn(60);
    setView("code");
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
      setError("Enter a valid email address — the verification code goes there.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      const supabase = getBrowserSupabase();
      const address = email.trim().toLowerCase();
      const name = username.trim().toLowerCase();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: address,
        password,
        options: {
          data: { username: name, role: "hotel_owner" },
        },
      });
      if (signUpError) {
        const message = signUpError.message.toLowerCase();
        if (message.includes("already registered") || message.includes("already exists")) {
          setError(
            "That email already has an account — sign in with a code instead."
          );
          setView("passwordless");
        } else {
          setError(signUpError.message);
        }
        return;
      }
      if (data.session?.user) {
        // Email confirmation is switched off: already signed in, no
        // code needed — straight to the two-option screen.
        await ensureOwnerProfile(data.session.user.id, name);
        setSignedIn("hotel_owner");
      } else {
        // Confirmation is on: the code is in the email just sent.
        startCodeStep(address, "signup", "register");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handlePasswordless = async (e: React.FormEvent) => {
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
      const supabase = getBrowserSupabase();
      const address = email.trim().toLowerCase();
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: address,
        options: { shouldCreateUser: false },
      });
      if (otpError) {
        const message = otpError.message.toLowerCase();
        if (
          message.includes("not found") ||
          message.includes("no user") ||
          message.includes("unable to validate")
        ) {
          setError(
            "No owner account with that email yet — create one below, it takes a minute."
          );
          setView("register");
        } else {
          setError(otpError.message);
        }
        return;
      }
      startCodeStep(address, "email", "passwordless");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    const token = code.trim();
    if (!/^\d{6}$/.test(token)) {
      setError("Enter the 6-digit code from your email.");
      return;
    }
    setBusy(true);
    try {
      const supabase = getBrowserSupabase();
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email: pendingEmail,
        token,
        type: otpType,
      });
      if (verifyError) {
        const message = verifyError.message.toLowerCase();
        if (message.includes("expired") || message.includes("invalid")) {
          setError("That code did not work — it may have expired. Ask for a new one below.");
        } else {
          setError(verifyError.message);
        }
        return;
      }
      if (data.session?.user) {
        const name =
          codePurpose === "register" ? username.trim().toLowerCase() : null;
        await finishVerifiedSignIn(data.session.user.id, name);
      } else {
        setError("Verification did not sign you in. Ask for a new code and try again.");
      }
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
      const supabase = getBrowserSupabase();
      if (otpType === "signup") {
        const { error } = await supabase.auth.resend({
          type: "signup",
          email: pendingEmail,
        });
        if (error) {
          setError(error.message);
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithOtp({
          email: pendingEmail,
          options: { shouldCreateUser: false },
        });
        if (error) {
          setError(error.message);
          return;
        }
      }
      setInfo(`A new code is on its way to ${pendingEmail}.`);
      setResendIn(60);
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

  if (view === "code") {
    return (
      <form onSubmit={handleCode} className="mt-6 space-y-4" noValidate>
        <div>
          <label htmlFor="owner-code" className={labelCls}>
            Verification code
          </label>
          <input
            id="owner-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="6-digit code"
            className="w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-center text-lg font-bold tracking-[0.5em] text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600"
          />
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            Sent to {pendingEmail}. The code expires after a short time — if
            it does not arrive, check your spam folder.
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
          {busy ? "Please wait…" : "Verify my email"}
        </button>
        <p className="text-center text-sm text-slate-500">
          No code yet?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={busy || resendIn > 0}
            className="font-bold text-royal-600 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
          >
            {resendIn > 0 ? `Resend code in ${resendIn}s` : "Send a new code"}
          </button>
        </p>
        <p className="text-center text-sm text-slate-500">
          Wrong email?{" "}
          <button
            type="button"
            onClick={() => {
              setView(codePurpose === "register" ? "register" : "passwordless");
              setError("");
              setInfo("");
            }}
            className="font-bold text-royal-600 hover:underline"
          >
            Go back
          </button>
        </p>
      </form>
    );
  }

  if (view === "passwordless") {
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
        <form onSubmit={handlePasswordless} className="space-y-4" noValidate>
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
            No password needed — we send a 6-digit code to this email and
            that signs you in.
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
          {busy ? "Please wait…" : "Send me a sign-in code"}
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
          Any email address works. We send a verification code here.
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
        <button
          type="button"
          onClick={() => {
            setView("passwordless");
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
