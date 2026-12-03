import { PartnerDashboard } from "@/components/dashboard/PartnerDashboard";
import { OwnerDashboard } from "@/components/owner/OwnerDashboard";
import { getProperties, getRoomsForProperty } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";
import { hotels } from "@/data/hotels";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

/**
 * Hotel-owner hub. When the database is connected, the signed-in
 * owner gets the real claim dashboard (their properties, the claim
 * search, the list-a-new-hotel form, their claims). Until then the
 * page shows the demonstration partner dashboard, as before.
 */
export default async function PartnerPage() {
  if (!isSupabaseConfigured()) {
    const dbProperties = await getProperties();
    const owner =
      dbProperties.find((h) => h.slug === "lekki-crest-hotel") ??
      dbProperties[1] ??
      hotels[1];
    const dbRooms = await getRoomsForProperty(owner);
    return <PartnerDashboard dbProperties={dbProperties} dbRooms={dbRooms} />;
  }
  return <OwnerDashboard />;
}
