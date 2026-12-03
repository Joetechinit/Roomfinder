"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, PlusCircle } from "lucide-react";
import { fetchMyRole } from "@/components/owner/session";

/**
 * The screen a verified owner lands on: exactly two choices.
 *
 * 1. Edit my existing hotel — the claim path: find your hotel on the
 *    list, claim it by editing it, and our team visits to verify it.
 * 2. Register a new hotel — the list-new form: add your hotel from
 *    scratch, rooms, photos and prices.
 *
 * Signed-out visitors are sent back to /auth/list-property; a guest
 * account is offered the one-tap switch there, and an admin gets the
 * verification queue.
 */

const cardCls =
  "block rounded-3xl border-2 border-mist-200 bg-white p-6 text-left transition-colors hover:border-royal-600 hover:bg-royal-50/50";

export function OwnerStart() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchMyRole()
      .then((me) => {
        if (cancelled) return;
        setRole(me?.role ?? null);
        setLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (role === null) router.replace("/auth/list-property");
    else if (role === "admin") router.replace("/admin/claims");
  }, [loaded, role, router]);

  if (!loaded || role !== "hotel_owner") {
    return (
      <div className="animate-pulse space-y-4" aria-busy="true">
        <div className="h-28 rounded-3xl bg-mist-100" />
        <div className="h-28 rounded-3xl bg-mist-100" />
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Link href="/partner/claim" className={cardCls}>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-600 text-white">
          <Building2 className="h-6 w-6" aria-hidden />
        </span>
        <span className="mt-4 block text-lg font-extrabold text-navy-900">
          Edit my existing hotel
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-slate-500">
          Your hotel is already on our list. Find it, claim it by editing
          it, and our team will visit to verify it before guests can see
          it.
        </span>
      </Link>
      <Link href="/partner/list" className={cardCls}>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-navy-950">
          <PlusCircle className="h-6 w-6" aria-hidden />
        </span>
        <span className="mt-4 block text-lg font-extrabold text-navy-900">
          Register a new hotel
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-slate-500">
          Your hotel is not on our list yet. Add it from scratch — details,
          rooms, photos and prices — and our team will visit to verify it.
        </span>
      </Link>
    </div>
  );
}
