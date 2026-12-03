"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Building2, CheckCircle2, MapPin, Search } from "lucide-react";
import type { Claim, Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";
import { api } from "@/components/owner/session";
import { StatusPill } from "@/components/claims/StatusPill";
import {
  EmptyState,
  errorCls,
  inputCls,
  labelCls,
} from "@/components/dashboard/ui";

interface OwnerData {
  properties: Hotel[];
  claims: Claim[];
  unclaimed: Hotel[];
}

/**
 * Find a hotel to claim. Lists every unclaimed hotel the RoomFinder
 * team has added, with a search box (name or area). Claiming sends
 * the owner's name, phone and one proof document to the admin queue;
 * the hotel stays hidden from guests until the team has visited and
 * approved it.
 */
export function ClaimSearch() {
  const [data, setData] = useState<OwnerData | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [claimSlug, setClaimSlug] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [proof, setProof] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [claimed, setClaimed] = useState<Hotel | null>(null);

  useEffect(() => {
    let cancelled = false;
    api<OwnerData>("/api/owner")
      .then((loaded) => {
        if (!cancelled) setData(loaded);
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Could not load the hotels.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const unclaimed = useMemo(() => {
    const list = data?.unclaimed ?? [];
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (h) =>
        h.name.toLowerCase().includes(q) || h.area.toLowerCase().includes(q)
    );
  }, [data, query]);

  async function submitClaim(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    setBusy(true);
    try {
      const hotel = data?.unclaimed.find((h) => h.slug === claimSlug);
      await api("/api/claims", {
        method: "POST",
        body: {
          kind: "existing",
          propertySlug: claimSlug,
          claimantName: name,
          claimantPhone: phone,
          proofText: proof,
          proofUrl,
        },
      });
      setClaimed(hotel ?? null);
      setData((d) =>
        d ? { ...d, unclaimed: d.unclaimed.filter((h) => h.slug !== claimSlug) } : d
      );
      setClaimSlug("");
      setName("");
      setPhone("");
      setProof("");
      setProofUrl("");
    } catch (e: unknown) {
      setFormError(e instanceof Error ? e.message : "Could not send the claim.");
    } finally {
      setBusy(false);
    }
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-mist-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
        <p className="mt-2 text-sm text-slate-500">
          The claim system needs the database connection and migration 002.
          Ask the admin to set it up, then try again.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="animate-pulse rounded-2xl border border-mist-200 bg-white p-6 shadow-sm">
        <div className="h-5 w-64 max-w-full rounded-full bg-mist-100" />
        <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-mist-100" />
      </div>
    );
  }

  if (claimed) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
        <p className="flex items-center gap-2 text-base font-bold text-emerald-800">
          <CheckCircle2 className="h-5 w-5" aria-hidden />
          Claim sent for {claimed.name}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-emerald-800/80">
          Our team will check your proof, visit the hotel and meet you in
          person. Once they confirm the hotel is yours, it goes live for
          guests and you can edit it from your dashboard.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setClaimed(null)}
            className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
          >
            Claim another hotel
          </button>
          <Link
            href="/partner"
            className="rounded-full border-2 border-navy-900 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            Back to my properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by hotel name or area — e.g. Lekki"
          className={`${inputCls} pl-10`}
          aria-label="Search unclaimed hotels"
        />
      </div>

      {unclaimed.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={Search}
            title="No hotels waiting to be claimed"
            body="There are no unclaimed hotels on RoomFinder right now. If your hotel is not listed yet, list it as new instead."
          />
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {unclaimed.map((hotel) => (
            <li
              key={hotel.slug}
              className="rounded-2xl border border-mist-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 text-base font-bold text-navy-900">
                    <Building2 className="h-4 w-4 text-royal-600" aria-hidden />
                    {hotel.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
                    {hotel.area}, {hotel.city} · {hotel.type} ·{" "}
                    {formatNaira(hotel.pricePerNight)}/night
                  </p>
                </div>
                <StatusPill status="unclaimed" />
              </div>

              {claimSlug === hotel.slug ? (
                <form onSubmit={submitClaim} className="mt-4 space-y-3 border-t border-mist-100 pt-4" noValidate>
                  <p className="text-sm text-slate-600">
                    Tell us who you are and your proof that this hotel is
                    yours. Our team will visit and confirm it in person.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="claim-name" className={labelCls}>
                        Your full name
                      </label>
                      <input
                        id="claim-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Adaeze Okafor"
                        className={inputCls}
                        autoComplete="name"
                      />
                    </div>
                    <div>
                      <label htmlFor="claim-phone" className={labelCls}>
                        Phone number
                      </label>
                      <input
                        id="claim-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0803 123 4567"
                        className={inputCls}
                        autoComplete="tel"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="claim-proof" className={labelCls}>
                      Proof — one document linking you to the hotel
                    </label>
                    <input
                      id="claim-proof"
                      type="text"
                      value={proof}
                      onChange={(e) => setProof(e.target.value)}
                      placeholder="e.g. CAC certificate, RC 1234567 — or a utility bill in my name"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="claim-proof-url" className={labelCls}>
                      Link to the document (optional)
                    </label>
                    <input
                      id="claim-proof-url"
                      type="url"
                      value={proofUrl}
                      onChange={(e) => setProofUrl(e.target.value)}
                      placeholder="https://…"
                      className={inputCls}
                    />
                  </div>
                  {formError && (
                    <p className={errorCls} role="alert">
                      {formError}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={busy}
                      className="rounded-full bg-royal-600 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {busy ? "Sending…" : "Send claim"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setClaimSlug("")}
                      className="rounded-full border-2 border-mist-300 px-5 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:border-navy-900 hover:text-navy-900"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setClaimSlug(hotel.slug);
                    setFormError("");
                  }}
                  className="mt-3 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
                >
                  Claim this hotel
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
