import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { realHalls } from "@/data/real-halls";
import { getHallBySlug } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;
import { HallDetails } from "@/components/halls/HallDetails";

export async function generateStaticParams() {
  return realHalls.map((hall) => ({ slug: hall.slug }));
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
    title: hall.metaTitle ?? `${hall.name} — ${hall.area}, ${hall.city} | RoomFinder`,
    description:
      hall.metaDescription ??
      `${hall.name}: an event hall in ${hall.area}, ${hall.city} for up to ${hall.capacity} guests.`,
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
