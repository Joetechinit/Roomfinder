import type { Metadata } from "next";
import { PropertyEditor } from "@/components/owner/PropertyEditor";

export const metadata: Metadata = {
  title: "Manage your property — RoomFinder",
  description:
    "Edit your hotel's details, rooms and photos, and set your payout bank details.",
};

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

/** Owner property manager — details, rooms, photos, payout details.
 *  The editor loads the property through the owner API route, which
 *  only returns it to the owning owner or an admin. */
export default async function PropertyManagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PropertyEditor slug={slug} />;
}
