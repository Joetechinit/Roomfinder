import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";
import { Registrations } from "@/components/admin/Registrations";

export const metadata: Metadata = {
  title: "Registrations — RoomFinder admin",
  description:
    "How many guests and hotels have registered on RoomFinder, listed by name.",
};

/** Admin-only registrations page. The component checks the caller's
 *  role through /api/me and shows a denial to anyone who is not an
 *  admin — the numbers and lists are never shown to anyone else. */
export default function AdminRegistrationsPage() {
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="bg-navy-900 pb-12 pt-10 sm:pt-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to the admin dashboard
          </Link>
          <h1 className="mt-4 flex items-center gap-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <Users className="h-8 w-8 text-gold-400" aria-hidden />
            Registrations
          </h1>
          <span className="mt-4 block h-1 w-12 rounded-full bg-gold-500" aria-hidden />
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            How many guests and hotels have registered — and who they
            are, by name.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <div className="relative z-10 -mt-6">
          <Registrations />
        </div>
      </div>
    </main>
  );
}
