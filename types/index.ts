export type AccommodationType =
  | "Luxury"
  | "Budget"
  | "Resort"
  | "Apartment"
  | "Boutique";

export interface Hotel {
  id: number;
  slug: string;
  name: string;
  city: string;
  area: string;
  stars: number; // 3–5
  rating: number; // guest rating out of 10
  reviewsCount: number;
  pricePerNight: number; // NGN
  image: string;
  type: AccommodationType;
  facilities: string[];
  description: string;
}

/** An event hall for hire in Lagos (demonstration data). */
export interface Hall {
  id: number;
  slug: string;
  name: string;
  city: string;
  area: string;
  capacity: number; // max guests
  rating: number; // guest rating out of 10
  reviewsCount: number;
  pricePerDay: number; // NGN
  image: string;
  facilities: string[];
  description: string;
}

export interface DestinationNeighbourhood {
  name: string;
  note: string;
}

export interface Destination {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  image: string;
  /** Demonstration property count — not real inventory. */
  propertiesCount: number;
  /** Short introduction shown on the destination landing page. */
  intro: string;
  /** Popular areas inside the destination. */
  neighbourhoods: DestinationNeighbourhood[];
  /** Best time to visit, in plain words. */
  bestTime: string;
  /** How travellers typically get there. */
  gettingThere: string;
  /** How travellers typically get around once there. */
  gettingAround: string;
}

/** One headed section of a travel-guide article body. */
export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  readTime: string;
  author: string;
  authorRole: string;
  /** Demo popularity figure, used for "Most popular" ordering. */
  views: number;
  body: ArticleSection[];
}

export interface Review {
  id: number;
  hotelSlug: string;
  guestName: string;
  country: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  capacity: number;
  bedType: string;
  sizeSqm: number;
  pricePerNight: number; // NGN
  image: string;
  facilities: string[];
}

/** Demonstration payment methods — no real money ever moves. */
export type PaymentMethodId = "paystack" | "flutterwave" | "bank-transfer" | "pay-at-hotel";

export interface PaymentMethod {
  id: PaymentMethodId;
  name: string;
  tagline: string;
  note: string;
}

/**
 * A demonstration booking stored in localStorage for the account
 * dashboard (Phase 4). Non-sensitive fields only — never card or
 * payment details, never passwords.
 */
export interface DemoBooking {
  reference: string;
  hotelSlug: string;
  hotelName: string;
  hotelImage: string;
  city: string;
  area: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  rooms: number;
  guestName: string;
  guestEmail: string;
  total: number; // NGN
  paymentMethod: PaymentMethodId;
  paymentMethodLabel: string;
  status: string;
  createdAt: string; // ISO timestamp, set in an event handler only
}

/* ---------- Phase 4 dashboard demo data ---------- */

/** Demo customer record for the admin dashboard. */
export interface DemoCustomer {
  id: number;
  name: string;
  email: string;
  phone: string;
  city: string;
  bookings: number;
  totalSpent: number; // NGN
  joined: string; // YYYY-MM-DD
  status: "Active" | "New";
}

/** Demo reservation on the hotel-owner (partner) dashboard. */
export interface DemoReservation {
  id: string;
  reference: string;
  guestName: string;
  roomName: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests: number;
  total: number; // NGN
  source: string;
  status: "Confirmed" | "Checked in" | "Checked out" | "Cancelled";
}

/** Demo property awaiting approval in the admin queue. */
export interface DemoPendingProperty {
  id: number;
  name: string;
  owner: string;
  city: string;
  area: string;
  type: AccommodationType;
  rooms: number;
  submitted: string; // YYYY-MM-DD
  status: "Pending" | "Approved" | "Rejected";
}

/** Demo promotion / discount code. */
export interface DemoPromo {
  id: number;
  code: string;
  discountPct: number;
  description: string;
  expiry: string; // YYYY-MM-DD
  uses: number;
  active: boolean;
}

/** Demo notification for the customer dashboard. */
export interface DemoNotification {
  id: number;
  title: string;
  body: string;
  date: string; // YYYY-MM-DD
  read: boolean;
  kind: "booking" | "offer" | "info";
}

/** One month of demo earnings for the partner dashboard. */
export interface MonthlyEarning {
  month: string;
  earnings: number; // NGN
  bookings: number;
}

/** A discounted stay shown on the Deals & Offers page (demo data). */
export interface Deal {
  id: number;
  hotelSlug: string;
  discountPct: number;
  code: string;
  /** Static validity text — never a live countdown (prerender-safe). */
  validUntil: string;
  tagline: string;
}

/** Demo booking-source split for analytics. */
export interface BookingSource {
  source: string;
  share: number; // percent
  bookings: number;
}

/** A property listed by the demo hotel owner (partner dashboard). */
export interface OwnerProperty {
  id: string;
  name: string;
  city: string;
  area: string;
  type: AccommodationType;
  stars: number;
  rating: number;
  reviewsCount: number;
  pricePerNight: number; // NGN
  image: string;
  facilities: string[];
  description: string;
  status: "Live" | "Under review" | "Draft";
}
