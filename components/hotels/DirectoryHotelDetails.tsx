import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Check,
  ChevronRight,
  Clock,
  Globe,
  Home,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { Hotel } from "@/types";
import { formatNaira } from "@/lib/utils";
import { DirectoryHotelCard } from "@/components/homepage/DirectoryHotelCard";

/**
 * The detail page for an UNCLAIMED hotel — a guide, not a booking
 * page. It shows the editorial guide copy, the hotel's own contact
 * details and a "Claim this hotel" call to action, with a clear
 * "not yet available to book" note. No rooms, no reviews, no booking
 * card: none of those exist until the owner claims the hotel and the
 * RoomFinder team verifies it in person.
 */
export function DirectoryHotelDetails({
  hotel,
  similar,
}: {
  hotel: Hotel;
  similar: Hotel[];
}) {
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
            Not yet available to book on RoomFinder. This hotel is listed
            so its owner can claim it — booking opens only after the
            owner claims it and our team verifies it in person. Read
            the guide below, or contact the hotel directly.
          </span>
        </p>
      </div>

      {/* Title block */}
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
            {hotel.name}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
            {hotel.starsConfirmed !== false && hotel.stars > 0 && (
              <span className="flex items-center gap-0.5" aria-label={`${hotel.stars} star hotel`}>
                {Array.from({ length: hotel.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden />
                ))}
              </span>
            )}
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
              {hotel.address || `${hotel.area}, ${hotel.city}, Nigeria`}
            </span>
          </p>
          {hotel.hotelId && (
            <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-400">
              Hotel ID: <span className="font-mono text-navy-900">{hotel.hotelId}</span>
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-mist-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-slate-400">From</p>
          <p className="text-xl font-extrabold text-navy-900">
            {formatNaira(hotel.pricePerNight)}
            <span className="text-sm font-medium text-slate-500"> / night</span>
          </p>
          <p className="text-xs font-medium text-slate-500">Indicative price</p>
        </div>
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Left column */}
        <div className="min-w-0">
          {/* Photo — the hotel's own official photo, or the clean placeholder */}
          <div className="relative h-72 overflow-hidden rounded-3xl sm:h-96">
            <Image
              src={hotel.image}
              alt={hotel.imageMissing ? `${hotel.name} — photo coming soon` : hotel.name}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
              priority
            />
          </div>
          {hotel.imageMissing && (
            <p className="mt-2 text-xs font-medium text-slate-500">
              Photo coming soon — the hotel&apos;s own photo will appear here once the owner adds one.
            </p>
          )}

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

          {/* Contact the hotel directly */}
          <section className="mt-10">
            <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
              Contact the hotel
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              This hotel is not bookable on RoomFinder yet — reach it directly for
              reservations and enquiries.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {hotel.phone && (
                <a
                  href={`tel:${hotel.phone.replace(/[^+0-9]/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm transition-colors hover:border-royal-600"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50">
                    <Phone className="h-5 w-5 text-royal-600" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-400">Phone</span>
                    <span className="block text-sm font-bold text-navy-900">{hotel.phone}</span>
                  </span>
                </a>
              )}
              {hotel.email && (
                <a
                  href={`mailto:${hotel.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm transition-colors hover:border-royal-600"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50">
                    <Mail className="h-5 w-5 text-royal-600" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-400">Email</span>
                    <span className="block truncate text-sm font-bold text-navy-900">{hotel.email}</span>
                  </span>
                </a>
              )}
              {hotel.website && (
                <a
                  href={hotel.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm transition-colors hover:border-royal-600 sm:col-span-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50">
                    <Globe className="h-5 w-5 text-royal-600" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-400">Official website</span>
                    <span className="block truncate text-sm font-bold text-navy-900">{hotel.website}</span>
                  </span>
                </a>
              )}
            </div>
          </section>
        </div>

        {/* Right column — the claim card, not a booking card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-gold-500/40 bg-gold-50 p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white">
              <Building2 className="h-6 w-6" aria-hidden />
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-navy-900">Own this hotel?</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Claim it and our team will visit, confirm it with you in
              person, and make it bookable for guests — with your photos,
              your rooms and your prices.
            </p>
            <Link
              href={`/partner/claim?hotel=${hotel.slug}`}
              className="mt-5 block rounded-full bg-navy-900 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-royal-600"
            >
              Claim this hotel
            </Link>
            <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-slate-500">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
              Claiming is free. You sign in with your email first, then
              prove the hotel is yours — a registration number and a
              document or a link to one.
            </p>
          </div>
          <div className="mt-4 rounded-2xl bg-navy-900 p-5 text-white">
            <h3 className="text-base font-bold">Why list with RoomFinder?</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                Your hotel is found by guests searching Lagos by name, area or budget
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                A gold &ldquo;Verified by RoomFinder&rdquo; badge once our team visits you
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                Guest bookings without an account — and your own dashboard
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* More directory hotels */}
      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">
            More hotels in Lagos
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Other hotels in the directory — also waiting for their owners to claim them.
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
