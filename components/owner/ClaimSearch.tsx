"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Building2, CheckCircle2, MapPin, Search, Upload } from "lucide-react";
import type { Claim, Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";
import { api, apiForm, authHeaders } from "@/components/owner/session";
import { isSupabaseConfigured } from "@/lib/supabase";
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

const ROLES = [
  "Owner",
  "General Manager",
  "Front Office Manager",
  "Marketing Manager",
  "Other",
];

/**
 * Find a hotel to claim. Lists every unclaimed hotel the RoomFinder
 * team has added, with a search box (name or area). Claiming sends
 * the owner's details and proof of ownership to the admin queue; the
 * hotel is listed in the directory as not yet bookable until the
 * team has visited and approved it.
 *
 * Sign-in comes first: a signed-out owner is sent to
 * /auth/list-property (magic link by email) and brought back here.
 * A ?hotel=<slug> link preselects that hotel — the detail pages and
 * directory cards link here that way.
 */
function ClaimSearchInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hotelParam = searchParams.get("hotel") ?? "";
  const [data, setData] = useState<OwnerData | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [claimSlug, setClaimSlug] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [cacNumber, setCacNumber] = useState("");
  const [hotelContact, setHotelContact] = useState("");
  const [proof, setProof] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [proofFileName, setProofFileName] = useState("");
  const [proofFilePath, setProofFilePath] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [claimed, setClaimed] = useState<{ hotel: Hotel | null; hotelId: string | null } | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setError("The claim system needs the database connection and migration 002.");
      return;
    }
    let cancelled = false;
    api<OwnerData>("/api/owner")
      .then((loaded) => {
        if (!cancelled) setData(loaded);
      })
      .catch(async (e: unknown) => {
        if (cancelled) return;
        // Sign-in comes first: no session means back to the owner
        // sign-in, then straight back here (or to the preselected hotel).
        // But ONLY when there really is no session — a signed-in owner
        // whose token the server rejects (bad service key, missing
        // profile) must see the error here, not loop back to sign-in.
        if (e instanceof Error && e.message === "Sign in to continue.") {
          const headers = await authHeaders();
          if (!headers) {
            const next = `/partner/claim${hotelParam ? `?hotel=${encodeURIComponent(hotelParam)}` : ""}`;
            router.replace(`/auth/list-property?next=${encodeURIComponent(next)}`);
            return;
          }
        }
        setError(e instanceof Error ? e.message : "Could not load the hotels.");
      });
    return () => {
      cancelled = true;
    };
    // hotelParam is read once for the redirect target.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Preselect the hotel a detail page or directory card linked to.
  useEffect(() => {
    if (!data || !hotelParam) return;
    const hotel = data.unclaimed.find((h) => h.slug === hotelParam);
    if (hotel) {
      setClaimSlug(hotel.slug);
      setQuery(hotel.name);
    }
  }, [data, hotelParam]);

  const unclaimed = useMemo(() => {
    const list = data?.unclaimed ?? [];
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (h) =>
        h.name.toLowerCase().includes(q) || h.area.toLowerCase().includes(q)
    );
  }, [data, query]);

  async function handleProofFile(file: File | null) {
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const result = await apiForm<{ path: string }>("/api/claim-proof", form);
      setProofFilePath(result.path);
      setProofFileName(file.name);
    } catch (e: unknown) {
      setUploadError(
        e instanceof Error
          ? e.message
          : "Could not upload the file — paste a link to the document instead."
      );
      setProofFilePath("");
      setProofFileName("");
    } finally {
      setUploading(false);
    }
  }

  async function submitClaim(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    setBusy(true);
    try {
      const hotel = data?.unclaimed.find((h) => h.slug === claimSlug);
      const result = await api<{ hotelId?: string | null }>("/api/claims", {
        method: "POST",
        body: {
          kind: "existing",
          propertySlug: claimSlug,
          claimantName: name,
          claimantPhone: phone,
          claimantEmail: email,
          claimantRole: role,
          cacNumber,
          hotelContact,
          proofText: proof,
          proofUrl,
          proofFilePath,
        },
      });
      setClaimed({ hotel: hotel ?? null, hotelId: result.hotelId ?? null });
      setData((d) =>
        d ? { ...d, unclaimed: d.unclaimed.filter((h) => h.slug !== claimSlug) } : d
      );
      setClaimSlug("");
      setName("");
      setPhone("");
      setEmail("");
      setRole("");
      setCacNumber("");
      setHotelContact("");
      setProof("");
      setProofUrl("");
      setProofFileName("");
      setProofFilePath("");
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
          Claim sent{claimed.hotel ? ` for ${claimed.hotel.name}` : ""}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-emerald-800/80">
          Our team will check your proof, visit the hotel and meet you in
          person. Once they confirm the hotel is yours, it goes live for
          guests to book and you can edit it from your dashboard.
        </p>
        {claimed.hotelId && (
          <p className="mt-3 rounded-xl bg-white px-4 py-3 text-sm text-emerald-800">
            Your hotel&apos;s RoomFinder ID is{" "}
            <span className="font-mono font-bold">{claimed.hotelId}</span> —
            quote it when you contact us about this hotel.
          </p>
        )}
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
                    Tell us who you are and prove the hotel is yours. Our
                    team will visit and confirm it in person.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="claim-name" className={labelCls}>
                        Your full name *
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
                        Phone number *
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
                    <div>
                      <label htmlFor="claim-email" className={labelCls}>
                        Email address *
                      </label>
                      <input
                        id="claim-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={inputCls}
                        autoComplete="email"
                      />
                    </div>
                    <div>
                      <label htmlFor="claim-role" className={labelCls}>
                        Your role at the hotel *
                      </label>
                      <select
                        id="claim-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className={inputCls}
                      >
                        <option value="">Choose your role…</option>
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="claim-cac" className={labelCls}>
                        CAC / business registration number *
                      </label>
                      <input
                        id="claim-cac"
                        type="text"
                        value={cacNumber}
                        onChange={(e) => setCacNumber(e.target.value)}
                        placeholder="e.g. RC 1234567"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="claim-hotel-contact" className={labelCls}>
                        Hotel&apos;s official contact *
                      </label>
                      <input
                        id="claim-hotel-contact"
                        type="text"
                        value={hotelContact}
                        onChange={(e) => setHotelContact(e.target.value)}
                        placeholder="e.g. 0803 000 0000 or info@hotel.com"
                        className={inputCls}
                      />
                      <p className="mt-1 text-xs text-slate-500">
                        The phone or email our team uses to verify the hotel with you.
                      </p>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="claim-proof" className={labelCls}>
                      Proof — one document linking you to the hotel *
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
                    <span className={labelCls}>
                      The document itself — upload it, or paste a link *
                    </span>
                    <label
                      htmlFor="claim-proof-file"
                      className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-mist-300 bg-mist-50 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-royal-600 hover:text-royal-600"
                    >
                      <Upload className="h-4 w-4 shrink-0" aria-hidden />
                      {uploading
                        ? "Uploading…"
                        : proofFileName
                          ? `Uploaded: ${proofFileName}`
                          : "Upload a PDF, JPG or PNG (max 5 MB)"}
                      <input
                        id="claim-proof-file"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(e) => void handleProofFile(e.target.files?.[0] ?? null)}
                      />
                    </label>
                    {uploadError && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {uploadError}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="claim-proof-url" className={labelCls}>
                      Link to the document
                    </label>
                    <input
                      id="claim-proof-url"
                      type="url"
                      value={proofUrl}
                      onChange={(e) => setProofUrl(e.target.value)}
                      placeholder="https://…"
                      className={inputCls}
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      Upload the file above, or paste a link to it — one of the two is required.
                    </p>
                  </div>
                  {formError && (
                    <p className={errorCls} role="alert">
                      {formError}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={busy || uploading}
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

/** useSearchParams needs a Suspense boundary — the claim page wraps this. */
export function ClaimSearch() {
  return (
    <Suspense
      fallback={
        <div className="animate-pulse rounded-2xl border border-mist-200 bg-white p-6 shadow-sm">
          <div className="h-5 w-64 max-w-full rounded-full bg-mist-100" />
          <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-mist-100" />
        </div>
      }
    >
      <ClaimSearchInner />
    </Suspense>
  );
}
