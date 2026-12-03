"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";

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

async function ensureProfile(userId: string, fullName: string): Promise<void> {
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
        role: "customer",
      });
    }
  } catch {
    // Profile creation must never block sign-in.
  }
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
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
          await ensureProfile(data.session.user.id, fullName.trim());
          router.push("/account");
          router.refresh();
        } else {
          // Email confirmation is on: no session until the link is clicked.
          setInfo(
            "Account created — check your email for the confirmation link, then sign in."
          );
        }
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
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
        }
        router.push("/account");
        router.refresh();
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
          Email address
        </label>
        <input
          id="auth-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={inputCls}
          autoComplete="email"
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
