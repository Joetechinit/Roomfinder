export type AccommodationType =
  | "Luxury"
  | "Budget"
  | "Resort"
  | "Apartment"
  | "Boutique";

/** Verification state of a property on RoomFinder. Guests may only
 *  BOOK `verified` properties; every other state shows in the
 *  directory as "not yet bookable" so its owner can claim it.
 *  `unclaimed` is the starting state for real hotels added by the
 *  RoomFinder team. */
export type VerificationStatus =
  | "unclaimed"
  | "claim_requested"
  | "verifying"
  | "verified"
  | "rejected";

/** Account role. `hotel_owner` lists and manages properties;
 *  `admin` is Joel and his team; everyone else is a `customer`. */
export type UserRole = "customer" | "hotel_owner" | "admin";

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
  /** Verification state. Undefined on demo data — an unclaimed stay,
   *  listed in the directory but not yet bookable. */
  verificationStatus?: VerificationStatus;
  /** RoomFinder hotel ID, e.g. HTL-7K2Q9X — assigned when the hotel
   *  is listed or claimed; shown on the listing once verified. */
  hotelId?: string;
  /** False when the star rating is disputed or unverified — the site
   *  never displays stars for such a hotel. Defaults to true. */
  starsConfirmed?: boolean;
  /** SEO title (≤60 chars) and description (120–155 chars) for the
   *  hotel's own page. Falls back to generated copy when absent. */
  metaTitle?: string;
  metaDescription?: string;
  /** The hotel's own contact details, shown on its page. */
  phone?: string;
  email?: string;
  website?: string;
  /** Check-in / check-out times as published by the hotel, e.g.
   *  "2:00 PM". Only set where verified — conflicting or unverified
   *  times are omitted, never guessed. */
  checkIn?: string;
  checkOut?: string;
  /** Editorial guide sections (location, rooms, dining, area…). */
  guide?: ArticleSection[];
  /** Price honesty note, e.g. "Prices are indicative — confirm with the hotel." */
  priceNote?: string;
  /** True when no official photo could be sourced — show the clean
   *  placeholder instead of any photo. */
  imageMissing?: boolean;
  /** In-house event halls, with the hotel's own day rates. Only set
   *  where the hotel publishes them (De Phantom Chevron). A hall's
   *  capacity is shown only where the hotel has confirmed it — De
   *  Phantom confirmed Tonia 250 and Stephanie up to 150 (Joel's own
   *  figures, Oct/Nov 2026). */
  eventHalls?: { name: string; pricePerDay: number; capacity?: number }[];
  /** Extra photos, cover first. Undefined on demo data — the detail
   *  page falls back to the cover + room photos. */
  photos?: string[];
  /** Owner-written house policies. Empty on demo data — the site-wide
   *  defaults apply. */
  policies?: string;
  /** Street address. Undefined on demo data. */
  address?: string;
}

/** One claim on a property — an owner proving the hotel is theirs. */
export interface Claim {
  id: string;
  propertyId: string;
  propertySlug: string;
  propertyName: string;
  kind: "existing" | "new";
  claimantId: string;
  claimantName: string;
  claimantPhone: string;
  /** Contact email for verification — required on the claim form. */
  claimantEmail: string;
  /** The claimant's role at the hotel, e.g. Owner, General Manager. */
  claimantRole: string;
  /** CAC / business registration number — required on the claim form. */
  cacNumber: string;
  /** The hotel's official contact (phone or email) for verification. */
  hotelContact: string;
  proofText: string;
  proofUrl: string;
  /** Storage path of an uploaded proof document (private bucket). */
  proofFilePath: string;
  /** The hotel's RoomFinder ID (HTL-XXXXXX), assigned when the claim is filed. */
  hotelId: string;
  status: "pending" | "verifying" | "approved" | "rejected";
  adminNotes: string;
  createdAt: string; // ISO timestamp
}

/** One photo of a property, in display order. */
export interface PropertyPhoto {
  id: string;
  propertyId: string;
  url: string;
  sortOrder: number;
  isPrimary: boolean;
}

/** A property's payout bank details — admin and the owning owner
 *  only. Never shown to guests or other owners. */
export interface PayoutDetails {
  propertyId: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

/** An event hall. Real halls are directory listings (unclaimed,
 *  not yet bookable) until the owner claims and RoomFinder verifies
 *  them — same model as hotels. pricePerDay 0 = price on request
 *  (no verified rate published); rating 0 = no RoomFinder reviews. */
export interface Hall {
  id: number;
  slug: string;
  name: string;
  city: string;
  area: string;
  capacity: number; // max guests, verified setup noted in guide
  rating: number; // guest rating out of 10; 0 = none yet
  reviewsCount: number;
  pricePerDay: number; // NGN; 0 = price on request
  image: string;
  facilities: string[];
  description: string;
  verificationStatus?: VerificationStatus;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  metaTitle?: string;
  metaDescription?: string;
  priceNote?: string;
  guide?: ArticleSection[];
  imageMissing?: boolean;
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
  /** Listed directory properties in this location (derived live). */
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

/** A guest review submitted on a hotel page — stored in the
 *  hotel_reviews table (migration 004) and shown only once an admin
 *  approves it. Rating is 1–5 stars. */
export interface HotelReview {
  id: string;
  hotelSlug: string;
  hotelName: string;
  guestName: string;
  rating: number; // 1–5
  review: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string; // ISO timestamp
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
