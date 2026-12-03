import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hotels } from "@/data/hotels";
import {
  getProperties,
  getPropertyBySlug,
  getPropertyPhotos,
  getRoomsForProperty,
} from "@/lib/data";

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
  const description = `${hotel.name} — a ${hotel.stars}-star ${hotel.type.toLowerCase()} stay in ${hotel.area}, Lagos. Rated ${hotel.rating.toFixed(1)}/10 from ${hotel.reviewsCount.toLocaleString()} guest reviews. From ₦${hotel.pricePerNight.toLocaleString()} per night (demonstration data).`;
  return {
    title: `${hotel.name}, ${hotel.area}, Lagos — RoomFinder`,
    description,
    alternates: { canonical: `/hotels/${hotel.slug}` },
    openGraph: {
      title: `${hotel.name}, ${hotel.area}, Lagos — RoomFinder`,
      description,
      url: `/hotels/${hotel.slug}`,
      images: [{ url: hotel.image, alt: hotel.name }],
      type: "website",
    },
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
  const photos = await getPropertyPhotos(hotel.slug);
  // The badge shows only on a truly verified property — never on a
  // demo or unverified stay, whatever its status field says.
  const verified = hotel.verificationStatus === "verified";
  const allProperties = await getProperties();
  const similar = allProperties
    .filter((h) => h.slug !== hotel.slug)
    .sort((a, b) => {
      const aScore = (a.city === hotel.city ? 2 : 0) + (a.type === hotel.type ? 1 : 0);
      const bScore = (b.city === hotel.city ? 2 : 0) + (b.type === hotel.type ? 1 : 0);
      return bScore - aScore || b.rating - a.rating;
    })
    .slice(0, 3);

  // Structured data for search engines — room prices set the range.
  const roomPrices = rooms.map((r) => r.pricePerNight);
  const minPrice = roomPrices.length > 0 ? Math.min(...roomPrices) : hotel.pricePerNight;
  const maxPrice = roomPrices.length > 0 ? Math.max(...roomPrices) : hotel.pricePerNight;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotel.name,
    description: hotel.description,
    image: hotel.image,
    address: {
      "@type": "PostalAddress",
      addressLocality: hotel.area,
      addressRegion: "Lagos",
      addressCountry: "NG",
    },
    priceRange: `₦${minPrice.toLocaleString()} - ₦${maxPrice.toLocaleString()}`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: hotel.rating,
      reviewCount: hotel.reviewsCount,
      bestRating: 10,
    },
    starRating: {
      "@type": "Rating",
      ratingValue: hotel.stars,
    },
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HotelDetails
        hotel={hotel}
        rooms={rooms}
        reviews={reviews}
        attractions={attractions}
        similar={similar}
        photos={photos}
        verified={verified}
      />
    </main>
  );
}
