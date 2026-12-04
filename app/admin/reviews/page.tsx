import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageSquareText } from "lucide-react";
import { AdminReviews } from "@/components/admin/AdminReviews";

export const metadata: Metadata = {
  title: "Review moderation — RoomFinder admin",
  description:
    "Approve or reject guest reviews before they appear on hotel pages.",
};

/** Admin-only review moderation. The component checks the caller's
 *  role through /api/me and shows a denial to anyone who is not an
 *  admin. */
export default function AdminReviewsPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="bg-navy-900 pb-12 pt-10 sm:pt-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to the admin
            dashboard
          </Link>
          <h1 className="mt-4 flex items-center gap-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <MessageSquareText className="h-8 w-8 text-gold-400" aria-hidden />
            Review moderation
          </h1>
          <span className="mt-4 block h-1 w-12 rounded-full bg-gold-500" aria-hidden />
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            Every guest review waits here first. Approve it and it appears
            on the hotel page — reject it and it never does.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <div className="relative z-10 -mt-6">
          <AdminReviews />
        </div>
      </div>
    </main>
  );
}
