"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BedDouble,
  Building2,
  ClipboardList,
  MapPin,
  PlusCircle,
  Search,
} from "lucide-react";
import type { Claim, Hotel } from "@/types";
import { formatDateShort, formatNaira } from "@/lib/utils";
import { api, fetchMyRole } from "@/components/owner/session";
import { ClaimSearch } from "@/components/owner/ClaimSearch";
import { ListNewHotelForm } from "@/components/owner/ListNewHotelForm";
import { StatusPill } from "@/components/claims/StatusPill";
import { VerifiedBadge } from "@/components/claims/VerifiedBadge";
import {
  EmptyState,
  errorCls,
} from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";

interface OwnerData {
  properties: Hotel[];
  claims: Claim[];
  unclaimed: Hotel[];
}

type Tab = "properties" | "claim" | "list" | "claims";

const TABS: { id: Tab; label: string; icon: typeof Building2 }[] = [
  { id: "properties", label: "My properties", icon: Building2 },
  { id: "claim", label: "Find a hotel to claim", icon: Search },
  { id: "list", label: "List a new hotel", icon: PlusCircle },
  { id: "claims", label: "My claims", icon: ClipboardList },
];

/**
 * The hotel-owner hub. Signed-in owners see their properties in any
 * status, the hotels waiting to be claimed, the list-a-new-hotel
 * form, and their claims. Guests are offered a switch to an owner
 * account; admins are sent to the verification queue.
 */
export function OwnerDashboard() {
  const [roleState, setRoleState] = useState<
    "loading" | "signed-out" | "customer" | "hotel_owner" | "admin" | "error"
  >("loading");
  const [data, setData] = useState<OwnerData | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("properties");
  const [switching, setSwitching] = useState(false);
  const [switchError, setSwitchError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchMyRole()
      .then((me) => {
        if (cancelled) return;
        if (!me) {
          setRoleState("signed-out");
          return;
        }
        if (me.role === "hotel_owner") setRoleState("hotel_owner");
        else if (me.role === "admin") setRoleState("admin");
        else setRoleState("customer");
      })
      .catch(() => {
        if (!cancelled) setRoleState("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (roleState !== "hotel_owner") return;
    let cancelled = false;
    api<OwnerData>("/api/owner")
      .then((loaded) => {
        if (!cancelled) setData(loaded);
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Could not load your dashboard.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [roleState]);

  async function switchToOwner() {
    setSwitchError("");
    setSwitching(true);
    try {
      await api("/api/me", { method: "PATCH", body: { role: "hotel_owner" } });
      setRoleState("hotel_owner");
    } catch (e: unknown) {
      setSwitchError(e instanceof Error ? e.message : "Could not switch the account.");
    } finally {
      setSwitching(false);
    }
  }

  if (roleState === "loading") {
    return (
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="animate-pulse rounded-3xl border border-mist-200 bg-white p-6 shadow-sm">
          <div className="h-6 w-72 max-w-full rounded-full bg-mist-100" />
          <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-mist-100" />
        </div>
      </main>
    );
  }

  if (roleState === "signed-out" || roleState === "error") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <Building2 className="mx-auto h-10 w-10 text-royal-600" aria-hidden />
          <h1 className="mt-3 text-2xl font-extrabold text-navy-900">
            List your hotel on RoomFinder
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Sign in as a hotel owner to claim your hotel or list it as new.
            Our team visits and verifies every hotel in person before guests
            can see or book it.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/auth/login"
              className="rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
            >
              Sign in
            </Link>
            <Link
              href="/auth/list-property"
              className="rounded-full border-2 border-navy-900 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
            >
              Create an owner account
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (roleState === "customer") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <Building2 className="mx-auto h-10 w-10 text-royal-600" aria-hidden />
          <h1 className="mt-3 text-2xl font-extrabold text-navy-900">
            This is a guest account
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Your account books stays. To claim or list a hotel, switch it to
            a hotel owner account — it takes one tap and you keep the same
            email and password.
          </p>
          {switchError && (
            <p className={cn(errorCls, "mt-3")} role="alert">
              {switchError}
            </p>
          )}
          <button
            type="button"
            onClick={switchToOwner}
            disabled={switching}
            className="mt-5 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {switching ? "Switching…" : "Switch to a hotel owner account"}
          </button>
        </div>
      </main>
    );
  }

  if (roleState === "admin") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <h1 className="mt-3 text-2xl font-extrabold text-navy-900">
            You are signed in as an admin
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Hotel claims and verification live in the admin queue.
          </p>
          <Link
            href="/admin/claims"
            className="mt-5 inline-block rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
          >
            Open the verification queue
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-mist-50">
      <div className="bg-navy-900 pb-12 pt-10 sm:pt-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Hotel owner dashboard
            </h1>
            <Link
              href="/partner/start"
              className="flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
            >
              <PlusCircle className="h-4 w-4" aria-hidden />
              List your property
            </Link>
          </div>
          <span className="mt-4 block h-1 w-12 rounded-full bg-gold-500" aria-hidden />
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            Claim your hotel or list it as new — our team verifies every
            hotel in person before guests can book it.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="relative z-10 -mt-6">
          <div
            className="flex flex-wrap gap-2 rounded-3xl border border-mist-200 bg-white p-2 shadow-sm"
            role="tablist"
            aria-label="Owner sections"
          >
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors",
                  tab === id
                    ? "bg-navy-900 text-white"
                    : "text-slate-600 hover:bg-mist-100 hover:text-navy-900"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
                {id === "properties" && data && data.properties.length > 0 && (
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {data.properties.length}
                  </span>
                )}
                {id === "claims" && data && data.claims.length > 0 && (
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {data.claims.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600" role="alert">
              {error}
            </p>
          )}

          {tab === "properties" && (
            <>
              {!data ? (
                <div className="animate-pulse rounded-2xl border border-mist-200 bg-white p-6 shadow-sm">
                  <div className="h-5 w-64 max-w-full rounded-full bg-mist-100" />
                </div>
              ) : data.properties.length === 0 ? (
                <EmptyState
                  icon={Building2}
                  title="No properties yet"
                  body="You have not claimed or listed a hotel yet. Find your hotel below, or list it as new — it takes a few minutes."
                />
              ) : (
                <ul className="space-y-3">
                  {data.properties.map((hotel) => (
                    <li
                      key={hotel.slug}
                      className="flex flex-wrap items-center gap-4 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 text-base font-bold text-navy-900">
                          {hotel.name}
                          {hotel.verificationStatus === "verified" && <VerifiedBadge />}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                          <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
                          {hotel.area}, {hotel.city} · {hotel.type} ·{" "}
                          {formatNaira(hotel.pricePerNight)}/night
                          {hotel.hotelId && (
                            <span className="ml-1 font-mono text-xs text-slate-400">
                              {hotel.hotelId}
                            </span>
                          )}
                        </p>
                      </div>
                      <StatusPill status={hotel.verificationStatus ?? "unclaimed"} />
                      <Link
                        href={`/partner/properties/${hotel.slug}`}
                        className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
                      >
                        Manage
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                <BedDouble className="h-4 w-4 text-royal-600" aria-hidden />
                Only verified hotels can be booked. Claim requested and
                verifying hotels appear here and in the directory as not
                yet bookable.
              </p>
            </>
          )}

          {tab === "claim" && <ClaimSearch />}
          {tab === "list" && <ListNewHotelForm />}

          {tab === "claims" && (
            <>
              {!data ? (
                <div className="animate-pulse rounded-2xl border border-mist-200 bg-white p-6 shadow-sm">
                  <div className="h-5 w-64 max-w-full rounded-full bg-mist-100" />
                </div>
              ) : data.claims.length === 0 ? (
                <EmptyState
                  icon={ClipboardList}
                  title="No claims yet"
                  body="Claims you send appear here with their status — pending, verifying, approved or rejected."
                />
              ) : (
                <ul className="space-y-3">
                  {data.claims.map((claim) => (
                    <li
                      key={claim.id}
                      className="rounded-2xl border border-mist-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-base font-bold text-navy-900">
                            {claim.propertyName}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {claim.kind === "new" ? "New listing" : "Existing hotel"} ·{" "}
                            {formatDateShort(claim.createdAt.slice(0, 10))}
                          </p>
                        </div>
                        <StatusPill status={claim.status} />
                      </div>
                      {claim.adminNotes && (
                        <p className="mt-2 rounded-xl bg-mist-50 px-3 py-2 text-sm text-slate-600">
                          From RoomFinder: {claim.adminNotes}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
