"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  Baby,
  Ban,
  Bath,
  BedDouble,
  Briefcase,
  Building2,
  Car,
  Check,
  ChevronRight,
  Clock,
  Coffee,
  CookingPot,
  Dumbbell,
  Home,
  Laptop,
  MapPin,
  Maximize,
  PawPrint,
  ShieldCheck,
  Snowflake,
  Sofa,
  Sparkles,
  Star,
  Trees,
  Tv,
  UsersRound,
  UtensilsCrossed,
  Waves,
  Wifi,
  Wine,
  Ship,
} from "lucide-react";
import type { Hotel, Review, Room } from "@/types";
import type { Attraction } from "@/data/rooms";
import { formatNaira } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { HotelCard } from "@/components/homepage/HotelCard";
import { Gallery } from "@/components/hotels/Gallery";
import { BookingCard } from "@/components/hotels/BookingCard";
import { VerifiedBadge } from "@/components/claims/VerifiedBadge";

const FACILITY_ICONS: Record<string, typeof Wifi> = {
  "Swimming pool": Waves,
  "Free Wi-Fi": Wifi,
  Restaurant: UtensilsCrossed,
  Gym: Dumbbell,
  Spa: Sparkles,
  Parking: Car,
  Bar: Wine,
  Kitchenette: CookingPot,
  "Air conditioning": Snowflake,
  "Conference rooms": Briefcase,
  Gardens: Trees,
  "Boat rides": Ship,
  Breakfast: Coffee,
  "Tea & coffee": Coffee,
  "Flat-screen TV": Tv,
  "En-suite bathroom": Bath,
  "Mini bar": Wine,
  "Work desk": Laptop,
  "City view": Building2,
  "Living room": Sofa,
  Jacuzzi: Bath,
  "Lounge access": Armchair,
};

function FacilityIcon({ name }: { name: string }) {
  const Icon = FACILITY_ICONS[name] ?? Check;
  return <Icon className="h-5 w-5 text-royal-600" aria-hidden />;
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
    </div>
  );
}

export function HotelDetails({
  hotel,
  rooms,
  reviews,
  attractions,
  similar,
  photos,
  verified = false,
}: {
  hotel: Hotel;
  rooms: Room[];
  reviews: Review[];
  attractions: Attraction[];
  similar: Hotel[];
  /** Owner-uploaded photos, cover first. Falls back to the cover
   *  plus room photos when the property has none yet. */
  photos?: string[] | null;
  /** Show the "Verified by RoomFinder" badge — only ever true for a
   *  truly verified property. Defaults to false: no badge unless the
   *  caller proves the hotel was verified in person. */
  verified?: boolean;
}) {
  const [selectedRoom, setSelectedRoom] = useState<Room>(rooms[1] ?? rooms[0]);
  const galleryImages =
    photos && photos.length > 0
      ? photos
      : [hotel.image, ...rooms.map((r) => r.image)];
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : hotel.rating.toFixed(1);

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

      {/* Title block */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              {hotel.name}
            </h1>
            {verified && <VerifiedBadge />}
          </div>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
            {hotel.starsConfirmed !== false && (
              <span className="flex items-center gap-0.5" aria-label={`${hotel.stars} star hotel`}>
                {Array.from({ length: hotel.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden />
                ))}
              </span>
            )}
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
              {hotel.area}, {hotel.city}, Nigeria
            </span>
          </p>
        </div>
        {hotel.reviewsCount > 0 ? (
          <div className="flex items-center gap-3 rounded-2xl border border-mist-200 bg-white px-4 py-3 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-600 text-lg font-extrabold text-white">
              {hotel.rating.toFixed(1)}
            </span>
            <span>
              <span className="block text-sm font-bold text-navy-900">
                {hotel.rating >= 9 ? "Excellent" : hotel.rating >= 8 ? "Very good" : "Good"}
              </span>
              <span className="block text-xs text-slate-500">
                {hotel.reviewsCount.toLocaleString()} verified guest reviews
              </span>
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-2xl border border-mist-200 bg-white px-4 py-3 shadow-sm">
            <span className="block text-sm font-bold text-navy-900">
              Newly verified — no reviews yet
            </span>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Left column */}
        <div className="min-w-0">
          <Gallery images={galleryImages} hotelName={hotel.name} />

          {/* About */}
          <section className="mt-10">
            <SectionHeading title={`About ${hotel.name}`} />
            <p className="text-base leading-relaxed text-slate-600">{hotel.description}</p>
            {hotel.policies && (
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-600">
                {hotel.policies}
              </p>
            )}
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Guests enjoy a warm welcome, attentive service and easy access to the best of{" "}
              {hotel.city} — whether you are visiting for business, a family holiday or a
              weekend away. Every stay includes the facilities below, and our team is on hand
              around the clock.
            </p>
          </section>

          {/* Amenities */}
          <section className="mt-10">
            <SectionHeading title="Amenities" subtitle="Everything included in your stay" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {hotel.facilities.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-3 rounded-2xl border border-mist-200 bg-white px-4 py-3.5 shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50">
                    <FacilityIcon name={facility} />
                  </span>
                  <span className="text-sm font-semibold text-navy-900">{facility}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Rooms */}
          <section className="mt-10" id="rooms">
            <SectionHeading
              title="Rooms & suites"
              subtitle="Choose the room that fits your trip — prices are per night"
            />
            <div className="space-y-5">
              {rooms.map((room) => {
                const selected = selectedRoom.id === room.id;
                return (
                  <article
                    key={room.id}
                    className={cn(
                      "overflow-hidden rounded-2xl border bg-white shadow-sm transition-all",
                      selected
                        ? "border-royal-600 ring-2 ring-royal-600/20"
                        : "border-mist-200 hover:shadow-lg"
                    )}
                  >
                    <div className="grid sm:grid-cols-[240px_1fr]">
                      <div className="relative h-48 sm:h-full sm:min-h-52">
                        <Image
                          src={room.image}
                          alt={room.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-cover"
                        />
                        {selected && (
                          <span className="absolute left-3 top-3 rounded-full bg-royal-600 px-3 py-1 text-xs font-bold text-white shadow">
                            Selected
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <h3 className="text-lg font-bold text-navy-900">{room.name}</h3>
                          <p className="text-right">
                            <span className="text-xl font-extrabold text-navy-900">
                              {formatNaira(room.pricePerNight)}
                            </span>
                            <span className="block text-xs font-medium text-slate-500">per night</span>
                          </p>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{room.description}</p>
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <UsersRound className="h-4 w-4 text-royal-600" aria-hidden />
                            Sleeps {room.capacity}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <BedDouble className="h-4 w-4 text-royal-600" aria-hidden />
                            {room.bedType}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Maximize className="h-4 w-4 text-royal-600" aria-hidden />
                            {room.sizeSqm} m²
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {room.facilities.map((f) => (
                            <span
                              key={f}
                              className="rounded-full bg-mist-100 px-2.5 py-1 text-[0.7rem] font-semibold text-slate-600"
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-mist-100 pt-4">
                          <p className="text-xs text-slate-500">
                            Free cancellation until 48 hours before check-in (demo policy)
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelectedRoom(room)}
                            aria-pressed={selected}
                            className={cn(
                              "shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors",
                              selected
                                ? "bg-royal-600 text-white"
                                : "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white"
                            )}
                          >
                            {selected ? "Selected" : "Select room"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Reviews */}
          <section className="mt-10">
            <SectionHeading
              title="What guests say"
              subtitle={`${reviews.length} recent reviews · average ${averageRating} out of 10 (demonstration reviews)`}
            />
            <div className="space-y-4">
              {reviews.map((review) => (
                <article key={review.id} className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-extrabold text-white">
                      {review.guestName.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-navy-900">{review.guestName}</p>
                        <span className="text-xs text-slate-400">· {review.country}</span>
                        <span className="ml-auto flex items-center gap-1 rounded-lg bg-royal-600 px-2 py-0.5 text-xs font-bold text-white">
                          {review.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">{review.date}</p>
                      <h3 className="mt-2 text-base font-bold text-navy-900">{review.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{review.comment}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Policies */}
          <section className="mt-10">
            <SectionHeading title="Good to know" subtitle="Check-in, check-out and house policies" />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-navy-900">Check-in / Check-out</p>
                  <p className="mt-0.5 text-sm text-slate-600">Check-in from 2:00 PM · Check-out until 12:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-navy-900">Free cancellation</p>
                  <p className="mt-0.5 text-sm text-slate-600">Cancel free of charge until 48 hours before check-in (demo policy).</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm">
                <Baby className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-navy-900">Children welcome</p>
                  <p className="mt-0.5 text-sm text-slate-600">Children of all ages are welcome. Cots are available on request.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm">
                <PawPrint className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-navy-900">Pets &amp; smoking</p>
                  <p className="mt-0.5 text-sm text-slate-600">Pets are not allowed. All rooms are non-smoking.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm sm:col-span-2">
                <Ban className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
                <div>
                  <p className="text-sm font-bold text-navy-900">Payment</p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    No payment is taken on this demonstration site. When the booking system goes
                    live, payment will be by card or bank transfer through Paystack.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Nearby attractions */}
          <section className="mt-10">
            <SectionHeading title={`Explore around ${hotel.city}`} subtitle="Popular places near this hotel" />
            <div className="grid gap-3 sm:grid-cols-2">
              {attractions.map((a) => (
                <div
                  key={a.name}
                  className="flex items-start gap-3 rounded-2xl border border-mist-200 bg-white p-4 shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100">
                    <MapPin className="h-5 w-5 text-gold-600" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy-900">{a.name}</p>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {a.distanceKm} km away · {a.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right column — sticky booking card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BookingCard
            hotel={hotel}
            rooms={rooms}
            selectedRoom={selectedRoom}
            onSelectRoom={setSelectedRoom}
          />
          <div className="mt-4 rounded-2xl bg-navy-900 p-5 text-white">
            <h3 className="text-base font-bold">Why book with RoomFinder?</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                Best-price promise on Nigerian stays
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                Free cancellation on most rooms
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                Pay securely when booking opens
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                Support in English, 7 days a week
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Similar hotels */}
      {similar.length > 0 && (
        <section className="mt-14">
          <SectionHeading
            title="You may also like"
            subtitle="More stays in the same city or of the same kind"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
