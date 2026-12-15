import type { Metadata } from "next";
import { HallsResults } from "@/components/halls/HallsResults";
import { getHalls } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

export const metadata: Metadata = {
  title: "Event Halls in Lagos — RoomFinder",
  description:
    "Find real event halls in Lagos for weddings, conferences and parties. Search by name, area or budget.",
};

export default async function EventHallsPage() {
  const halls = await getHalls();
  return (
    <main className="min-h-screen bg-mist-50">
      <div className="bg-navy-900 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
            Event halls in Lagos
          </h1>
          <p className="mt-1 text-sm text-white/70">
            Weddings, conferences and parties — real Lagos halls, added
            daily. Directory listings become bookable once claimed and verified.
          </p>
        </div>
      </div>
      <HallsResults halls={halls} />
    </main>
  );
}
