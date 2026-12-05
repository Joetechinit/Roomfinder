import Link from "next/link";
import { Globe, MessageCircle } from "lucide-react";
import type { Hotel } from "@/types";
import { VerifiedBadge } from "@/components/claims/VerifiedBadge";

/**
 * Shared detail-page sections, mirroring the Easy Hotel Search
 * detail page Joel pointed at (screenshots 2026-12-04): a dark navy
 * action bar, a Contact Details block, a Location map and a tags
 * line — in RoomFinder's own navy/blue/gold branding.
 *
 * Contact goes through RoomFinder, not the hotel's own phone:
 * no phone number is shown anywhere on the detail page. Email is
 * always info@roomfinder.com.ng and WhatsApp is Joetech's link
 * (https://wa.me/message/RKDWPWCNYQKTG1). The website and
 * check-in/out rows still render ONLY where verified — a missing
 * website or check-in/out time simply omits that row or button.
 */

// RoomFinder's central contact for every hotel detail page.
export const ROOMFINDER_CONTACT_EMAIL = "info@roomfinder.com.ng";
export const ROOMFINDER_WHATSAPP_URL =
  "https://wa.me/message/RKDWPWCNYQKTG1";

/**
 * The dark navy action bar: green WhatsApp pill and white-outline
 * Visit website pill — then the claim line for unclaimed hotels
 * ("Prices and availability are confirmed directly with the hotel.
 * Own this hotel? Claim this listing."), or the gold Verified badge
 * for verified hotels. No phone number is shown.
 */
export function HotelActionBar({
  hotel,
  verified,
}: {
  hotel: Hotel;
  verified: boolean;
}) {
  return (
    <div className="mt-6 rounded-3xl bg-navy-900 px-5 py-5 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={ROOMFINDER_WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-green-600"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          Chat on WhatsApp
        </a>
        {hotel.website && (
          <a
            href={hotel.website}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border-2 border-white/80 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-navy-900"
          >
            <Globe className="h-4 w-4" aria-hidden />
            Visit website
          </a>
        )}
      </div>
      <div className="mt-4 border-t border-white/10 pt-4">
        {verified ? (
          <VerifiedBadge />
        ) : (
          <p className="text-sm text-white/80">
            Prices and availability are confirmed directly with the hotel.{" "}
            Own this hotel?{" "}
            <Link
              href={`/partner/claim?hotel=${hotel.slug}`}
              className="font-bold text-gold-400 underline decoration-gold-400/60 underline-offset-2 transition-colors hover:text-gold-300"
            >
              Claim this listing.
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

/** Contact Details — email and WhatsApp are RoomFinder's central
 *  contact on every hotel; the hotel's own phone is never shown. */
export function HotelContactDetails({ hotel }: { hotel: Hotel }) {
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Hotel Name", value: hotel.name },
    ...(hotel.address
      ? [{ label: "Address", value: hotel.address }]
      : []),
    {
      label: "Email",
      value: (
        <a
          href={`mailto:${ROOMFINDER_CONTACT_EMAIL}`}
          className="font-medium text-royal-600 hover:underline"
        >
          {ROOMFINDER_CONTACT_EMAIL}
        </a>
      ),
    },
    {
      label: "WhatsApp",
      value: (
        <a
          href={ROOMFINDER_WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-royal-600 hover:underline"
        >
          Chat on WhatsApp
        </a>
      ),
    },
    ...(hotel.website
      ? [
          {
            label: "Official Website",
            value: (
              <a
                href={hotel.website}
                target="_blank"
                rel="noreferrer"
                className="break-all font-medium text-royal-600 hover:underline"
              >
                {hotel.website}
              </a>
            ),
          },
        ]
      : []),
    ...(hotel.checkIn ? [{ label: "Check-in", value: hotel.checkIn }] : []),
    ...(hotel.checkOut
      ? [{ label: "Check-out", value: hotel.checkOut }]
      : []),
  ];
  return (
    <section className="mt-10">
      <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
        Contact Details
      </h2>
      <div className="mt-5 space-y-4">
        {rows.map((row) => (
          <p key={row.label} className="text-base text-slate-600">
            <strong className="font-bold text-navy-900">{row.label}:</strong>{" "}
            {row.value}
          </p>
        ))}
      </div>
    </section>
  );
}

/** Location — a Google Maps embed of the hotel address, no API key. */
export function HotelLocation({ hotel }: { hotel: Hotel }) {
  const query =
    hotel.address ?? `${hotel.name}, ${hotel.area}, Lagos, Nigeria`;
  const encoded = encodeURIComponent(query);
  return (
    <section className="mt-10">
      <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
        Location
      </h2>
      <div className="mt-5 overflow-hidden rounded-2xl border border-mist-200 shadow-sm">
        <iframe
          title={`Map — ${hotel.name}`}
          src={`https://www.google.com/maps?q=${encoded}&output=embed`}
          className="h-[400px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${encoded}`}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-block text-sm font-bold text-royal-600 hover:underline"
      >
        Get Directions
      </a>
    </section>
  );
}

/** Tags derived from the hotel's own data — stars, area, type and
 *  conference facilities. Never invented, never copied. Apartments
 *  get apartment wording, never "Hotel". */
export function hotelTags(hotel: Hotel): string[] {
  const tags: string[] = [];
  const isApartment = hotel.type === "Apartment";
  if (hotel.starsConfirmed !== false && hotel.stars > 0) {
    tags.push(`${hotel.stars}-Star Hotel Lagos Nigeria`);
  }
  tags.push(
    isApartment
      ? `Best Apartments in ${hotel.area} Lagos`
      : `Best Hotels in ${hotel.area} Lagos`
  );
  tags.push(
    isApartment
      ? `Serviced Apartments ${hotel.area}`
      : `Business Hotel ${hotel.area}`
  );
  if (hotel.facilities.includes("Conference rooms")) {
    tags.push("Conference Venue Lagos");
  }
  tags.push(
    isApartment
      ? `Apartment ${hotel.area} Lagos Nigeria`
      : `${hotel.type} Hotel Lagos Nigeria`
  );
  return tags;
}

/** The tags line at the bottom of the detail page. */
export function HotelTags({ hotel }: { hotel: Hotel }) {
  return (
    <p className="mt-10 text-sm leading-relaxed text-slate-500">
      <span className="font-bold text-navy-900">Tags:</span>{" "}
      {hotelTags(hotel).join(", ")}
    </p>
  );
}
