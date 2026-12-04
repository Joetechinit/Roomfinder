"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ClipboardList, ShieldCheck, XCircle } from "lucide-react";
import { lagosAreas } from "@/data/hotels";
import type { Claim, Hotel } from "@/types";
import { api, fetchMyRole } from "@/components/owner/session";
import { StatusPill } from "@/components/claims/StatusPill";
import {
  EmptyState,
  errorCls,
  inputCls,
  labelCls,
} from "@/components/dashboard/ui";
import { cn, formatDateShort } from "@/lib/utils";

const PROPERTY_TYPES = ["Luxury", "Budget", "Resort", "Boutique", "Apartment"];

type Filter = "all" | "pending" | "verifying" | "approved" | "rejected";

/**
 * The admin verification queue. Every claim with the property, the
 * claimant, their contact and proof — plus the three actions: mark
 * the visit done, approve (hotel goes live), reject. Below it, all
 * properties in any status, so the admin can mark any hotel verified
 * from the team's own findings without waiting for a claim. At the
 * bottom, the form to add a real hotel — as unclaimed, or verified
 * immediately when the team already visited it.
 */
export function AdminClaims() {
  const [roleState, setRoleState] = useState<"loading" | "admin" | "denied" | "signed-out">(
    "loading"
  );
  const [claims, setClaims] = useState<Claim[]>([]);
  const [properties, setProperties] = useState<Hotel[]>([]);
  const [propertiesError, setPropertiesError] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  // Add-hotel form.
  const [hotelName, setHotelName] = useState("");
  const [hotelType, setHotelType] = useState("Boutique");
  const [hotelArea, setHotelArea] = useState("");
  const [hotelAddress, setHotelAddress] = useState("");
  const [hotelStars, setHotelStars] = useState(4);
  const [hotelPrice, setHotelPrice] = useState("");
  const [hotelDescription, setHotelDescription] = useState("");
  const [hotelVerified, setHotelVerified] = useState(false);
  const [addError, setAddError] = useState("");
  const [addBusy, setAddBusy] = useState(false);

  async function loadClaims() {
    try {
      const result = await api<{ claims: Claim[] }>("/api/claims");
      setClaims(result.claims);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not load the claims.");
    }
  }

  async function loadProperties() {
    try {
      const result = await api<{ properties: Hotel[] }>("/api/properties?list=all");
      setProperties(result.properties);
    } catch (e: unknown) {
      setPropertiesError(e instanceof Error ? e.message : "Could not load the properties.");
    }
  }

  useEffect(() => {
    let cancelled = false;
    fetchMyRole()
      .then((me) => {
        if (cancelled) return;
        if (!me) {
          setRoleState("signed-out");
          return;
        }
        if (me.role !== "admin") {
          setRoleState("denied");
          return;
        }
        setRoleState("admin");
        void loadClaims();
        void loadProperties();
      })
      .catch(() => {
        if (!cancelled) setRoleState("denied");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function act(claim: Claim, action: "visit" | "approve" | "reject") {
    setError("");
    setNotice("");
    setBusyId(claim.id);
    try {
      await api(`/api/claims/${claim.id}`, {
        method: "PATCH",
        body: { action, notes: notes[claim.id] ?? "" },
      });
      setNotice(
        action === "approve"
          ? `${claim.propertyName} is now verified and live for guests.`
          : action === "visit"
            ? `${claim.propertyName} marked as verifying — visit in progress.`
            : `Claim for ${claim.propertyName} rejected.`
      );
      await loadClaims();
      await loadProperties();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not update the claim.");
    } finally {
      setBusyId(null);
    }
  }

  /** Mark any property verified from the team's own findings — no claim needed. */
  async function markVerified(property: Hotel) {
    setError("");
    setNotice("");
    setBusyId(property.slug);
    try {
      await api("/api/properties", {
        method: "PATCH",
        body: { slug: property.slug, action: "verify" },
      });
      setNotice(`${property.name} is now verified and live for guests.`);
      await loadProperties();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not mark the hotel verified.");
    } finally {
      setBusyId(null);
    }
  }

  async function addHotel(e: React.FormEvent) {
    e.preventDefault();
    setAddError("");
    setNotice("");
    setAddBusy(true);
    try {
      await api("/api/properties", {
        method: "POST",
        body: {
          verified: hotelVerified,
          hotel: {
            name: hotelName,
            propertyType: hotelType,
            area: hotelArea,
            address: hotelAddress,
            stars: hotelStars,
            pricePerNight: Number(hotelPrice),
            description: hotelDescription,
            facilities: [],
            image: "",
          },
        },
      });
      setNotice(
        hotelVerified
          ? `${hotelName} added and verified — it is live for guests now.`
          : `${hotelName} added as unclaimed — its owner can now claim it.`
      );
      setHotelName("");
      setHotelArea("");
      setHotelAddress("");
      setHotelPrice("");
      setHotelDescription("");
      setHotelVerified(false);
      await loadProperties();
    } catch (e: unknown) {
      setAddError(e instanceof Error ? e.message : "Could not add the hotel.");
    } finally {
      setAddBusy(false);
    }
  }

  if (roleState === "loading") {
    return (
      <div className="animate-pulse rounded-3xl border border-mist-200 bg-white p-6 shadow-sm">
        <div className="h-6 w-72 max-w-full rounded-full bg-mist-100" />
      </div>
    );
  }

  if (roleState === "signed-out") {
    return (
      <div className="rounded-3xl border border-mist-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm text-slate-500">Sign in as an admin to open the verification queue.</p>
        <Link href="/auth/login" className="mt-4 inline-block rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white">
          Sign in
        </Link>
      </div>
    );
  }

  if (roleState === "denied") {
    return (
      <div className="rounded-3xl border border-mist-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-medium text-red-600">Only the RoomFinder admin can open the verification queue.</p>
        <Link href="/" className="mt-4 inline-block rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white">
          Back to the site
        </Link>
      </div>
    );
  }

  const visible =
    filter === "all" ? claims : claims.filter((c) => c.status === filter);
  const pendingCount = claims.filter((c) => c.status === "pending").length;

  return (
    <div>
      {notice && (
        <p className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700" role="status">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
          {notice}
        </p>
      )}
      {error && (
        <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      {/* Filters */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {(["all", "pending", "verifying", "approved", "rejected"] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-bold transition-colors",
              filter === f
                ? "bg-navy-900 text-white"
                : "border border-mist-300 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
            )}
          >
            {f === "all" ? "All" : f === "pending" ? `Pending (${pendingCount})` : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={ClipboardList}
            title="No claims here"
            body="Claims from hotel owners appear here — new listings and claims on hotels you added. Nothing to review in this filter right now."
          />
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {visible.map((claim) => {
            const decided = claim.status === "approved" || claim.status === "rejected";
            return (
              <li
                key={claim.id}
                className="rounded-2xl border border-mist-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-navy-900">
                      {claim.propertyName}
                      {claim.propertySlug && (
                        <Link
                          href={`/partner/properties/${claim.propertySlug}`}
                          className="ml-2 text-sm font-semibold text-royal-600 hover:underline"
                        >
                          Manage
                        </Link>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {claim.kind === "new" ? "New listing" : "Claim on existing hotel"} ·{" "}
                      {formatDateShort(claim.createdAt.slice(0, 10))}
                    </p>
                  </div>
                  <StatusPill status={claim.status} />
                </div>
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Claimant</dt>
                    <dd className="font-semibold text-navy-900">{claim.claimantName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Phone</dt>
                    <dd className="font-semibold text-navy-900">{claim.claimantPhone}</dd>
                  </div>
                  {claim.claimantEmail && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Email</dt>
                      <dd className="font-semibold text-navy-900">{claim.claimantEmail}</dd>
                    </div>
                  )}
                  {claim.claimantRole && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Role at the hotel</dt>
                      <dd className="font-semibold text-navy-900">{claim.claimantRole}</dd>
                    </div>
                  )}
                  {claim.cacNumber && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">CAC / registration no.</dt>
                      <dd className="font-semibold text-navy-900">{claim.cacNumber}</dd>
                    </div>
                  )}
                  {claim.hotelContact && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Hotel contact for verification</dt>
                      <dd className="font-semibold text-navy-900">{claim.hotelContact}</dd>
                    </div>
                  )}
                  {claim.hotelId && (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Hotel ID</dt>
                      <dd className="font-mono font-semibold text-navy-900">{claim.hotelId}</dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Proof</dt>
                    <dd className="text-slate-600">{claim.proofText}</dd>
                    {claim.proofUrl && (
                      <dd>
                        <a
                          href={claim.proofUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-royal-600 hover:underline"
                        >
                          Open the document ↗
                        </a>
                      </dd>
                    )}
                    {claim.proofFilePath && (
                      <dd>
                        <a
                          href={`/api/claim-proof?path=${encodeURIComponent(claim.proofFilePath)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-royal-600 hover:underline"
                        >
                          Open the uploaded document ↗
                        </a>
                      </dd>
                    )}
                  </div>
                  {claim.adminNotes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Admin notes</dt>
                      <dd className="text-slate-600">{claim.adminNotes}</dd>
                    </div>
                  )}
                </dl>
                {!decided && (
                  <div className="mt-4 border-t border-mist-100 pt-4">
                    <label htmlFor={`notes-${claim.id}`} className={labelCls}>
                      Notes (shown to the owner)
                    </label>
                    <input
                      id={`notes-${claim.id}`}
                      type="text"
                      value={notes[claim.id] ?? ""}
                      onChange={(e) =>
                        setNotes((current) => ({ ...current, [claim.id]: e.target.value }))
                      }
                      placeholder="e.g. Visited 5 Dec — confirmed with the manager."
                      className={inputCls}
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                      {claim.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => void act(claim, "visit")}
                          disabled={busyId === claim.id}
                          className="rounded-full border-2 border-gold-500 px-5 py-2.5 text-sm font-bold text-gold-700 transition-colors hover:bg-gold-500 hover:text-white disabled:opacity-60"
                        >
                          Mark visit done
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => void act(claim, "approve")}
                        disabled={busyId === claim.id}
                        className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60"
                      >
                        <ShieldCheck className="h-4 w-4" aria-hidden />
                        Approve — go live
                      </button>
                      <button
                        type="button"
                        onClick={() => void act(claim, "reject")}
                        disabled={busyId === claim.id}
                        className="flex items-center gap-1.5 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
                      >
                        <XCircle className="h-4 w-4" aria-hidden />
                        Reject
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* All properties — mark any hotel verified from the team's findings */}
      <section className="mt-8">
        <h2 className="text-lg font-bold text-navy-900">All properties</h2>
        <p className="mt-1 text-sm text-slate-500">
          Every hotel in any status. Mark one verified when the team has
          visited it and confirmed it with the owner — no claim needed.
          Only verified hotels can be booked; unclaimed hotels show in
          the directory for their owners to claim.
        </p>
        {propertiesError && (
          <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600" role="alert">
            {propertiesError}
          </p>
        )}
        {properties.length === 0 && !propertiesError ? (
          <div className="mt-4">
            <EmptyState
              icon={ClipboardList}
              title="No properties yet"
              body="Hotels appear here once they are added — by the team below, or by an owner listing a new hotel."
            />
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {properties.map((property) => (
              <li
                key={property.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="text-base font-bold text-navy-900">
                    {property.name}
                    <Link
                      href={`/partner/properties/${property.slug}`}
                      className="ml-2 text-sm font-semibold text-royal-600 hover:underline"
                    >
                      Manage
                    </Link>
                  </p>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {property.area}
                    {property.hotelId && (
                      <span className="ml-2 font-mono text-xs text-slate-400">
                        {property.hotelId}
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill status={property.verificationStatus ?? "unclaimed"} />
                  {property.verificationStatus !== "verified" && (
                    <button
                      type="button"
                      onClick={() => void markVerified(property)}
                      disabled={busyId === property.slug}
                      className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-emerald-700 disabled:opacity-60"
                    >
                      <ShieldCheck className="h-4 w-4" aria-hidden />
                      Mark verified
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Add a real hotel as unclaimed */}
      <section className="mt-8 rounded-3xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-navy-900">Add a real hotel as unclaimed</h2>
        <p className="mt-1 text-sm text-slate-500">
          After a visit, add the hotel here. It shows in the directory
          as not yet bookable until its owner claims it and you approve
          the claim — unless you mark it verified immediately, for
          hotels the team already visited and confirmed.
        </p>
        <form onSubmit={addHotel} className="mt-4 grid gap-4 sm:grid-cols-2" noValidate>
          <div>
            <label htmlFor="add-name" className={labelCls}>
              Hotel name
            </label>
            <input id="add-name" type="text" value={hotelName} onChange={(e) => setHotelName(e.target.value)} placeholder="e.g. De Phantom Continental Hotel" className={inputCls} />
          </div>
          <div>
            <label htmlFor="add-type" className={labelCls}>
              Property type
            </label>
            <select id="add-type" value={hotelType} onChange={(e) => setHotelType(e.target.value)} className={inputCls}>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type === "Apartment" ? "Apartment" : `${type} hotel`}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="add-area" className={labelCls}>
              Area
            </label>
            <input id="add-area" type="text" list="add-area-list" value={hotelArea} onChange={(e) => setHotelArea(e.target.value)} placeholder="e.g. Lekki" className={inputCls} />
            <datalist id="add-area-list">
              {lagosAreas.map((a) => (
                <option key={a} value={a} />
              ))}
            </datalist>
          </div>
          <div>
            <label htmlFor="add-stars" className={labelCls}>
              Stars
            </label>
            <select id="add-stars" value={hotelStars} onChange={(e) => setHotelStars(Number(e.target.value))} className={inputCls}>
              {[1, 2, 3, 4, 5].map((s) => (
                <option key={s} value={s}>
                  {s} star{s > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="add-address" className={labelCls}>
              Address
            </label>
            <input id="add-address" type="text" value={hotelAddress} onChange={(e) => setHotelAddress(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label htmlFor="add-price" className={labelCls}>
              Price per night (₦)
            </label>
            <input id="add-price" type="number" min={1} step={1000} value={hotelPrice} onChange={(e) => setHotelPrice(e.target.value)} placeholder="e.g. 85000" className={inputCls} />
          </div>
          <div>
            <label htmlFor="add-description" className={labelCls}>
              Short description
            </label>
            <input id="add-description" type="text" value={hotelDescription} onChange={(e) => setHotelDescription(e.target.value)} placeholder="A line about the hotel." className={inputCls} />
          </div>
          {addError && (
            <p className={cn(errorCls, "sm:col-span-2")} role="alert">
              {addError}
            </p>
          )}
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-mist-200 bg-mist-50 p-4 sm:col-span-2">
            <input
              type="checkbox"
              checked={hotelVerified}
              onChange={(e) => setHotelVerified(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600"
            />
            <span>
              <span className="block text-sm font-bold text-navy-900">
                Mark verified immediately
              </span>
              <span className="mt-0.5 block text-sm leading-relaxed text-slate-500">
                We already visited this hotel and confirmed it with the
                owner — it goes live for guests as soon as it is added.
                Leave it off and it shows in the directory as not yet
                bookable until its owner claims it.
              </span>
            </span>
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={addBusy}
              className="rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {addBusy ? "Adding…" : hotelVerified ? "Add hotel and verify it" : "Add hotel as unclaimed"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
