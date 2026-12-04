import type { Metadata } from "next";
import { BookingsLookup } from "@/components/booking/BookingsLookup";

export const metadata: Metadata = {
  title: "Find my booking — RoomFinder",
  description:
    "Look up a booking with its RF reference and the email it was made with — no account needed. Cancel it from here too.",
};

/**
 * Guest booking lookup — no sign-in. A guest who booked without an
 * account finds their booking with the RF-XXXXXX reference and the
 * email the booking was made with, then cancels it from the same
 * page. Signed-in guests use My bookings in /account instead.
 */
export default function BookingsPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Find my booking
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
          Booked as a guest? Enter the booking reference and the email
          you booked with. No account needed — you can see the booking
          and cancel it from here.
        </p>
        <div className="mt-6">
          <BookingsLookup />
        </div>
      </div>
    </main>
  );
}
