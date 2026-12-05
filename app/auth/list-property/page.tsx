import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { OwnerQuickSignup } from "@/components/auth/OwnerQuickSignup";

export const metadata: Metadata = {
  title: "List your property — RoomFinder",
  description:
    "Create a hotel owner account — username and email — we send a sign-in link to your email, then claim your hotel or list it as new.",
};

/**
 * The short owner path: a signed-out visitor who wants to claim a
 * hotel lands here from the claim flow, the homepage, or the owner
 * dashboard. Two fields — username and email — then a magic link
 * goes to the email; clicking it signs the owner in, and they pick
 * one of two options: edit an existing hotel (claim it) or register
 * a new one. A returning owner signs in with email only — a link,
 * no password. Guest registration lives at /auth/signup and
 * is guest-only — hotel owners register only here.
 */
export default function ListPropertyPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 shadow-lg sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy-900">List your property</h1>
          <p className="mt-1 text-sm leading-relaxed text-slate-500">
            Create your hotel owner account — username and email. We
            send a sign-in link to your email — click it and you are
            in, no password needed — then you either claim your hotel
            or list it as new. Our team visits and verifies every hotel
            in person before guests can book it.
          </p>
          <Suspense>
            <OwnerQuickSignup />
          </Suspense>
          <p className="mt-6 text-center text-sm text-slate-500">
            Just looking for a stay?{" "}
            <Link href="/auth/signup" className="font-bold text-royal-600 hover:underline">
              Create a guest account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
