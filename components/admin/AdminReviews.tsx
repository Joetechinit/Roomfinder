"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquareText, Star } from "lucide-react";
import { api, fetchMyRole } from "@/components/owner/session";
import { StatusPill } from "@/components/claims/StatusPill";
import { EmptyState, errorCls } from "@/components/dashboard/ui";
import { formatDateShort } from "@/lib/utils";
import type { AdminHotelReview } from "@/app/api/admin/reviews/route";

/**
 * Admin-only review moderation: every guest review submitted on a
 * hotel page, pending first. Approve it and it appears on the hotel
 * page; reject it and it never does. The data comes from
 * GET /api/admin/reviews, which only an admin can call — anyone
 * else sees the sign-in prompt or the denial, never the data.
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

function statusPill(status: string): "pending" | "approved" | "rejected" {
  if (status === "approved") return "approved";
  if (status === "rejected") return "rejected";
  return "pending";
}

export function AdminReviews() {
  const [roleState, setRoleState] = useState<
    "loading" | "admin" | "denied" | "signed-out"
  >("loading");
  const [reviews, setReviews] = useState<AdminHotelReview[]>([]);
  const [error, setError] = useState("");
  const [acting, setActing] = useState<string | null>(null);

  const load = useCallback(async () => {
    const result = await api<{ reviews: AdminHotelReview[] }>(
      "/api/admin/reviews"
    );
    setReviews(result.reviews);
  }, []);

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
        load().catch((e: unknown) => {
          if (!cancelled) {
            setError(
              e instanceof Error ? e.message : "Could not load the reviews."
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
  }, [load]);

  async function moderate(id: string, action: "approve" | "reject") {
    setActing(id);
    setError("");
    try {
      await api("/api/admin/reviews", {
        method: "PATCH",
        body: { id, action },
      });
      setReviews((prev) =>
        prev.map((r) =>
          r.id === id
            ? { ...r, status: action === "approve" ? "approved" : "rejected" }
            : r
        )
      );
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not update the review."
      );
    } finally {
      setActing(null);
    }
  }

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
          Reviews are only visible to the RoomFinder admin.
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
          This page is for the RoomFinder admin only.
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Your account does not have access to review moderation.
        </p>
      </div>
    );
  }

  const pending = reviews.filter((r) => r.status === "pending").length;

  return (
    <div className="space-y-6">
      {error && <p className={errorCls}>{error}</p>}

      <div className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-50">
            <MessageSquareText className="h-5 w-5 text-royal-600" aria-hidden />
          </span>
          <div>
            <p className="text-lg font-extrabold text-navy-900">
              {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </p>
            <p className="text-sm text-slate-500">
              {pending === 0
                ? "Nothing waiting — every review has been checked."
                : `${pending} waiting for a decision. Approved reviews appear on the hotel page.`}
            </p>
          </div>
        </div>
      </div>

      {reviews.length === 0 ? (
        <EmptyState
          icon={MessageSquareText}
          title="No guest reviews yet"
          body="When a guest writes a review on a hotel page it waits here for approval."
        />
      ) : (
        <div className="rounded-2xl border border-mist-200 bg-white shadow-sm">
          <div className={tableWrap}>
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-mist-200">
                  <th className={thCls}>Hotel</th>
                  <th className={thCls}>Guest</th>
                  <th className={thCls}>Rating</th>
                  <th className={thCls}>Review</th>
                  <th className={thCls}>Date</th>
                  <th className={thCls}>Status</th>
                  <th className={thCls}>Decision</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((r) => (
                  <tr key={r.id} className="border-b border-mist-100 last:border-0">
                    <td className={tdCls}>
                      <Link
                        href={`/hotels/${r.hotelSlug}`}
                        className="font-bold text-royal-600 hover:underline"
                      >
                        {r.hotelName}
                      </Link>
                    </td>
                    <td className={tdCls}>{r.guestName}</td>
                    <td className={tdCls}>
                      <span className="flex items-center gap-1 font-bold">
                        <Star className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden />
                        {r.rating} / 5
                      </span>
                    </td>
                    <td className={`${tdCls} max-w-xs`}>{r.review}</td>
                    <td className={tdCls}>{dateLabel(r.createdAt)}</td>
                    <td className={tdCls}>
                      <StatusPill status={statusPill(r.status)} />
                    </td>
                    <td className={tdCls}>
                      {r.status === "pending" ? (
                        <span className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={acting === r.id}
                            onClick={() => moderate(r.id, "approve")}
                            className="rounded-full bg-green-600 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-green-700 disabled:opacity-60"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            disabled={acting === r.id}
                            onClick={() => moderate(r.id, "reject")}
                            className="rounded-full border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
                          >
                            Reject
                          </button>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Decided</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
