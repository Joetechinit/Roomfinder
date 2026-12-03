import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hotels } from "@/data/hotels";
import { getProperties, getPropertyBySlug, getRoomsForProperty } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;
import { getAttractionsForCity } from "@/data/rooms";
import { getReviewsForHotel } from "@/data/reviews";
import { HotelDetails } from "@/components/hotels/HotelDetails";

export async function generateStaticParams() {
  return hotels.map((hotel) => ({ slug: hotel.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hotel = await getPropertyBySlug(slug);
  if (!hotel) {
    return { title: "Hotel not found — RoomFinder" };
  }
  return {
    title: `${hotel.name} — ${hotel.area}, ${hotel.city} | RoomFinder`,
    description: `${hotel.name}: a ${hotel.stars}-star ${hotel.type.toLowerCase()} stay in ${hotel.area}, ${hotel.city}. Rated ${hotel.rating.toFixed(1)} by guests. Prices from ₦${hotel.pricePerNight.toLocaleString()} per night (demonstration data).`,
  };
}

export default async function HotelDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hotel = await getPropertyBySlug(slug);

  if (!hotel) {
    notFound();
  }

  const rooms = await getRoomsForProperty(hotel);
  const reviews = getReviewsForHotel(hotel.slug);
  const attractions = getAttractionsForCity(hotel.area);
  const allProperties = await getProperties();
  const similar = allProperties
    .filter((h) => h.slug !== hotel.slug)
    .sort((a, b) => {
      const aScore = (a.city === hotel.city ? 2 : 0) + (a.type === hotel.type ? 1 : 0);
      const bScore = (b.city === hotel.city ? 2 : 0) + (b.type === hotel.type ? 1 : 0);
      return bScore - aScore || b.rating - a.rating;
    })
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white">
      <HotelDetails
        hotel={hotel}
        rooms={rooms}
        reviews={reviews}
        attractions={attractions}
        similar={similar}
      />
    </main>
  );
}
