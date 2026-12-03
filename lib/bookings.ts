import type { DemoBooking, PaymentMethodId } from "@/types";

/**
 * Shared mapping from Supabase rows to the DemoBooking shape the
 * dashboards already render. Client-safe: no Supabase import here, so
 * both the server data layer (lib/data.ts) and client pages
 * (app/account) can use it.
 */

/** One row from public.bookings, with the joined property and room. */
export interface DbBookingRow {
  reference: string;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  rooms_booked: number;
  guest_name: string;
  guest_email: string;
  total_amount: number;
  payment_method: string;
  payment_status: string;
  status: string;
  created_at: string;
  properties: {
    name: string;
    slug: string;
    area: string;
    city: string;
    image: string;
  } | null;
  rooms: { name: string } | null;
}

/** Fallback photo when a booking's property row has no image. */
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80";

const PAYMENT_LABELS: Record<string, string> = {
  paystack: "Paystack",
  flutterwave: "Flutterwave",
  "bank-transfer": "Bank transfer",
  "pay-at-hotel": "Pay at hotel",
};

/** Database status (lowercase) → the label the dashboards render. */
export function mapDbStatus(status: string): string {
  switch ((status ?? "").toLowerCase()) {
    case "cancelled":
      return "Cancelled";
    case "completed":
      return "Completed";
    default:
      return "Confirmed";
  }
}

export function mapDbBookingToDemo(row: DbBookingRow): DemoBooking {
  const property = row.properties;
  const room = row.rooms;
  const method = (row.payment_method ?? "paystack") as PaymentMethodId;
  return {
    reference: row.reference,
    hotelSlug: property?.slug ?? "",
    hotelName: property?.name ?? "RoomFinder stay",
    hotelImage: property?.image ?? FALLBACK_IMAGE,
    city: property?.city ?? "Lagos",
    area: property?.area ?? "",
    roomName: room?.name ?? "Room",
    checkIn: row.check_in,
    checkOut: row.check_out,
    nights: row.nights,
    guests: row.guests,
    rooms: row.rooms_booked,
    guestName: row.guest_name,
    guestEmail: row.guest_email,
    total: row.total_amount,
    paymentMethod: method,
    paymentMethodLabel: PAYMENT_LABELS[method] ?? method,
    status: mapDbStatus(row.status),
    createdAt: row.created_at,
  };
}
