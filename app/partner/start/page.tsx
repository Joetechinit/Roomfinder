import type { Metadata } from "next";
import { OwnerStart } from "@/components/owner/OwnerStart";

export const metadata: Metadata = {
  title: "List your property — RoomFinder",
  description:
    "Your owner account is verified. Edit your existing hotel to claim it, or register a new hotel.",
};

/**
 * The two-option screen every verified owner lands on after the
 * "List your property" flow: edit an existing hotel (claim it) or
 * register a new one. Nothing else — the owner picks one and goes.
 */
export default function OwnerStartPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Your email is verified — welcome
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
          One last choice: is your hotel already on RoomFinder, or are you
          adding it for the first time?
        </p>
        <div className="mt-8">
          <OwnerStart />
        </div>
      </div>
    </main>
  );
}
