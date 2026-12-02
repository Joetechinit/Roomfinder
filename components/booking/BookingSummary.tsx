import Image from "next/image";
import { BedDouble, CalendarDays, MapPin, Star, UsersRound } from "lucide-react";
import type { Hotel, Room } from "@/types";
import { formatDateShort, formatNaira, nightsBetween, priceBreakdown } from "@/lib/utils";

export function BookingSummary({
  hotel,
  room,
  checkIn,
  checkOut,
  guests,
  roomsCount,
}: {
  hotel: Hotel;
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomsCount: number;
}) {
  const nights = nightsBetween(checkIn, checkOut);
  const { subtotal, taxes, serviceFee, total } = priceBreakdown(
    room.pricePerNight,
    nights,
    roomsCount
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-lg shadow-navy-900/5">
      <div className="relative h-44 w-full">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 380px"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-navy-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
          {hotel.type}
        </span>
      </div>

      <div className="p-5">
        <h2 className="text-lg font-extrabold leading-snug text-navy-900">{hotel.name}</h2>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
          {hotel.area}, {hotel.city}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-navy-900">
          <span className="flex items-center gap-0.5">
            {Array.from({ length: hotel.stars }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden />
            ))}
          </span>
          <span className="rounded-md bg-royal-600 px-1.5 py-0.5 text-xs font-bold text-white">
            {hotel.rating.toFixed(1)}
          </span>
          <span className="font-medium text-slate-500">
            · {hotel.reviewsCount.toLocaleString()} reviews
          </span>
        </p>

        <div className="mt-4 space-y-2.5 border-t border-mist-100 pt-4 text-sm">
          <p className="flex items-start gap-2 text-slate-600">
            <BedDouble className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
            <span>
              <span className="font-semibold text-navy-900">{room.name}</span>
              <span className="block text-xs text-slate-500">
                {room.bedType} · {room.sizeSqm} m² · Sleeps {room.capacity}
              </span>
            </span>
          </p>
          <p className="flex items-start gap-2 text-slate-600">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
            <span>
              {checkIn && checkOut ? (
                <>
                  <span className="font-semibold text-navy-900">
                    {formatDateShort(checkIn)} → {formatDateShort(checkOut)}
                  </span>
                  <span className="block text-xs text-slate-500">
                    {nights} night{nights > 1 ? "s" : ""} · Check-in from 2:00 PM · Check-out by 12:00 PM
                  </span>
                </>
              ) : (
                <span className="font-medium text-slate-500">Dates not chosen yet</span>
              )}
            </span>
          </p>
          <p className="flex items-start gap-2 text-slate-600">
            <UsersRound className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
            <span className="font-semibold text-navy-900">
              {guests} guest{guests > 1 ? "s" : ""} · {roomsCount} room{roomsCount > 1 ? "s" : ""}
            </span>
          </p>
        </div>

        <div className="mt-4 space-y-2 border-t border-mist-100 pt-4 text-sm">
          {nights > 0 ? (
            <>
              <div className="flex justify-between text-slate-600">
                <span>
                  {formatNaira(room.pricePerNight)} × {nights} night{nights > 1 ? "s" : ""}
                  {roomsCount > 1 ? ` × ${roomsCount} rooms` : ""}
                </span>
                <span className="font-semibold text-navy-900">{formatNaira(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxes &amp; fees (7.5% VAT, demo)</span>
                <span className="font-semibold text-navy-900">{formatNaira(taxes)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Service fee (demo)</span>
                <span className="font-semibold text-navy-900">{formatNaira(serviceFee)}</span>
              </div>
              <div className="flex justify-between border-t border-mist-100 pt-2 text-base font-extrabold text-navy-900">
                <span>Total</span>
                <span>{formatNaira(total)}</span>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">
              Choose your dates in step 1 to see the full price for your stay.
            </p>
          )}
        </div>

        <p className="mt-3 rounded-xl bg-gold-100 px-3 py-2 text-xs leading-relaxed text-gold-600">
          Demonstration booking — no payment will be taken and no real reservation is made.
        </p>
      </div>
    </div>
  );
}
