import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { AdminDashboard } from "@/components/dashboard/AdminDashboard";
import { getAdminBookings, getHallEnquiries } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

/** The admin reads live bookings and enquiries on every request
 *  (the data layer awaits connection()); when the database cannot
 *  be reached, the dashboard falls back to demonstration data. */

export default async function AdminPage() {
  const [realBookings, realEnquiries] = await Promise.all([
    getAdminBookings(),
    getHallEnquiries(),
  ]);
  return (
    <>
      <div className="border-b border-mist-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-slate-600">
            Hotel claims wait in the verification queue — only approved
            hotels go live for guests.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/reviews"
              className="flex items-center gap-1.5 rounded-full border border-mist-300 bg-white px-4 py-2 text-sm font-bold text-navy-900 transition-colors hover:border-navy-900"
            >
              Review moderation
            </Link>
            <Link
              href="/admin/registrations"
              className="flex items-center gap-1.5 rounded-full border border-mist-300 bg-white px-4 py-2 text-sm font-bold text-navy-900 transition-colors hover:border-navy-900"
            >
              View registrations
            </Link>
            <Link
              href="/admin/claims"
              className="flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-royal-600"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden />
              Open the verification queue
            </Link>
          </div>
        </div>
      </div>
      <AdminDashboard realBookings={realBookings} realEnquiries={realEnquiries} />
    </>
  );
}
