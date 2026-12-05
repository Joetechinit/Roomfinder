import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Clock, Home, MapPin } from "lucide-react";
import type { Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";
import { DirectoryHotelCard } from "@/components/homepage/DirectoryHotelCard";
import {
  HotelActionBar,
  HotelContactDetails,
  HotelLocation,
  HotelTags,
} from "@/components/hotels/HotelDetailShared";
import { HotelReviews as ReviewsSection } from "@/components/hotels/HotelReviews";

/**
 * The detail page for an UNCLAIMED hotel — a guide, not a booking
 * page. It mirrors the Easy Hotel Search detail page Joel pointed
 * at: a hero photo banner, the hotel name with its area and address,
 * a dark action bar (call / WhatsApp / visit website, with the claim
 * line inside it), the editorial guide copy, contact details, a
 * location map, reviews and tags. No rooms, no booking card: none
 * of those exist until the owner claims the hotel and the RoomFinder
 * team verifies it in person.
 *
 * The "Not yet available to book" note stays at the top — the one
 * thing a guest must not miss. The claim action lives in the action
 * bar ("Claim this listing"), not on a card.
 */
export function DirectoryHotelDetails({
  hotel,
  similar,
}: {
  hotel: Hotel;
  similar: Hotel[];
}) {
  // Extra photo block only when the hotel has 2+ real photos — never
  // a fake gallery from one photo. Directory hotels carry one photo
  // each today, so this stays hidden until owners add more.
  const realPhotos = (hotel.photos ?? [hotel.image]).filter(
    (src) => src && !src.endsWith(".svg")
  );
  // Apartments read as apartments, not hotels, throughout the page.
  const kind = hotel.type === "Apartment" ? "apartment" : "hotel";
  const kindPlural =
    hotel.type === "Apartment" ? "Apartments" : "Hotels";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 py-5 text-sm text-slate-500">
        <Link href="/" className="flex items-center gap-1 font-medium transition-colors hover:text-royal-600">
          <Home className="h-4 w-4" aria-hidden />
          Home
        </Link>
        <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden />
        <Link href="/hotels" className="font-medium transition-colors hover:text-royal-600">
          Hotels
        </Link>
        <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden />
        <span className="font-medium text-slate-500">{hotel.city}</span>
        <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden />
        <span className="font-bold text-navy-900">{hotel.name}</span>
      </nav>

      {/* Not yet bookable — the one thing a guest must not miss */}
      <div className="rounded-2xl border border-gold-400/60 bg-gold-100 px-4 py-3 sm:px-5">
        <p className="flex items-start gap-2 text-sm font-semibold text-gold-600">
          <Clock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <span>
            Not yet available to book on RoomFinder. This {kind} is listed
            so its owner can claim it — booking opens only after the
            owner claims it and our team verifies it in person. Read
            the guide below, or contact the {kind} directly.
          </span>
        </p>
      </div>

      {/* Hero image banner — the hotel's own official photo, or the
          clean placeholder when no official photo could be sourced */}
      <div className="relative mt-6 h-72 overflow-hidden rounded-3xl sm:h-96">
        <Image
          src={hotel.image}
          alt={hotel.imageMissing ? `${hotel.name} — photo coming soon` : hotel.name}
          fill
          sizes="(max-width: 1024px) 100vw, 1200px"
          className="object-cover"
          priority
        />
      </div>
      {hotel.imageMissing && (
        <p className="mt-2 text-xs font-medium text-slate-500">
          Photo coming soon — the hotel&apos;s own photo will appear here once the owner adds one.
        </p>
      )}

      {/* Title block */}
      <div className="mt-6">
        <h1 className="text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
          {hotel.name}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {kindPlural} in{" "}
          <Link href="/hotels" className="font-bold text-royal-600 hover:underline">
            Lagos ({hotel.area})
          </Link>
        </p>
        <p className="mt-1 flex items-start gap-1 text-sm text-slate-600">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
          {hotel.address || `${hotel.area}, ${hotel.city}, Nigeria`}
        </p>
        {hotel.hotelId && (
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-400">
            Hotel ID: <span className="font-mono text-navy-900">{hotel.hotelId}</span>
          </p>
        )}
      </div>

      {/* Action bar — call / WhatsApp / website, with the claim line */}
      <HotelActionBar hotel={hotel} verified={false} />

      {/* About */}
      <section className="mt-10">
        <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
          About {hotel.name}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">{hotel.description}</p>
        {hotel.priceNote && (
          <p className="mt-3 text-sm font-medium text-slate-500">{hotel.priceNote}</p>
        )}
      </section>

      {/* Guide sections */}
      {(hotel.guide ?? []).map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph, i) => (
            <p key={i} className="mt-3 text-base leading-relaxed text-slate-600">
              {paragraph}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-3 space-y-2">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 text-base text-slate-600">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {/* Amenities */}
      <section className="mt-10">
        <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">Amenities</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {hotel.facilities.map((facility) => (
            <div
              key={facility}
              className="flex items-center gap-3 rounded-2xl border border-mist-200 bg-white px-4 py-3.5 shadow-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50">
                <Check className="h-5 w-5 text-royal-600" aria-hidden />
              </span>
              <span className="text-sm font-semibold text-navy-900">{facility}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Event halls — only where the hotel publishes day rates */}
      {hotel.eventHalls && hotel.eventHalls.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">Event halls</h2>
          <p className="mt-1 text-sm text-slate-500">
            In-house halls for weddings, conferences and corporate events — day-hire
            rates and capacities as published by the hotel.
          </p>
          <div className="mt-5 space-y-3">
            {hotel.eventHalls.map((hall) => (
              <div
                key={hall.name}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-mist-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <p className="text-base font-bold text-navy-900">{hall.name}</p>
                  {hall.capacity ? (
                    <p className="text-sm text-slate-500">
                      {hall.name === "Stephanie Hall" ? "Up to " : ""}
                      {hall.capacity} guests
                    </p>
                  ) : null}
                </div>
                <p className="text-lg font-extrabold text-navy-900">
                  {formatNaira(hall.pricePerDay)}
                  <span className="text-sm font-medium text-slate-500"> / day</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Extra photos — only when the hotel has 2+ real ones */}
      {realPhotos.length > 1 && (
        <section className="mt-10">
          <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
            More photos
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {realPhotos.slice(1).map((src, i) => (
              <div key={src} className="relative h-64 overflow-hidden rounded-2xl">
                <Image
                  src={src}
                  alt={`${hotel.name} — photo ${i + 2}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact details — verified rows only */}
      <HotelContactDetails hotel={hotel} />

      {/* Location map */}
      <HotelLocation hotel={hotel} />

      {/* Reviews — real guest reviews, once approved */}
      <ReviewsSection hotelSlug={hotel.slug} hotelName={hotel.name} />

      {/* Tags, from the hotel's own data */}
      <HotelTags hotel={hotel} />

      {/* More directory hotels */}
      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
            More properties in Lagos
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Other hotels and apartments in the directory — also waiting
            for their owners to claim them.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((h) => (
              <DirectoryHotelCard key={h.slug} hotel={h} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
