import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { halls } from "@/data/halls";
import { getHallBySlug } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;
import { HallDetails } from "@/components/halls/HallDetails";

export async function generateStaticParams() {
  return halls.map((hall) => ({ slug: hall.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hall = await getHallBySlug(slug);
  if (!hall) {
    return { title: "Event hall not found — RoomFinder" };
  }
  return {
    title: `${hall.name} — ${hall.area}, Lagos | RoomFinder`,
    description: `${hall.name}: an event hall in ${hall.area}, Lagos for up to ${hall.capacity} guests. From ₦${hall.pricePerDay.toLocaleString()} per day (demonstration data).`,
  };
}

export default async function HallDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hall = await getHallBySlug(slug);

  if (!hall) {
    notFound();
  }

  return <HallDetails hall={hall} />;
}
