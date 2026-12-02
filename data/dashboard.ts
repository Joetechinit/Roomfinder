import type {
  BookingSource,
  DemoBooking,
  DemoCustomer,
  DemoNotification,
  DemoPendingProperty,
  DemoPromo,
  DemoReservation,
  MonthlyEarning,
  OwnerProperty,
} from "@/types";
import { hotels } from "@/data/hotels";
import { getRoomsForHotel } from "@/data/rooms";
import { priceBreakdown } from "@/lib/utils";

/**
 * DEMONSTRATION DATA for the Phase 4 dashboards — invented examples,
 * never real customers, bookings or earnings.
 */

export const DEMO_BOOKINGS_KEY = "roomfinder-demo-bookings";
export const PROFILE_KEY = "roomfinder-profile";

/** Change event fired after demo bookings are written, so every
 *  useSyncExternalStore reader refreshes. */
export const DEMO_BOOKINGS_EVENT = "roomfinder:bookings-changed";

/**
 * Read the stored demo bookings. The snapshot is cached by the raw
 * string so useSyncExternalStore gets a stable reference.
 * Client-only — never call during server render.
 */
let cachedBookings: DemoBooking[] | null = null;
let cachedBookingsRaw = "";

export function readDemoBookings(): DemoBooking[] {
  let raw = "";
  try {
    raw = localStorage.getItem(DEMO_BOOKINGS_KEY) ?? "";
  } catch {
    raw = "";
  }
  if (raw === cachedBookingsRaw && cachedBookings !== null) return cachedBookings;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedBookings = Array.isArray(parsed) ? (parsed as DemoBooking[]) : [];
  } catch {
    cachedBookings = [];
  }
  cachedBookingsRaw = raw;
  return cachedBookings;
}

export function subscribeDemoBookings(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(DEMO_BOOKINGS_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(DEMO_BOOKINGS_EVENT, onChange);
  };
}

/** Persist demo bookings and notify every reader. Event handlers only. */
export function writeDemoBookings(list: DemoBooking[]): void {
  const raw = JSON.stringify(list);
  try {
    localStorage.setItem(DEMO_BOOKINGS_KEY, raw);
  } catch {
    // Demo storage unavailable — callers keep their in-memory view.
  }
  cachedBookings = list;
  cachedBookingsRaw = raw;
  window.dispatchEvent(new Event(DEMO_BOOKINGS_EVENT));
}

/** Pure date maths on YYYY-MM-DD strings — safe to call anywhere. */
export function addDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().split("T")[0];
}

/** Classify a demo booking as upcoming, completed or cancelled. */
export function bookingKind(
  b: DemoBooking,
  today: string
): "upcoming" | "completed" | "cancelled" {
  const status = b.status.toLowerCase();
  if (status.includes("cancel")) return "cancelled";
  if (status.includes("complete")) return "completed";
  return b.checkIn >= today ? "upcoming" : "completed";
}

/**
 * Seeded demo bookings, dated relative to `today` so the
 * upcoming/history split is always correct. Totals use the shared
 * priceBreakdown helper so they agree with the checkout maths.
 */
export function seedDemoBookings(today: string): DemoBooking[] {
  const mk = (
    reference: string,
    hotelIndex: number,
    roomName: string,
    roomPrice: number,
    inDays: number,
    nights: number,
    guests: number,
    status: string,
    paymentMethod: DemoBooking["paymentMethod"],
    paymentMethodLabel: string
  ): DemoBooking => {
    const hotel = hotels[hotelIndex];
    return {
      reference,
      hotelSlug: hotel.slug,
      hotelName: hotel.name,
      hotelImage: hotel.image,
      city: hotel.city,
      area: hotel.area,
      roomName,
      checkIn: addDaysISO(today, inDays),
      checkOut: addDaysISO(today, inDays + nights),
      nights,
      guests,
      rooms: 1,
      guestName: "Adaeze Okafor",
      guestEmail: "adaeze@example.com",
      total: priceBreakdown(roomPrice, nights, 1).total,
      paymentMethod,
      paymentMethodLabel,
      status,
      createdAt: `${addDaysISO(today, inDays - 14)}T10:00:00.000Z`,
    };
  };

  return [
    mk(
      "RF-DEMO01",
      0,
      "Deluxe Room",
      hotels[0].pricePerNight,
      12,
      3,
      2,
      "Confirmed",
      "paystack",
      "Paystack"
    ),
    mk(
      "RF-DEMO02",
      4,
      "Executive Suite",
      Math.round(hotels[4].pricePerNight * 1.6),
      28,
      2,
      2,
      "Confirmed",
      "pay-at-hotel",
      "Pay at hotel"
    ),
    mk(
      "RF-DEMO03",
      6,
      "Standard Room",
      Math.round(hotels[6].pricePerNight * 0.85),
      -25,
      3,
      2,
      "Completed",
      "flutterwave",
      "Flutterwave"
    ),
    mk(
      "RF-DEMO04",
      3,
      "Deluxe Room",
      hotels[3].pricePerNight,
      -8,
      2,
      1,
      "Cancelled",
      "bank-transfer",
      "Bank transfer"
    ),
  ];
}

/** Demo customers for the admin dashboard. */
export const demoCustomers: DemoCustomer[] = [
  { id: 1, name: "Adaeze Okafor", email: "adaeze@example.com", phone: "+234 803 555 0142", city: "Lagos", bookings: 7, totalSpent: 1485000, joined: "2026-03-14", status: "Active" },
  { id: 2, name: "Chinedu Eze", email: "chinedu.eze@example.com", phone: "+234 809 555 0177", city: "Abuja", bookings: 5, totalSpent: 962000, joined: "2026-04-02", status: "Active" },
  { id: 3, name: "Fatima Bello", email: "fatima.bello@example.com", phone: "+234 805 555 0119", city: "Kano", bookings: 4, totalSpent: 588000, joined: "2026-05-21", status: "Active" },
  { id: 4, name: "Emeka Nwosu", email: "emeka.nwosu@example.com", phone: "+234 813 555 0163", city: "Enugu", bookings: 3, totalSpent: 412000, joined: "2026-06-08", status: "Active" },
  { id: 5, name: "Tolu Adeyemi", email: "tolu.adeyemi@example.com", phone: "+234 807 555 0191", city: "Ibadan", bookings: 2, totalSpent: 231000, joined: "2026-08-17", status: "New" },
  { id: 6, name: "Grace Etim", email: "grace.etim@example.com", phone: "+234 810 555 0128", city: "Uyo", bookings: 1, totalSpent: 98000, joined: "2026-11-26", status: "New" },
];

/**
 * Demo reservations for the partner dashboard, dated relative to
 * `today`. The partner's property is Lekki Crest Hotel.
 */
export function seedPartnerReservations(today: string): DemoReservation[] {
  const rooms = getRoomsForHotel(hotels[1]);
  const mk = (
    id: string,
    reference: string,
    guestName: string,
    roomIndex: number,
    inDays: number,
    nights: number,
    guests: number,
    source: string,
    status: DemoReservation["status"]
  ): DemoReservation => {
    const room = rooms[roomIndex];
    return {
      id,
      reference,
      guestName,
      roomName: room.name,
      checkIn: addDaysISO(today, inDays),
      checkOut: addDaysISO(today, inDays + nights),
      guests,
      total: priceBreakdown(room.pricePerNight, nights, 1).total,
      source,
      status,
    };
  };
  return [
    mk("r1", "RF-P1001", "Adaeze Okafor", 1, 2, 3, 2, "RoomFinder", "Confirmed"),
    mk("r2", "RF-P1002", "Chinedu Eze", 2, 5, 2, 3, "Google", "Confirmed"),
    mk("r3", "RF-P1003", "Fatima Bello", 0, -1, 2, 2, "Instagram", "Checked in"),
    mk("r4", "RF-P1004", "Emeka Nwosu", 1, -6, 4, 2, "RoomFinder", "Checked out"),
    mk("r5", "RF-P1005", "Tolu Adeyemi", 0, 9, 2, 1, "Referral", "Confirmed"),
    mk("r6", "RF-P1006", "Grace Etim", 2, -12, 3, 4, "Google", "Checked out"),
    mk("r7", "RF-P1007", "Ibrahim Musa", 1, 15, 2, 2, "RoomFinder", "Confirmed"),
    mk("r8", "RF-P1008", "Ngozi Obi", 0, -3, 1, 1, "Instagram", "Cancelled"),
  ];
}

/** Demo properties awaiting approval in the admin queue. */
export const demoPendingProperties: DemoPendingProperty[] = [
  { id: 1, name: "Uyo Grand Suites", owner: "Grace Etim", city: "Uyo", area: "Ewet Housing", type: "Luxury", rooms: 42, submitted: "2026-11-30", status: "Pending" },
  { id: 2, name: "Abeokuta Heritage Lodge", owner: "Tolu Adeyemi", city: "Abeokuta", area: "Iberekodo", type: "Boutique", rooms: 18, submitted: "2026-11-28", status: "Pending" },
  { id: 3, name: "Jos Plateau View Hotel", owner: "Ibrahim Musa", city: "Jos", area: "Rayfield", type: "Resort", rooms: 56, submitted: "2026-11-25", status: "Pending" },
  { id: 4, name: "Onitsha Riverside Inn", owner: "Ngozi Obi", city: "Onitsha", area: "GRA", type: "Budget", rooms: 30, submitted: "2026-11-22", status: "Approved" },
];

/** Demo promotion codes — mirrors every code on the Deals page. */
export const demoPromos: DemoPromo[] = [
  { id: 1, code: "WELCOME10", discountPct: 10, description: "10% off your first booking", expiry: "2027-03-31", uses: 128, active: true },
  { id: 2, code: "STAYCATION20", discountPct: 20, description: "20% off weekend stays in Lagos", expiry: "2027-01-31", uses: 64, active: true },
  { id: 3, code: "DECEMBER15", discountPct: 15, description: "15% off December getaways", expiry: "2026-12-31", uses: 91, active: true },
  { id: 4, code: "ABUJA25", discountPct: 25, description: "25% off Abuja hotels, midweek only", expiry: "2026-10-31", uses: 37, active: false },
  { id: 5, code: "LAGOS30", discountPct: 30, description: "30% off Lagos Continental Suites", expiry: "2026-12-31", uses: 73, active: true },
  { id: 6, code: "ENUGU15", discountPct: 15, description: "15% off Enugu Hills Resort", expiry: "2027-02-28", uses: 42, active: true },
  { id: 7, code: "CALABAR20", discountPct: 20, description: "20% off Calabar Marina Resort", expiry: "2027-01-31", uses: 58, active: true },
];

/** Demo notifications for the customer dashboard. */
export const demoNotifications: DemoNotification[] = [
  { id: 1, title: "Your Lagos stay is coming up", body: "Check-in at Lagos Continental Suites is in 12 days. Your Deluxe Room is ready — free cancellation until 48 hours before check-in.", date: "2026-12-01", read: false, kind: "booking" },
  { id: 2, title: "Price drop in Abuja", body: "Abuja Hillside Hotel is 15% cheaper for your saved dates. Your Executive Suite now starts from ₦178,500 per night.", date: "2026-11-29", read: false, kind: "offer" },
  { id: 3, title: "Booking confirmed — Enugu Hills Resort", body: "Your 3-night stay at Enugu Hills Resort is confirmed. Reference RF-DEMO03. We hope you enjoyed the hills!", date: "2026-11-10", read: true, kind: "booking" },
  { id: 4, title: "Welcome to RoomFinder", body: "Your account is set up. Save hotels you love, track bookings and earn loyalty points on every stay.", date: "2026-11-05", read: true, kind: "info" },
];

/** Demo monthly earnings for the partner dashboard (Jan–Dec 2026). */
export const demoMonthlyEarnings: MonthlyEarning[] = [
  { month: "Jan", earnings: 1840000, bookings: 21 },
  { month: "Feb", earnings: 2120000, bookings: 24 },
  { month: "Mar", earnings: 2460000, bookings: 28 },
  { month: "Apr", earnings: 2310000, bookings: 26 },
  { month: "May", earnings: 2780000, bookings: 31 },
  { month: "Jun", earnings: 2950000, bookings: 34 },
  { month: "Jul", earnings: 3420000, bookings: 39 },
  { month: "Aug", earnings: 3680000, bookings: 42 },
  { month: "Sep", earnings: 3240000, bookings: 37 },
  { month: "Oct", earnings: 3510000, bookings: 40 },
  { month: "Nov", earnings: 3890000, bookings: 44 },
  { month: "Dec", earnings: 4270000, bookings: 48 },
];

/** Demo booking-source split for partner analytics. */
export const demoBookingSources: BookingSource[] = [
  { source: "RoomFinder search", share: 42, bookings: 168 },
  { source: "Google", share: 28, bookings: 112 },
  { source: "Instagram", share: 18, bookings: 72 },
  { source: "Referrals", share: 12, bookings: 48 },
];

/**
 * The demo hotel-owner's property (Lekki Crest Hotel) plus the shape
 * used when the owner adds a property of their own.
 */
export function getOwnerProperty(): OwnerProperty {
  const hotel = hotels[1];
  return {
    id: hotel.slug,
    name: hotel.name,
    city: hotel.city,
    area: hotel.area,
    type: hotel.type,
    stars: hotel.stars,
    rating: hotel.rating,
    reviewsCount: hotel.reviewsCount,
    pricePerNight: hotel.pricePerNight,
    image: hotel.image,
    facilities: hotel.facilities,
    description: hotel.description,
    status: "Live",
  };
}

/** African countries for the admin country table — Nigeria is live, the rest are preparation. */
export const demoCountries: { name: string; code: string; status: "Active" | "Coming soon"; properties: number }[] = [
  { name: "Nigeria", code: "NG", status: "Active", properties: 4990 },
  { name: "Ghana", code: "GH", status: "Coming soon", properties: 0 },
  { name: "Kenya", code: "KE", status: "Coming soon", properties: 0 },
  { name: "South Africa", code: "ZA", status: "Coming soon", properties: 0 },
  { name: "Egypt", code: "EG", status: "Coming soon", properties: 0 },
  { name: "Morocco", code: "MA", status: "Coming soon", properties: 0 },
  { name: "Rwanda", code: "RW", status: "Coming soon", properties: 0 },
];
