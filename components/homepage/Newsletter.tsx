"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Please enter a valid email address, e.g. you@example.com.");
      return;
    }
    setError("");
    // Demo only: no email is sent or stored anywhere.
    setSubscribed(true);
  };

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-royal-600 px-6 py-12 text-center shadow-lg sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-navy-900/20"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Mail className="h-6 w-6" aria-hidden />
            </span>
            <h2
              id="newsletter-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Get the best stays in your inbox
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-white/85">
              One email a week: new hotels, weekend deals and travel guides
              for Nigeria. No spam, unsubscribe anytime.
            </p>

            {subscribed ? (
              <p
                role="status"
                className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-navy-900"
              >
                <CheckCircle2 className="h-5 w-5 text-green-600" aria-hidden />
                You&apos;re on the list — welcome to RoomFinder!
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mx-auto mt-6 max-w-md">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full flex-1 rounded-full border border-white/30 bg-white px-5 py-3.5 text-sm font-medium text-navy-900 outline-none placeholder:text-slate-400 focus:border-white"
                  />
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-navy-950"
                  >
                    <Send className="h-4 w-4" aria-hidden />
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-3 text-sm font-medium text-gold-100">
                    {error}
                  </p>
                )}
                <p className="mt-3 text-xs text-white/70">
                  Demo form — your email is not sent or stored anywhere.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
