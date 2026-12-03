"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { resolveOwnerIdentifier } from "@/lib/ownerAuth";
import { cn } from "@/lib/utils";

/**
 * Sign-in / sign-up form (email + password, Supabase Auth).
 *
 * On sign-up a matching profiles row is created (id = auth user id,
 * role "customer"); on sign-in a missing profile row is created the
 * same way, so the account dashboard always has a profile. Profile
 * creation never blocks the flow — if it fails, the user is still
 * signed in.
 */

const inputCls =
  "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
const labelCls =
  "mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500";

async function ensureProfile(
  userId: string,
  fullName: string,
  role: "customer" | "hotel_owner" = "customer"
): Promise<void> {
  try {
    const supabase = getBrowserSupabase();
    const { data } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", userId)
      .maybeSingle();
    if (!data) {
      await supabase.from("profiles").insert({
        id: userId,
        full_name: fullName || null,
        role,
      });
    }
  } catch {
    // Profile creation must never block sign-in.
  }
}

/** The role on a user's profiles row, for the post-sign-in landing page. */
async function roleForUser(userId: string): Promise<string | null> {
  try {
    const supabase = getBrowserSupabase();
    const { data } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();
    return (data as { role?: string } | null)?.role ?? null;
  } catch {
    return null;
  }
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<"customer" | "hotel_owner">(
    "customer"
  );
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!isSupabaseConfigured()) {
      setError("Sign-in is not connected yet. Please try again later.");
      return;
    }
    let emailForAuth = email.trim();
    if (mode === "login") {
      // A username registered through the short owner form signs in
      // with the same field — it maps to the internal email.
      const resolved = resolveOwnerIdentifier(email);
      if ("error" in resolved) {
        setError(resolved.error);
        return;
      }
      emailForAuth = resolved.authEmail;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (mode === "signup" && !fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    setBusy(true);
    try {
      const supabase = getBrowserSupabase();
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() } },
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        if (data.session?.user) {
          await ensureProfile(data.session.user.id, fullName.trim(), accountType);
          router.push(accountType === "hotel_owner" ? "/partner" : "/account");
          router.refresh();
        } else {
          // Email confirmation is on: no session until the link is clicked.
          setInfo(
            "Account created — check your email for the confirmation link, then sign in."
          );
        }
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: emailForAuth,
          password,
        });
        if (signInError) {
          setError(signInError.message);
          return;
        }
        if (data.user) {
          const meta = data.user.user_metadata as Record<string, unknown> | undefined;
          const name =
            typeof meta?.full_name === "string" ? meta.full_name : "";
          await ensureProfile(data.user.id, name);
          const role = await roleForUser(data.user.id);
          router.push(
            role === "hotel_owner" ? "/partner" : role === "admin" ? "/admin" : "/account"
          );
          router.refresh();
        }
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
      {mode === "signup" && (
        <div>
          <span className={labelCls}>I am joining as</span>
          <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
            <button
              type="button"
              role="radio"
              aria-checked={accountType === "customer"}
              onClick={() => setAccountType("customer")}
              className={cn(
                "rounded-2xl border-2 p-3 text-left transition-colors",
                accountType === "customer"
                  ? "border-royal-600 bg-royal-50"
                  : "border-mist-300 bg-white hover:border-royal-600/50"
              )}
            >
              <span className="block text-sm font-bold text-navy-900">Guest</span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                I want to find and book stays.
              </span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={accountType === "hotel_owner"}
              onClick={() => setAccountType("hotel_owner")}
              className={cn(
                "rounded-2xl border-2 p-3 text-left transition-colors",
                accountType === "hotel_owner"
                  ? "border-royal-600 bg-royal-50"
                  : "border-mist-300 bg-white hover:border-royal-600/50"
              )}
            >
              <span className="block text-sm font-bold text-navy-900">Hotel owner</span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                I want to list my hotel and get bookings.
              </span>
            </button>
          </div>
          {accountType === "hotel_owner" && (
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              After you sign up, claim your hotel or list it as new. Our team
              visits and verifies every hotel in person before guests can see
              or book it.
            </p>
          )}
        </div>
      )}
      {mode === "signup" && (
        <div>
          <label htmlFor="auth-name" className={labelCls}>
            Full name
          </label>
          <input
            id="auth-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Adaeze Okafor"
            className={inputCls}
            autoComplete="name"
          />
        </div>
      )}
      <div>
        <label htmlFor="auth-email" className={labelCls}>
          {mode === "login" ? "Email or username" : "Email address"}
        </label>
        <input
          id="auth-email"
          type={mode === "login" ? "text" : "email"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={mode === "login" ? "you@example.com or your username" : "you@example.com"}
          className={inputCls}
          autoComplete={mode === "login" ? "username" : "email"}
        />
      </div>
      <div>
        <label htmlFor="auth-password" className={labelCls}>
          Password
        </label>
        <input
          id="auth-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={mode === "signup" ? "At least 6 characters" : "Your password"}
          className={inputCls}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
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
        {busy
          ? "Please wait…"
          : mode === "signup"
            ? "Create account"
            : "Sign in"}
      </button>
    </form>
  );
}
