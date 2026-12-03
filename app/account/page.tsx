"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BedDouble,
  Bell,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Heart,
  History,
  Info,
  LayoutDashboard,
  MapPin,
  Search,
  Tag,
  UserRound,
  Users,
} from "lucide-react";
import type { DemoBooking, DemoNotification } from "@/types";
import { hotels } from "@/data/hotels";
import {
  PROFILE_KEY,
  bookingKind,
  demoNotifications,
  readDemoBookings,
  seedDemoBookings,
  subscribeDemoBookings,
  writeDemoBookings,
} from "@/data/dashboard";
import {
  DashboardShell,
  type DashboardNavItem,
} from "@/components/dashboard/DashboardShell";
import {
  DemoNote,
  EmptyState,
  Modal,
  SearchInput,
  SectionCard,
  StatCard,
  StatusBadge,
  errorCls,
  inputCls,
  labelCls,
} from "@/components/dashboard/ui";
import { HotelCard } from "@/components/homepage/HotelCard";
import {
  cn,
  formatDateShort,
  formatNaira,
  getTodayServerSnapshot,
  getTodaySnapshot,
} from "@/lib/utils";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { mapDbBookingToDemo, type DbBookingRow } from "@/lib/bookings";

/* ---------- Favourites (same pattern as HotelCard) ---------- */

const FAVOURITES_KEY = "roomfinder-favourites";
const FAVOURITES_EVENT = "roomfinder:favourites-changed";

/**
 * Read the saved favourites. The snapshot is cached by the raw string
 * so useSyncExternalStore gets a stable reference: JSON.parse returns
 * a new array every call, and an unstable snapshot makes React
 * re-render forever (minified React error #185, "Maximum update
 * depth exceeded") and the page crashes in the browser.
 * Client-only — never call during server render.
 */
let cachedFavourites: string[] | null = null;
let cachedFavouritesRaw = "";

function readFavourites(): string[] {
  let raw = "";
  try {
    raw = localStorage.getItem(FAVOURITES_KEY) ?? "";
  } catch {
    raw = "";
  }
  if (raw === cachedFavouritesRaw && cachedFavourites !== null) {
    return cachedFavourites;
  }
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedFavourites = Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    cachedFavourites = [];
  }
  cachedFavouritesRaw = raw;
  return cachedFavourites;
}

/** Shared empty server snapshot so hydration never sees a new array. */
const EMPTY_FAVOURITES: string[] = [];

function subscribeFavourites(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(FAVOURITES_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(FAVOURITES_EVENT, onChange);
  };
}

/* ---------- Stored profile (same pattern as favourites) ---------- */

const PROFILE_EVENT = "roomfinder:profile-changed";

let cachedProfile: ProfileForm | null = null;
let cachedProfileRaw = "";

function readProfile(): ProfileForm | null {
  let raw = "";
  try {
    raw = localStorage.getItem(PROFILE_KEY) ?? "";
  } catch {
    raw = "";
  }
  if (raw === cachedProfileRaw && cachedProfile !== null) return cachedProfile;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === "object") {
      const p = parsed as Partial<ProfileForm>;
      cachedProfile = {
        name: typeof p.name === "string" && p.name ? p.name : DEFAULT_PROFILE.name,
        email: typeof p.email === "string" && p.email ? p.email : DEFAULT_PROFILE.email,
        phone: typeof p.phone === "string" && p.phone ? p.phone : DEFAULT_PROFILE.phone,
        city: typeof p.city === "string" && p.city ? p.city : DEFAULT_PROFILE.city,
      };
    } else {
      cachedProfile = null;
    }
  } catch {
    cachedProfile = null;
  }
  cachedProfileRaw = raw;
  return cachedProfile;
}

function subscribeProfile(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(PROFILE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(PROFILE_EVENT, onChange);
  };
}

/* ---------- Sections ---------- */

type SectionId =
  | "overview"
  | "bookings"
  | "upcoming"
  | "history"
  | "saved"
  | "profile"
  | "notifications";

const SECTION_META: Record<SectionId, { title: string; subtitle: string }> = {
  overview: {
    title: "Welcome back, Adaeze",
    subtitle: "Here's a quick look at your trips, stays and saved hotels.",
  },
  bookings: {
    title: "My bookings",
    subtitle: "Every booking on this demo account — view the details or cancel an upcoming stay.",
  },
  upcoming: {
    title: "Upcoming trips",
    subtitle: "Stays you still have to look forward to.",
  },
  history: {
    title: "Booking history",
    subtitle: "Stays you've completed, and bookings that were cancelled.",
  },
  saved: {
    title: "Saved hotels",
    subtitle: "Hotels you've tapped the heart on — ready for your next trip.",
  },
  profile: {
    title: "Profile settings",
    subtitle: "Your contact details for bookings on this demo account.",
  },
  notifications: {
    title: "Notifications",
    subtitle: "Booking updates, offers and news from RoomFinder.",
  },
};

interface ProfileForm {
  name: string;
  email: string;
  phone: string;
  city: string;
}

const DEFAULT_PROFILE: ProfileForm = {
  name: "Adaeze Okafor",
  email: "adaeze@example.com",
  phone: "+234 803 555 0142",
  city: "Lagos",
};

/* ---------- Shared bookings table ---------- */

function BookingTable({
  bookings,
  today,
  onView,
  onCancel,
  confirmingRef,
  onArmCancel,
  emptyTitle,
  emptyBody,
}: {
  bookings: DemoBooking[];
  /** YYYY-MM-DD from state — used to show Cancel only on upcoming stays. */
  today: string;
  onView: (b: DemoBooking) => void;
  onCancel: (reference: string) => void;
  confirmingRef: string | null;
  onArmCancel: (reference: string | null) => void;
  emptyTitle: string;
  emptyBody: string;
}) {
  if (bookings.length === 0) {
    return (
      <EmptyState
        icon={CalendarDays}
        title={emptyTitle}
        body={emptyBody}
        action={
          <Link
            href="/hotels"
            className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
          >
            Find hotels
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Link>
        }
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-wide text-slate-500">
            <th className="pb-3 pr-4 font-bold">Hotel</th>
            <th className="pb-3 pr-4 font-bold">Dates</th>
            <th className="pb-3 pr-4 font-bold">Room</th>
            <th className="pb-3 pr-4 font-bold">Guests</th>
            <th className="pb-3 pr-4 font-bold">Total</th>
            <th className="pb-3 pr-4 font-bold">Status</th>
            <th className="pb-3 font-bold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => {
            const confirming = confirmingRef === b.reference;
            // Only upcoming stays can be cancelled — completed and
            // cancelled bookings get View only.
            const cancellable = today ? bookingKind(b, today) === "upcoming" : false;
            return (
              <tr key={b.reference} className="border-t border-mist-100 align-top">
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-3">
                    <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={b.hotelImage}
                        alt={b.hotelName}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </span>
                    <span>
                      <span className="block font-bold text-navy-900">{b.hotelName}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {b.area}, {b.city}
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-slate-400">
                        {b.reference}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="py-4 pr-4 whitespace-nowrap">
                  <span className="block font-medium text-navy-900">
                    {formatDateShort(b.checkIn)}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    to {formatDateShort(b.checkOut)} · {b.nights}{" "}
                    {b.nights === 1 ? "night" : "nights"}
                  </span>
                </td>
                <td className="py-4 pr-4 font-medium text-navy-900">{b.roomName}</td>
                <td className="py-4 pr-4 font-medium text-navy-900">
                  {b.guests} {b.guests === 1 ? "guest" : "guests"}
                </td>
                <td className="py-4 pr-4 font-bold whitespace-nowrap text-navy-900">
                  {formatNaira(b.total)}
                </td>
                <td className="py-4 pr-4">
                  <StatusBadge status={b.status} />
                </td>
                <td className="py-4">
                  <div className="flex flex-col items-start gap-2">
                    <button
                      type="button"
                      onClick={() => onView(b)}
                      className="rounded-full bg-royal-50 px-3.5 py-1.5 text-xs font-bold text-royal-600 transition-colors hover:bg-royal-600 hover:text-white"
                    >
                      View
                    </button>
                    {cancellable && (
                      <button
                        type="button"
                        onClick={() =>
                          confirming ? onCancel(b.reference) : onArmCancel(b.reference)
                        }
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                          confirming
                            ? "bg-red-600 text-white hover:bg-red-700"
                            : "bg-red-50 text-red-600 hover:bg-red-100"
                        )}
                      >
                        {confirming ? "Confirm cancel?" : "Cancel"}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Booking details modal body ---------- */

function BookingDetails({ booking }: { booking: DemoBooking }) {
  const rows: { label: string; value: string }[] = [
    { label: "Hotel", value: `${booking.hotelName} — ${booking.area}, ${booking.city}` },
    { label: "Reference", value: booking.reference },
    { label: "Check-in", value: formatDateShort(booking.checkIn) },
    { label: "Check-out", value: formatDateShort(booking.checkOut) },
    {
      label: "Stay",
      value: `${booking.nights} ${booking.nights === 1 ? "night" : "nights"} · ${booking.rooms} ${booking.rooms === 1 ? "room" : "rooms"} · ${booking.guests} ${booking.guests === 1 ? "guest" : "guests"}`,
    },
    { label: "Room", value: booking.roomName },
    { label: "Guest", value: `${booking.guestName} (${booking.guestEmail})` },
    { label: "Payment", value: booking.paymentMethodLabel },
    { label: "Total paid", value: formatNaira(booking.total) },
    { label: "Booked on", value: formatDateShort(booking.createdAt.slice(0, 10)) },
  ];
  return (
    <div>
      <div className="relative h-48 overflow-hidden rounded-2xl">
        <Image
          src={booking.hotelImage}
          alt={booking.hotelName}
          fill
          sizes="(max-width: 768px) 100vw, 672px"
          className="object-cover"
        />
        <span className="absolute left-3 top-3">
          <StatusBadge status={booking.status} />
        </span>
      </div>
      <dl className="mt-5 space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 border-b border-mist-100 pb-3 text-sm last:border-0 last:pb-0"
          >
            <dt className="shrink-0 font-semibold text-slate-500">{row.label}</dt>
            <dd className="text-right font-bold text-navy-900">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 rounded-xl bg-mist-100 px-4 py-3 text-xs font-medium leading-relaxed text-slate-500">
        Demonstration booking — this reservation is an example stored only in
        your browser. No real room has been booked.
      </p>
    </div>
  );
}

/* ---------- Page ---------- */

export default function AccountPage() {
  const [section, setSection] = useState<SectionId>("overview");

  // "Today" and the stored bookings come from useSyncExternalStore, so
  // no Date is read during prerender and no state is set in an effect.
  // The server snapshots are empty; the client snapshots are real.
  const today = useSyncExternalStore(
    () => () => {},
    getTodaySnapshot,
    getTodayServerSnapshot
  );
  const storedBookings = useSyncExternalStore(
    subscribeDemoBookings,
    readDemoBookings,
    () => []
  );

  // Real bookings from the database, when the guest is signed in.
  // null = signed out or database unreachable → the demo bookings
  // below are used instead. An empty array = signed in, no bookings.
  const [dbBookings, setDbBookings] = useState<DemoBooking[] | null>(null);
  const [authName, setAuthName] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let cancelled = false;
    (async () => {
      try {
        const supabase = getBrowserSupabase();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user || cancelled) return;
        const meta = user.user_metadata as Record<string, unknown> | undefined;
        const name =
          typeof meta?.full_name === "string" && meta.full_name
            ? meta.full_name
            : user.email ?? null;
        setAuthName(name);
        const { data, error } = await supabase
          .from("bookings")
          .select(
            "reference,check_in,check_out,nights,guests,rooms_booked,guest_name,guest_email,total_amount,payment_method,payment_status,status,created_at,properties(name,slug,area,city,image),rooms(name)"
          )
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (error || cancelled) return;
        setDbBookings((data as unknown as DbBookingRow[]).map(mapDbBookingToDemo));
      } catch {
        // Database unreachable — the demo bookings below still show.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const bookings = useMemo(() => {
    if (dbBookings !== null) return dbBookings;
    if (!today) return [];
    const seeds = seedDemoBookings(today);
    const seen = new Set(storedBookings.map((b) => b.reference));
    return [...storedBookings, ...seeds.filter((b) => !seen.has(b.reference))];
  }, [dbBookings, storedBookings, today]);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<DemoBooking | null>(null);
  const [confirmingRef, setConfirmingRef] = useState<string | null>(null);
  const [notifications, setNotifications] =
    useState<DemoNotification[]>(demoNotifications);

  // Profile: the stored profile is read from the same store pattern;
  // edits live in a draft until saved, so no effect is needed.
  const storedProfile = useSyncExternalStore(subscribeProfile, readProfile, () => null);
  const [profileDraft, setProfileDraft] = useState<ProfileForm | null>(null);
  const profile = profileDraft ?? storedProfile ?? DEFAULT_PROFILE;

  const [profileErrors, setProfileErrors] = useState<Partial<ProfileForm>>({});
  const [profileSaved, setProfileSaved] = useState(false);

  // Favourites live in localStorage; same useSyncExternalStore pattern as
  // HotelCard (server snapshot is an empty list).
  const favourites = useSyncExternalStore(
    subscribeFavourites,
    readFavourites,
    () => EMPTY_FAVOURITES
  );

  const kindOf = (b: DemoBooking) =>
    today ? bookingKind(b, today) : "upcoming";

  const upcomingBookings = useMemo(
    () =>
      bookings
        .filter((b) => kindOf(b) === "upcoming")
        .sort((a, b) => (a.checkIn < b.checkIn ? -1 : a.checkIn > b.checkIn ? 1 : 0)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bookings, today]
  );
  const historyBookings = useMemo(
    () => bookings.filter((b) => kindOf(b) !== "upcoming"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bookings, today]
  );
  const nextUpcoming = upcomingBookings[0] ?? null;

  const totalNights = useMemo(
    () =>
      bookings
        .filter((b) => kindOf(b) !== "cancelled")
        .reduce((sum, b) => sum + b.nights, 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bookings, today]
  );
  const completedNights = useMemo(
    () =>
      bookings
        .filter((b) => kindOf(b) === "completed")
        .reduce((sum, b) => sum + b.nights, 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bookings, today]
  );
  const loyaltyPoints = 1250 + 50 * completedNights;

  const savedHotels = useMemo(
    () => hotels.filter((h) => favourites.includes(h.slug)),
    [favourites]
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.hotelName.toLowerCase().includes(q) ||
        b.reference.toLowerCase().includes(q)
    );
  }, [bookings, search]);

  const persistBookings = (list: DemoBooking[]) => {
    // Writes to the store; the useSyncExternalStore reader refreshes.
    writeDemoBookings(list);
  };

  const cancelBooking = async (reference: string) => {
    // A real booking is cancelled in the database; a demo booking is
    // cancelled in this browser's storage.
    if (dbBookings !== null) {
      try {
        const supabase = getBrowserSupabase();
        const {
          data: { session },
        } = await supabase.auth.getSession();
        const res = await fetch("/api/bookings", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            ...(session?.access_token
              ? { Authorization: `Bearer ${session.access_token}` }
              : {}),
          },
          body: JSON.stringify({ reference }),
        });
        if (res.ok) {
          setDbBookings((prev) =>
            prev === null
              ? prev
              : prev.map((b) =>
                  b.reference === reference ? { ...b, status: "Cancelled" } : b
                )
          );
        }
      } catch {
        // Cancel failed — the booking stays as it was.
      }
      setConfirmingRef(null);
      setSelected((current) =>
        current && current.reference === reference
          ? { ...current, status: "Cancelled" }
          : current
      );
      return;
    }
    persistBookings(
      bookings.map((b) =>
        b.reference === reference ? { ...b, status: "Cancelled" } : b
      )
    );
    setConfirmingRef(null);
    setSelected((current) =>
      current && current.reference === reference
        ? { ...current, status: "Cancelled" }
        : current
    );
  };

  const markAllRead = () =>
    setNotifications((list) => list.map((n) => ({ ...n, read: true })));

  const saveProfile = () => {
    const errors: Partial<ProfileForm> = {};
    if (!profile.name.trim()) errors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim()))
      errors.email = "Please enter a valid email address.";
    const digits = profile.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15)
      errors.phone = "Phone number should have 10–15 digits.";
    if (!profile.city.trim()) errors.city = "Please enter your city.";
    setProfileErrors(errors);
    if (Object.keys(errors).length > 0) {
      setProfileSaved(false);
      return;
    }
    const clean: ProfileForm = {
      name: profile.name.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
      city: profile.city.trim(),
    };
    setProfileDraft(clean);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(clean));
      window.dispatchEvent(new Event(PROFILE_EVENT));
    } catch {
      // localStorage unavailable — the change still shows for this visit.
    }
    setProfileSaved(true);
  };

  const firstName = (authName ?? profile.name).trim().split(" ")[0] || "Adaeze";

  const navItems: DashboardNavItem[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "bookings", label: "My bookings", icon: CalendarDays },
    { id: "upcoming", label: "Upcoming trips", icon: CalendarClock },
    { id: "history", label: "Booking history", icon: History },
    { id: "saved", label: "Saved hotels", icon: Heart },
    { id: "profile", label: "Profile settings", icon: UserRound },
    { id: "notifications", label: "Notifications", icon: Bell, badge: unreadCount },
  ];

  const meta = SECTION_META[section];
  const title = section === "overview" ? `Welcome back, ${firstName}` : meta.title;

  const notificationIcon = (kind: DemoNotification["kind"]) =>
    kind === "booking" ? CalendarDays : kind === "offer" ? Tag : Info;

  return (
    <DashboardShell
      brand="My Account"
      brandTagline="Your stays, bookings and saved hotels in one place."
      userName={authName ?? profile.name}
      userRole="Guest · Lagos, Nigeria"
      navItems={navItems}
      activeId={section}
      onNavigate={(id) => setSection(id as SectionId)}
      title={title}
      subtitle={meta.subtitle}
    >
      {section === "overview" && (
        <div className="space-y-6">
          <DemoNote
            text={
              dbBookings !== null
                ? "Your bookings below are saved to your RoomFinder account. Points and notifications are still demonstration examples."
                : "Demonstration dashboard — bookings, points and notifications are examples stored only in your browser. No real reservation exists."
            }
          />

          {/* Welcome card */}
          <div className="overflow-hidden rounded-3xl bg-navy-900 shadow-lg shadow-navy-900/10">
            <div className="border-t-4 border-gold-500" />
            <div className="flex flex-col md:flex-row">
              <div className="flex-1 p-6 sm:p-8">
                <span className="rounded-full bg-gold-500 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-wide text-navy-950">
                  Demo account
                </span>
                <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  {nextUpcoming
                    ? `Your next stay: ${nextUpcoming.hotelName}`
                    : "Ready for your next getaway?"}
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-navy-100/80">
                  {nextUpcoming
                    ? `${formatDateShort(nextUpcoming.checkIn)} – ${formatDateShort(nextUpcoming.checkOut)} · ${nextUpcoming.nights} ${nextUpcoming.nights === 1 ? "night" : "nights"} · ${nextUpcoming.roomName} · Ref ${nextUpcoming.reference}`
                    : "You have no upcoming trips yet. Find a hotel you love and save it for later."}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/hotels"
                    className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
                  >
                    Find hotels
                  </Link>
                  {nextUpcoming && (
                    <button
                      type="button"
                      onClick={() => setSelected(nextUpcoming)}
                      className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                    >
                      View booking
                    </button>
                  )}
                </div>
              </div>
              {nextUpcoming && (
                <div className="relative h-48 shrink-0 md:h-auto md:w-80">
                  <Image
                    src={nextUpcoming.hotelImage}
                    alt={nextUpcoming.hotelName}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover"
                    priority
                  />
                </div>
              )}
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              icon={CalendarClock}
              label="Upcoming trips"
              value={String(upcomingBookings.length)}
              sub={
                nextUpcoming
                  ? `Next: ${formatDateShort(nextUpcoming.checkIn)}`
                  : "No trips booked yet"
              }
              tone="royal"
            />
            <StatCard
              icon={BedDouble}
              label="Total nights"
              value={String(totalNights)}
              sub="Across all non-cancelled bookings"
              tone="navy"
            />
            <StatCard
              icon={Heart}
              label="Saved hotels"
              value={String(savedHotels.length)}
              sub="Tap the heart on any hotel to save it"
              tone="gold"
            />
            <StatCard
              icon={Award}
              label="Loyalty points"
              value={loyaltyPoints.toLocaleString()}
              sub="Demo points — 50 per completed night"
              tone="green"
            />
          </div>

          {/* Next upcoming booking */}
          {nextUpcoming ? (
            <SectionCard
              title="Your next trip"
              subtitle="The soonest upcoming stay on this demo account."
              action={
                <button
                  type="button"
                  onClick={() => setSelected(nextUpcoming)}
                  className="rounded-full bg-royal-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-royal-500"
                >
                  View details
                </button>
              }
            >
              <div className="flex flex-col gap-5 sm:flex-row">
                <div className="relative h-44 shrink-0 overflow-hidden rounded-2xl sm:w-64">
                  <Image
                    src={nextUpcoming.hotelImage}
                    alt={nextUpcoming.hotelName}
                    fill
                    sizes="(max-width: 640px) 100vw, 256px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-extrabold text-navy-900">
                      {nextUpcoming.hotelName}
                    </h3>
                    <StatusBadge status={nextUpcoming.status} />
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                    {nextUpcoming.area}, {nextUpcoming.city}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-navy-900">
                    <CalendarDays className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                    {formatDateShort(nextUpcoming.checkIn)} –{" "}
                    {formatDateShort(nextUpcoming.checkOut)} · {nextUpcoming.nights}{" "}
                    {nextUpcoming.nights === 1 ? "night" : "nights"}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
                    <Users className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                    {nextUpcoming.roomName} · {nextUpcoming.guests}{" "}
                    {nextUpcoming.guests === 1 ? "guest" : "guests"}
                  </p>
                  <p className="mt-3 text-sm text-slate-500">
                    Reference{" "}
                    <span className="font-bold text-navy-900">
                      {nextUpcoming.reference}
                    </span>{" "}
                    · Total{" "}
                    <span className="font-bold text-navy-900">
                      {formatNaira(nextUpcoming.total)}
                    </span>
                  </p>
                </div>
              </div>
            </SectionCard>
          ) : (
            <EmptyState
              icon={CalendarClock}
              title="No upcoming trips"
              body="You have no stays booked yet. Browse hotels and book your next getaway."
              action={
                <Link
                  href="/hotels"
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
                >
                  Find hotels
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </Link>
              }
            />
          )}

          {/* Quick actions */}
          <SectionCard title="Quick actions" subtitle="Jump straight to what you need.">
            <div className="grid gap-3 sm:grid-cols-3">
              <Link
                href="/hotels"
                className="flex items-center justify-between gap-3 rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3.5 font-bold text-navy-900 transition-colors hover:border-royal-600 hover:bg-royal-50"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <Search className="h-5 w-5 text-royal-600" aria-hidden />
                  Find hotels
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setSection("bookings")}
                className="flex items-center justify-between gap-3 rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3.5 font-bold text-navy-900 transition-colors hover:border-royal-600 hover:bg-royal-50"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <CalendarDays className="h-5 w-5 text-royal-600" aria-hidden />
                  View bookings
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setSection("saved")}
                className="flex items-center justify-between gap-3 rounded-2xl border border-mist-200 bg-mist-50 px-4 py-3.5 font-bold text-navy-900 transition-colors hover:border-royal-600 hover:bg-royal-50"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <Heart className="h-5 w-5 text-royal-600" aria-hidden />
                  Saved hotels
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden />
              </button>
            </div>
          </SectionCard>
        </div>
      )}

      {section === "bookings" && (
        <SectionCard
          title="My bookings"
          subtitle="Search by hotel name or booking reference."
          action={
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search hotel or reference"
            />
          }
        >
          {search.trim() && filteredBookings.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No bookings match your search"
              body={`Nothing matches “${search.trim()}”. Try a different hotel name or reference.`}
            />
          ) : (
            <BookingTable
              bookings={filteredBookings}
              today={today}
              onView={setSelected}
              onCancel={cancelBooking}
              confirmingRef={confirmingRef}
              onArmCancel={setConfirmingRef}
              emptyTitle="No bookings yet"
              emptyBody="You have no bookings on this demo account. Find a hotel and book your first stay."
            />
          )}
        </SectionCard>
      )}

      {section === "upcoming" && (
        <SectionCard
          title="Upcoming trips"
          subtitle={`${upcomingBookings.length} ${upcomingBookings.length === 1 ? "stay" : "stays"} coming up.`}
        >
          <BookingTable
            bookings={upcomingBookings}
            today={today}
            onView={setSelected}
            onCancel={cancelBooking}
            confirmingRef={confirmingRef}
            onArmCancel={setConfirmingRef}
            emptyTitle="No upcoming trips"
            emptyBody="You have no stays booked yet. Browse hotels and book your next getaway."
          />
        </SectionCard>
      )}

      {section === "history" && (
        <SectionCard
          title="Booking history"
          subtitle="Completed stays and cancelled bookings."
        >
          <BookingTable
            bookings={historyBookings}
            today={today}
            onView={setSelected}
            onCancel={cancelBooking}
            confirmingRef={confirmingRef}
            onArmCancel={setConfirmingRef}
            emptyTitle="No booking history yet"
            emptyBody="Completed and cancelled bookings will appear here."
          />
        </SectionCard>
      )}

      {section === "saved" && (
        <div className="space-y-6">
          <SectionCard
            title="Saved hotels"
            subtitle={`${savedHotels.length} ${savedHotels.length === 1 ? "hotel" : "hotels"} saved.`}
          >
            {savedHotels.length === 0 ? (
              <EmptyState
                icon={Heart}
                title="No hotels saved yet"
                body="Tap the heart on any hotel to save it here for your next trip."
                action={
                  <Link
                    href="/hotels"
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-600"
                  >
                    Browse hotels
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {savedHotels.map((hotel) => (
                  <HotelCard key={hotel.slug} hotel={hotel} />
                ))}
              </div>
            )}
          </SectionCard>
        </div>
      )}

      {section === "profile" && (
        <SectionCard
          title="Profile settings"
          subtitle="These details are used for your bookings."
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveProfile();
            }}
            className="max-w-xl space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="profile-name" className={labelCls}>
                Full name
              </label>
              <input
                id="profile-name"
                type="text"
                value={profile.name}
                onChange={(e) => {
                  setProfileDraft({ ...profile, name: e.target.value });
                  setProfileSaved(false);
                }}
                className={inputCls}
                autoComplete="name"
              />
              {profileErrors.name && <p className={errorCls}>{profileErrors.name}</p>}
            </div>
            <div>
              <label htmlFor="profile-email" className={labelCls}>
                Email address
              </label>
              <input
                id="profile-email"
                type="email"
                value={profile.email}
                onChange={(e) => {
                  setProfileDraft({ ...profile, email: e.target.value });
                  setProfileSaved(false);
                }}
                className={inputCls}
                autoComplete="email"
              />
              {profileErrors.email && <p className={errorCls}>{profileErrors.email}</p>}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-phone" className={labelCls}>
                  Phone number
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => {
                    setProfileDraft({ ...profile, phone: e.target.value });
                    setProfileSaved(false);
                  }}
                  className={inputCls}
                  autoComplete="tel"
                />
                {profileErrors.phone && (
                  <p className={errorCls}>{profileErrors.phone}</p>
                )}
              </div>
              <div>
                <label htmlFor="profile-city" className={labelCls}>
                  City
                </label>
                <input
                  id="profile-city"
                  type="text"
                  value={profile.city}
                  onChange={(e) => {
                    setProfileDraft({ ...profile, city: e.target.value });
                    setProfileSaved(false);
                  }}
                  className={inputCls}
                  autoComplete="address-level2"
                />
                {profileErrors.city && <p className={errorCls}>{profileErrors.city}</p>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
              >
                Save profile
              </button>
              {profileSaved && (
                <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="h-5 w-5" aria-hidden />
                  Profile saved
                </p>
              )}
            </div>
            <p className="rounded-xl bg-mist-100 px-4 py-3 text-xs font-medium leading-relaxed text-slate-500">
              This is a demo profile stored only in your browser — nothing is
              sent to a server, and it disappears if you clear your browser
              data.
            </p>
          </form>
        </SectionCard>
      )}

      {section === "notifications" && (
        <SectionCard
          title="Notifications"
          subtitle={`${unreadCount} unread ${unreadCount === 1 ? "notification" : "notifications"}.`}
          action={
            <button
              type="button"
              onClick={markAllRead}
              disabled={unreadCount === 0}
              className="rounded-full bg-royal-50 px-4 py-2 text-sm font-bold text-royal-600 transition-colors hover:bg-royal-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-royal-50 disabled:hover:text-royal-600"
            >
              Mark all as read
            </button>
          }
        >
          {notifications.length === 0 ? (
            <EmptyState
              icon={Bell}
              title="No notifications"
              body="Booking updates and offers will appear here."
            />
          ) : (
            <ul className="space-y-3">
              {notifications.map((n) => {
                const KindIcon = notificationIcon(n.kind);
                return (
                  <li
                    key={n.id}
                    className={cn(
                      "relative flex gap-4 rounded-2xl border p-4",
                      n.read
                        ? "border-mist-200 bg-white"
                        : "border-gold-400/50 bg-gold-100/40"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                        n.kind === "offer"
                          ? "bg-gold-100 text-gold-600"
                          : n.kind === "booking"
                            ? "bg-royal-50 text-royal-600"
                            : "bg-mist-100 text-slate-500"
                      )}
                    >
                      <KindIcon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-bold text-navy-900">{n.title}</p>
                        {!n.read && (
                          <span
                            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gold-500"
                            aria-label="Unread"
                            title="Unread"
                          />
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-500">
                        {n.body}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-slate-400">
                        {formatDateShort(n.date)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </SectionCard>
      )}

      {/* Booking details modal */}
      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected ? selected.hotelName : "Booking details"}
        wide
      >
        {selected && <BookingDetails booking={selected} />}
      </Modal>
    </DashboardShell>
  );
}
