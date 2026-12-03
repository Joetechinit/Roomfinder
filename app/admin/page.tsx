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
  return <AdminDashboard realBookings={realBookings} realEnquiries={realEnquiries} />;
}
