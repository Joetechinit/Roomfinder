import { PartnerDashboard } from "@/components/dashboard/PartnerDashboard";
import { getProperties, getRoomsForProperty } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;
import { hotels } from "@/data/hotels";

/** The partner reads live properties on every request (the data
 *  layer awaits connection()); when the database cannot be reached,
 *  the dashboard falls back to demonstration data. */

export default async function PartnerPage() {
  const dbProperties = await getProperties();
  const owner =
    dbProperties.find((h) => h.slug === "lekki-crest-hotel") ??
    dbProperties[1] ??
    hotels[1];
  const dbRooms = await getRoomsForProperty(owner);
  return <PartnerDashboard dbProperties={dbProperties} dbRooms={dbRooms} />;
}
