import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ClaimSearch } from "@/components/owner/ClaimSearch";

export const metadata: Metadata = {
  title: "Claim your hotel — RoomFinder",
  description:
    "Find your hotel on RoomFinder and claim it. Our team visits and verifies every hotel in person before guests can book it.",
};

/**
 * Owner-only claim search. Guests never see this page's content:
 * the claim search reads the unclaimed pool through the owner API,
 * which requires a hotel-owner account.
 */
export default function ClaimPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
        <Link
          href="/partner"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-royal-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to the owner dashboard
        </Link>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Find your hotel to claim
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
          These are the hotels our team has already added. Claim yours and
          we will visit, confirm it with you in person, and then make it
          live for guests. Is your hotel not listed yet?{" "}
          <Link href="/partner/list" className="font-bold text-royal-600 hover:underline">
            List it as new
          </Link>
          .
        </p>
        <div className="mt-6">
          <ClaimSearch />
        </div>
      </div>
    </main>
  );
}
