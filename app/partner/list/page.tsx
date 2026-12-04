import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ListNewHotelForm } from "@/components/owner/ListNewHotelForm";

export const metadata: Metadata = {
  title: "List your hotel — RoomFinder",
  description:
    "List your Lagos hotel on RoomFinder. Our team visits and verifies every hotel in person before guests can book it.",
};

/** Owner-only new-listing form. The hotel shows in the directory as
 *  not yet bookable until the RoomFinder team has verified it in person. */
export default function ListHotelPage() {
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
          List your hotel
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
          Tell us about your hotel and your proof that it is yours. Our team
          checks it, visits the hotel and meets you in person — then your
          hotel goes live for guests and you can edit its prices, rooms and
          photos from your dashboard.
        </p>
        <div className="mt-6">
          <ListNewHotelForm />
        </div>
      </div>
    </main>
  );
}
