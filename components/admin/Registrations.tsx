"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, Hotel as HotelIcon } from "lucide-react";
import { api, fetchMyRole } from "@/components/owner/session";
import { StatusPill } from "@/components/claims/StatusPill";
import { EmptyState, errorCls } from "@/components/dashboard/ui";
import { formatDateShort } from "@/lib/utils";
import type {
  RegistrationGuest,
  RegistrationHotel,
} from "@/app/api/admin/registrations/route";

/**
 * Admin-only registrations page: how many guests and how many hotels
 * have registered, and who they are, by name.
 *
 * - Guests: name, email, sign-in method (Email or Google) and the
 *   date the account was registered.
 * - Hotels: hotel name, area, verification status, the owning
 *   owner's name and email (when claimed), and the date it was listed.
 *
 * The data comes from GET /api/admin/registrations, which only an
 * admin can call — anyone else sees the sign-in prompt or the
 * denial, never the data. When the database is not connected, the
 * admin sees the honest not-connected message instead of numbers.
 */

const thCls =
  "px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wide text-slate-500";
const tdCls = "px-3 py-3 text-sm text-navy-900 align-top";
const tableWrap = "overflow-x-auto -mx-5 px-5 sm:-mx-6 sm:px-6";

function dateLabel(iso: string | null): string {
  if (!iso) return "—";
  try {
    return formatDateShort(iso);
  } catch {
    return "—";
  }
}

export function Registrations() {
  const [roleState, setRoleState] = useState<
    "loading" | "admin" | "denied" | "signed-out"
  >("loading");
  const [guests, setGuests] = useState<RegistrationGuest[]>([]);
  const [hotels, setHotels] = useState<RegistrationHotel[]>([]);
  const [error, setError] = useState("");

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
        api<{ guests: RegistrationGuest[]; hotels: RegistrationHotel[] }>(
          "/api/admin/registrations"
        )
          .then((result) => {
            if (!cancelled) {
              setGuests(result.guests);
              setHotels(result.hotels);
            }
          })
          .catch((e: unknown) => {
            if (!cancelled) {
              setError(
                e instanceof Error
                  ? e.message
                  : "Could not load the registrations."
              );
            }
          });
      })
      .catch(() => {
        if (!cancelled) setRoleState("denied");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (roleState === "loading") {
    return (
      <div className="animate-pulse space-y-4" aria-busy="true">
        <div className="h-24 rounded-2xl bg-mist-100" />
        <div className="h-64 rounded-2xl bg-mist-100" />
      </div>
    );
  }

  if (roleState === "signed-out") {
    return (
      <div className="rounded-2xl border border-mist-200 bg-white p-6 text-center shadow-sm">
        <p className="text-base font-bold text-navy-900">Sign in to continue</p>
        <p className="mt-1 text-sm text-slate-500">
          Registrations are only visible to the RoomFinder admin.
        </p>
        <Link
          href="/auth/login"
          className="mt-4 inline-block rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
        >
          Sign in
        </Link>
      </div>
    );
  }

  if (roleState === "denied") {
    return (
      <div className="rounded-2xl border border-mist-200 bg-white p-6 text-center shadow-sm">
        <p className="text-base font-bold text-navy-900">
          This page is for the admin only
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Your account does not have access to registrations.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-600"
        >
          Back to the homepage
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-mist-200 bg-white p-6 text-center shadow-sm">
        <p className="text-base font-bold text-navy-900">
          Registrations could not be loaded
        </p>
        <p className={`${errorCls} mt-2`}>{error}</p>
        <p className="mt-2 text-sm text-slate-500">
          If the database is not connected yet, ask the admin to finish the
          setup, then try again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Headline numbers */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-mist-200 bg-white p-5 shadow-sm">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-royal-50">
            <Users className="h-6 w-6 text-royal-600" aria-hidden />
          </span>
          <div>
            <p className="text-3xl font-extrabold text-navy-900">
              {guests.length}
            </p>
            <p className="text-sm font-medium text-slate-500">
              {guests.length === 1 ? "Guest registered" : "Guests registered"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-mist-200 bg-white p-5 shadow-sm">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-50">
            <HotelIcon className="h-6 w-6 text-gold-600" aria-hidden />
          </span>
          <div>
            <p className="text-3xl font-extrabold text-navy-900">
              {hotels.length}
            </p>
            <p className="text-sm font-medium text-slate-500">
              {hotels.length === 1 ? "Hotel registered" : "Hotels registered"}
            </p>
          </div>
        </div>
      </div>

      {/* Guests, by name */}
      <section className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-navy-900">Guests</h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Every guest account, newest first.
        </p>
        {guests.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No guests registered yet"
            body="Guest accounts will appear here as soon as someone signs up."
          />
        ) : (
          <div className={tableWrap}>
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr className="border-b border-mist-200">
                  <th className={thCls}>Name</th>
                  <th className={thCls}>Email</th>
                  <th className={thCls}>Signed up with</th>
                  <th className={thCls}>Date registered</th>
                </tr>
              </thead>
              <tbody>
                {guests.map((g) => (
                  <tr key={g.id} className="border-b border-mist-100 last:border-0">
                    <td className={`${tdCls} font-bold`}>{g.name}</td>
                    <td className={tdCls}>{g.email}</td>
                    <td className={tdCls}>{g.method}</td>
                    <td className={tdCls}>{dateLabel(g.registeredAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Hotels, by name */}
      <section className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-extrabold text-navy-900">Hotels</h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Every hotel on RoomFinder, newest first — claimed or not.
        </p>
        {hotels.length === 0 ? (
          <EmptyState
            icon={HotelIcon}
            title="No hotels registered yet"
            body="Hotels will appear here as soon as the first one is listed or claimed."
          />
        ) : (
          <div className={tableWrap}>
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-mist-200">
                  <th className={thCls}>Hotel</th>
                  <th className={thCls}>Area</th>
                  <th className={thCls}>Owner</th>
                  <th className={thCls}>Owner email</th>
                  <th className={thCls}>Status</th>
                  <th className={thCls}>Date listed</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((h) => (
                  <tr key={h.id} className="border-b border-mist-100 last:border-0">
                    <td className={`${tdCls} font-bold`}>{h.name}</td>
                    <td className={tdCls}>{h.area}</td>
                    <td className={tdCls}>{h.ownerName ?? "Not claimed yet"}</td>
                    <td className={tdCls}>{h.ownerEmail ?? "—"}</td>
                    <td className={tdCls}>
                      <StatusPill status={h.status} />
                    </td>
                    <td className={tdCls}>{dateLabel(h.listedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
