import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { realHotels } from "@/data/real-hotels";
import {
  getDirectoryProperties,
  getDirectoryPropertyBySlug,
  getProperties,
  getPropertyPhotos,
  getRoomsForProperty,
} from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;
import { getAttractionsForCity } from "@/data/rooms";
import { getReviewsForHotel } from "@/data/reviews";
import { HotelDetails } from "@/components/hotels/HotelDetails";
import { DirectoryHotelDetails } from "@/components/hotels/DirectoryHotelDetails";

export async function generateStaticParams() {
  return realHotels.map((hotel) => ({ slug: hotel.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hotel = await getDirectoryPropertyBySlug(slug);
  if (!hotel) {
    return { title: "Hotel not found — RoomFinder" };
  }
  const title =
    hotel.metaTitle ?? `${hotel.name}, ${hotel.area}, Lagos — RoomFinder`;
  const stayWord = hotel.type === "Apartment" ? "an apartment" : "a hotel";
  const description =
    hotel.metaDescription ??
    `${hotel.name} — ${stayWord} stay in ${hotel.area}, Lagos. From ₦${hotel.pricePerNight.toLocaleString()} per night (indicative price).`;
  return {
    title,
    description,
    alternates: { canonical: `/hotels/${hotel.slug}` },
    openGraph: {
      title,
      description,
      url: `/hotels/${hotel.slug}`,
      // No OG image for hotels without a sourced photo — the local
      // placeholder SVG is not a real photo of the hotel.
      ...(hotel.imageMissing
        ? {}
        : { images: [{ url: hotel.image, alt: hotel.name }] }),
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
  const hotel = await getDirectoryPropertyBySlug(slug);

  if (!hotel) {
    notFound();
  }

  // Verified hotels keep the bookable view. Every other status gets
  // the directory view — guide content, contact details and a claim
  // call to action, with a clear "not yet available to book" note.
  if (hotel.verificationStatus !== "verified") {
    const directory = await getDirectoryProperties();
    const similar = directory
      .filter((h) => h.slug !== hotel.slug)
      .sort((a, b) => {
        const aScore = (a.city === hotel.city ? 2 : 0) + (a.type === hotel.type ? 1 : 0);
        const bScore = (b.city === hotel.city ? 2 : 0) + (b.type === hotel.type ? 1 : 0);
        return bScore - aScore || a.name.localeCompare(b.name);
      })
      .slice(0, 3);
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": hotel.type === "Apartment" ? "Apartment" : "Hotel",
      name: hotel.name,
      description: hotel.description,
      ...(hotel.imageMissing ? {} : { image: hotel.image }),
      address: {
        "@type": "PostalAddress",
        streetAddress: hotel.address ?? undefined,
        addressLocality: hotel.area,
        addressRegion: "Lagos",
        addressCountry: "NG",
      },
      priceRange: `from ₦${hotel.pricePerNight.toLocaleString()}`,
      ...(hotel.starsConfirmed !== false
        ? { starRating: { "@type": "Rating", ratingValue: hotel.stars } }
        : {}),
    };
    return (
      <main className="min-h-screen bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <DirectoryHotelDetails hotel={hotel} similar={similar} />
      </main>
    );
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
    "@type": hotel.type === "Apartment" ? "Apartment" : "Hotel",
    name: hotel.name,
    description: hotel.description,
    ...(hotel.imageMissing ? {} : { image: hotel.image }),
    address: {
      "@type": "PostalAddress",
      streetAddress: hotel.address ?? undefined,
      addressLocality: hotel.area,
      addressRegion: "Lagos",
      addressCountry: "NG",
    },
    priceRange: `₦${minPrice.toLocaleString()} - ₦${maxPrice.toLocaleString()}`,
    // No guest reviews yet: no aggregate rating, so search engines
    // never show an invented score for a real hotel.
    ...(hotel.reviewsCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: hotel.rating,
            reviewCount: hotel.reviewsCount,
            bestRating: 10,
          },
        }
      : {}),
    ...(hotel.starsConfirmed !== false
      ? { starRating: { "@type": "Rating", ratingValue: hotel.stars } }
      : {}),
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
