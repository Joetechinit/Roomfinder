"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Banknote,
  BarChart3,
  BedDouble,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Eye,
  LayoutDashboard,
  MapPin,
  Percent,
  Plus,
  PlusCircle,
  Settings,
  Star,
  Tag,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { DashboardShell, type DashboardNavItem } from "@/components/dashboard/DashboardShell";
import {
  BarChart,
  DemoNote,
  EmptyState,
  SectionCard,
  SearchInput,
  ShareBars,
  StatCard,
  StatusBadge,
  Toggle,
  errorCls,
  inputCls,
  labelCls,
} from "@/components/dashboard/ui";
import {
  demoBookingSources,
  demoMonthlyEarnings,
  seedPartnerReservations,
} from "@/data/dashboard";
import { hotels, lagosAreas } from "@/data/hotels";
import { getRoomsForHotel } from "@/data/rooms";
import { cn, formatDateShort, formatNaira, getTodayServerSnapshot, getTodaySnapshot } from "@/lib/utils";
import type { AccommodationType, Hotel, OwnerProperty, Room } from "@/types";

/* ---------- Pure helpers (no Date — safe during render) ---------- */

/** Compact naira for chart labels, e.g. ₦3.9m / ₦850k. */
function formatNairaCompact(value: number): string {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    return `₦${m >= 10 ? Math.round(m) : m.toFixed(1)}m`;
  }
  if (value >= 1_000) return `₦${Math.round(value / 1_000)}k`;
  return formatNaira(value);
}

/** YYYY-MM-DD for a calendar cell, from year/month/day only. */
function isoForDay(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const FACILITY_OPTIONS = [
  "Swimming pool",
  "Free Wi-Fi",
  "Restaurant",
  "Bar",
  "Gym",
  "Spa",
  "Parking",
  "Breakfast",
  "Air conditioning",
  "Kitchenette",
];

const PROPERTY_TYPES: AccommodationType[] = [
  "Luxury",
  "Budget",
  "Resort",
  "Apartment",
  "Boutique",
];

const SEASONS = [
  { label: "Low season", multiplier: 1, display: "×1.0" },
  { label: "Peak season", multiplier: 1.25, display: "×1.25" },
  { label: "Festive season", multiplier: 1.5, display: "×1.5" },
];

const BANKS = ["GTBank", "Zenith Bank", "Access Bank", "First Bank", "UBA", "Opay", "Kuda"];

const RESERVATION_STATUSES = [
  "All",
  "Confirmed",
  "Checked in",
  "Checked out",
  "Cancelled",
] as const;

/** A listed property as the partner dashboard shows it. */
function toOwnerProperty(hotel: Hotel): OwnerProperty {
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

const SECTION_META: Record<string, { title: string; subtitle: string }> = {
  overview: {
    title: "Partner overview",
    subtitle: "Your property at a glance — demonstration figures.",
  },
  property: {
    title: "Property information",
    subtitle: "How your property appears to guests on RoomFinder.",
  },
  "add-property": {
    title: "Add new property",
    subtitle: "List another property — it goes for review first (demo).",
  },
  rooms: {
    title: "Manage rooms",
    subtitle: "Set base prices and switch rooms on or off (demo).",
  },
  prices: {
    title: "Manage room prices",
    subtitle: "Base prices and seasonal rates per room (demo).",
  },
  availability: {
    title: "Manage availability",
    subtitle: "Block or free days on your calendar (demo).",
  },
  reservations: {
    title: "Reservations",
    subtitle: "Every booking at your property — demonstration data.",
  },
  earnings: {
    title: "Earnings overview",
    subtitle: "Monthly earnings and bookings — demonstration figures.",
  },
  analytics: {
    title: "Analytics",
    subtitle: "Where your bookings come from and which rooms perform best (demo).",
  },
  settings: {
    title: "Account settings",
    subtitle: "Payout details for your property (demo only).",
  },
};

const NAV_ITEMS: DashboardNavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "property", label: "Property information", icon: Building2 },
  { id: "add-property", label: "Add new property", icon: PlusCircle },
  { id: "rooms", label: "Manage rooms", icon: BedDouble },
  { id: "prices", label: "Manage room prices", icon: Tag },
  { id: "availability", label: "Manage availability", icon: CalendarDays },
  { id: "reservations", label: "Reservations", icon: ClipboardList },
  { id: "earnings", label: "Earnings overview", icon: Wallet },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Account settings", icon: Settings },
];

type RoomState = Record<string, { price: number; available: boolean }>;

/**
 * Partner hub (client component). The properties and the owner's
 * rooms arrive as props from the server wrapper in
 * app/partner/page.tsx — from the database, demo data as fallback.
 * Everything else on this dashboard (reservations, earnings,
 * analytics) is still demonstration data.
 */
export function PartnerDashboard({
  dbProperties,
  dbRooms,
}: {
  dbProperties: Hotel[];
  dbRooms: Room[];
}) {
  const ownerHotel =
    dbProperties.find((h) => h.slug === "lekki-crest-hotel") ??
    dbProperties[1] ??
    hotels[1];
  const rooms = dbRooms.length > 0 ? dbRooms : getRoomsForHotel(ownerHotel);
  const ownerProperty = toOwnerProperty(ownerHotel);

  const [activeId, setActiveId] = useState("overview");

  // "Today" and reservations come from useSyncExternalStore + useMemo,
  // so no Date is read during prerender and no state is set in an effect.
  const today = useSyncExternalStore(
    () => () => {},
    getTodaySnapshot,
    getTodayServerSnapshot
  );
  const reservations = useMemo(
    () => (today ? seedPartnerReservations(today) : []),
    [today]
  );
  const [properties, setProperties] = useState<OwnerProperty[]>(() =>
    dbProperties.length > 0
      ? dbProperties.map(toOwnerProperty)
      : [ownerProperty]
  );

  /* Rooms: editable base price + availability, keyed by room id. */
  const [roomState, setRoomState] = useState<RoomState>(() =>
    Object.fromEntries(
      rooms.map((room) => [room.id, { price: room.pricePerNight, available: true }])
    )
  );
  const [savedRoomId, setSavedRoomId] = useState<string | null>(null);

  /* Prices: season multiplier per room + saved confirmation per room. */
  const [seasonByRoom, setSeasonByRoom] = useState<Record<string, number>>(() =>
    Object.fromEntries(rooms.map((room) => [room.id, 1]))
  );
  const [savedPriceId, setSavedPriceId] = useState<string | null>(null);

  /* Availability calendar. */
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0].id);
  const [monthState, setMonthState] = useState<{ year: number; month: number } | null>(null);
  // Initialise the calendar month from "today" during render (the
  // adjust-state-during-render pattern): the server snapshot of `today`
  // is empty, so this never runs during prerender.
  if (monthState === null && today !== "") {
    const [y, m] = today.split("-").map(Number);
    setMonthState({ year: y, month: m - 1 });
  }
  // Grid shape derives from monthState during render. On the server
  // monthState is null, so no Date is constructed during prerender.
  const calendarMeta = monthState
    ? {
        daysInMonth: new Date(monthState.year, monthState.month + 1, 0).getDate(),
        leadingBlanks:
          (new Date(monthState.year, monthState.month, 1).getDay() + 6) % 7,
      }
    : { daysInMonth: 30, leadingBlanks: 0 };
  const [blockedDays, setBlockedDays] = useState<Record<string, Set<string>>>({});

  /* Reservations filters. */
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [reservationQuery, setReservationQuery] = useState("");

  /* Add-property form. */
  const [formName, setFormName] = useState("");
  const [formCity, setFormCity] = useState("Lekki");
  const [formArea, setFormArea] = useState("");
  const [formType, setFormType] = useState<AccommodationType>("Boutique");
  const [formStars, setFormStars] = useState(4);
  const [formPrice, setFormPrice] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formFacilities, setFormFacilities] = useState<string[]>(["Free Wi-Fi"]);
  const [formPhotoUrl, setFormPhotoUrl] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  /* Payout settings form. */
  const [bankName, setBankName] = useState("GTBank");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [payoutError, setPayoutError] = useState("");
  const [payoutSaved, setPayoutSaved] = useState(false);

  /* ----- Derived demo figures ----- */
  const december = demoMonthlyEarnings[demoMonthlyEarnings.length - 1];
  const totalBookings = demoMonthlyEarnings.reduce((sum, m) => sum + m.bookings, 0);
  const totalEarnings = demoMonthlyEarnings.reduce((sum, m) => sum + m.earnings, 0);
  const lastSixMonths = demoMonthlyEarnings.slice(-6);

  const upcomingReservations = reservations
    .filter((r) => today !== "" && r.checkIn >= today && r.status !== "Cancelled")
    .sort((a, b) => (a.checkIn < b.checkIn ? -1 : a.checkIn > b.checkIn ? 1 : 0));
  const nextReservations = upcomingReservations.slice(0, 3);

  const filteredReservations = reservations.filter((r) => {
    const statusOk = statusFilter === "All" || r.status === statusFilter;
    const q = reservationQuery.trim().toLowerCase();
    const queryOk =
      q === "" ||
      r.guestName.toLowerCase().includes(q) ||
      r.reference.toLowerCase().includes(q);
    return statusOk && queryOk;
  });

  const deluxeRoom = rooms.find((r) => r.name === "Deluxe Room") ?? rooms[0];
  const deluxeReservations = reservations.filter((r) => r.roomName === "Deluxe Room");
  const deluxeEarnings = deluxeReservations.reduce((sum, r) => sum + r.total, 0);

  const photoPreviewValid = /^https?:\/\/.+\..+/.test(formPhotoUrl.trim());

  /* ----- Handlers ----- */
  const goTo = (id: string) => setActiveId(id);

  const handleSaveRoomPrice = (roomId: string) => {
    setSavedRoomId(roomId);
    window.setTimeout(() => {
      setSavedRoomId((current) => (current === roomId ? null : current));
    }, 2000);
  };

  const handleSaveSeasonPrice = (roomId: string) => {
    setSavedPriceId(roomId);
    window.setTimeout(() => {
      setSavedPriceId((current) => (current === roomId ? null : current));
    }, 2000);
  };

  const handlePrevMonth = () => {
    setMonthState((prev) => {
      if (!prev) return prev;
      return prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 };
    });
  };

  const handleNextMonth = () => {
    setMonthState((prev) => {
      if (!prev) return prev;
      return prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 };
    });
  };

  const toggleDayBlocked = (day: number) => {
    if (!monthState) return;
    const iso = isoForDay(monthState.year, monthState.month, day);
    setBlockedDays((prev) => {
      const next = { ...prev };
      const set = new Set(next[selectedRoomId] ?? []);
      if (set.has(iso)) set.delete(iso);
      else set.add(iso);
      next[selectedRoomId] = set;
      return next;
    });
  };

  const toggleFacility = (facility: string) => {
    setFormFacilities((prev) =>
      prev.includes(facility) ? prev.filter((f) => f !== facility) : [...prev, facility]
    );
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formName.trim()) errors.name = "Property name is required.";
    if (!formCity.trim()) errors.city = "City is required.";
    const price = Number(formPrice);
    if (!formPrice.trim() || Number.isNaN(price) || price <= 0) {
      errors.price = "Enter a price per night greater than ₦0.";
    }
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const slug = formName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const property: OwnerProperty = {
      id: `${slug || "property"}-${Date.now()}`,
      name: formName.trim(),
      city: formCity,
      area: formArea.trim(),
      type: formType,
      stars: formStars,
      rating: 0,
      reviewsCount: 0,
      pricePerNight: price,
      image: formPhotoUrl.trim() || ownerHotel.image,
      facilities: formFacilities,
      description: formDescription.trim(),
      status: "Under review",
    };
    setProperties((prev) => [...prev, property]);
    setFormSubmitted(true);
    setFormName("");
    setFormArea("");
    setFormType("Boutique");
    setFormStars(4);
    setFormPrice("");
    setFormDescription("");
    setFormFacilities(["Free Wi-Fi"]);
    setFormPhotoUrl("");
    setFormErrors({});
  };

  const handleSavePayout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(accountNumber.trim())) {
      setPayoutError("Account number must be exactly 10 digits.");
      setPayoutSaved(false);
      return;
    }
    if (!accountName.trim()) {
      setPayoutError("Enter the name on the account.");
      setPayoutSaved(false);
      return;
    }
    setPayoutError("");
    setPayoutSaved(true);
  };

  const meta = SECTION_META[activeId] ?? SECTION_META.overview;
  const selectedRoom = rooms.find((r) => r.id === selectedRoomId) ?? rooms[0];
  const blockedForRoom = blockedDays[selectedRoomId] ?? new Set<string>();

  return (
    <DashboardShell
      brand="Partner Hub"
      brandTagline="Manage your property, rooms, prices and reservations."
      userName="Lekki Crest Hotel"
      userRole="Property owner · Lekki, Lagos"
      navItems={NAV_ITEMS}
      activeId={activeId}
      onNavigate={goTo}
      title={meta.title}
      subtitle={meta.subtitle}
      headerAction={
        activeId === "overview" ? (
          <button
            type="button"
            onClick={() => goTo("add-property")}
            className="flex items-center gap-2 rounded-xl bg-royal-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600/90"
          >
            <Plus className="h-4 w-4" aria-hidden />
            Add property
          </button>
        ) : undefined
      }
    >
      {/* ---------- OVERVIEW ---------- */}
      {activeId === "overview" && (
        <div className="space-y-6">
          <DemoNote text="Demonstration dashboard — all figures, reservations and properties are examples. Nothing here is a real booking or a real payout." />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={Percent} label="Occupancy" value="72%" sub="this month, demo" tone="royal" />
            <StatCard
              icon={Wallet}
              label="Earnings this month"
              value={formatNaira(december.earnings)}
              sub={`${december.month} · ${december.bookings} bookings (demo)`}
              tone="green"
            />
            <StatCard
              icon={ClipboardList}
              label="Total bookings"
              value={String(totalBookings)}
              sub="Jan–Dec 2026 (demo)"
              tone="navy"
            />
            <StatCard
              icon={Star}
              label="Average rating"
              value="8.7"
              sub="864 guest reviews"
              tone="gold"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-5">
            <SectionCard
              title="Earnings — last 6 months"
              subtitle="Demonstration earnings."
              className="lg:col-span-3"
            >
              <BarChart
                data={lastSixMonths.map((m) => ({ label: m.month, value: m.earnings }))}
                format={formatNairaCompact}
                highlightIndex={lastSixMonths.length - 1}
              />
            </SectionCard>

            <SectionCard
              title="Next reservations"
              subtitle="Upcoming demo stays at Lekki Crest Hotel."
              className="lg:col-span-2"
              action={
                <button
                  type="button"
                  onClick={() => goTo("reservations")}
                  className="flex items-center gap-1 text-sm font-bold text-royal-600 hover:underline"
                >
                  View all <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              }
            >
              {nextReservations.length === 0 ? (
                <p className="text-sm text-slate-500">No upcoming demo reservations.</p>
              ) : (
                <ul className="space-y-3">
                  {nextReservations.map((r) => (
                    <li
                      key={r.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-mist-200 px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-navy-900">{r.guestName}</p>
                        <p className="text-xs text-slate-500">
                          {r.roomName} · {formatDateShort(r.checkIn)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-sm font-bold text-navy-900">{formatNaira(r.total)}</p>
                        <StatusBadge status={r.status} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </div>

          <SectionCard title="Quick actions" subtitle="Jump to the tools you use most.">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => goTo("add-property")}
                className="flex items-center gap-2 rounded-xl bg-royal-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600/90"
              >
                <PlusCircle className="h-4 w-4" aria-hidden /> Add property
              </button>
              <button
                type="button"
                onClick={() => goTo("availability")}
                className="flex items-center gap-2 rounded-xl border border-mist-300 bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-mist-100"
              >
                <CalendarDays className="h-4 w-4" aria-hidden /> Manage availability
              </button>
              <button
                type="button"
                onClick={() => goTo("reservations")}
                className="flex items-center gap-2 rounded-xl border border-mist-300 bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-mist-100"
              >
                <ClipboardList className="h-4 w-4" aria-hidden /> View reservations
              </button>
            </div>
          </SectionCard>
        </div>
      )}

      {/* ---------- PROPERTY INFORMATION ---------- */}
      {activeId === "property" && (
        <div className="space-y-6">
          <SectionCard title={ownerProperty.name} subtitle={`${ownerProperty.area}, ${ownerProperty.city}`}>
            <div className="grid gap-6 md:grid-cols-5">
              <div className="relative h-56 overflow-hidden rounded-2xl md:col-span-2 md:h-full md:min-h-56">
                <Image
                  src={ownerProperty.image}
                  alt={ownerProperty.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-white">
                  {ownerProperty.type}
                </span>
              </div>
              <div className="md:col-span-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1 text-sm font-bold text-navy-900">
                    <Star className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden />
                    {ownerProperty.rating.toFixed(1)} · {ownerProperty.reviewsCount} reviews
                  </span>
                  <span className="text-sm font-semibold text-slate-500">
                    {"★".repeat(ownerProperty.stars)} {ownerProperty.stars}-star
                  </span>
                  <StatusBadge status={ownerProperty.status} />
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin className="h-4 w-4" aria-hidden />
                  {ownerProperty.area}, {ownerProperty.city}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{ownerProperty.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ownerProperty.facilities.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-600"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="rounded-xl bg-mist-100 px-3 py-2 text-sm font-bold text-navy-900">
                    {rooms.length} room types
                  </span>
                  <span className="rounded-xl bg-mist-100 px-3 py-2 text-sm font-bold text-navy-900">
                    {ownerProperty.reviewsCount} reviews
                  </span>
                  <span className="rounded-xl bg-mist-100 px-3 py-2 text-sm font-bold text-navy-900">
                    From {formatNaira(ownerProperty.pricePerNight)} / night
                  </span>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="My properties" subtitle="Properties on your Partner Hub account (demo).">
            <ul className="divide-y divide-mist-200">
              {properties.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-navy-900">{p.name}</p>
                    <p className="text-xs text-slate-500">
                      {p.area ? `${p.area}, ` : ""}
                      {p.city} · {p.type} · {p.stars}-star
                    </p>
                    <p className="text-xs font-semibold text-slate-500">
                      From {formatNaira(p.pricePerNight)} / night
                      {p.rating > 0 && ` · ★ ${p.rating.toFixed(1)} (${p.reviewsCount} reviews)`}
                    </p>
                  </div>
                  <StatusBadge status={p.status} />
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      )}

      {/* ---------- ADD NEW PROPERTY ---------- */}
      {activeId === "add-property" && (
        <SectionCard
          title="Add new property"
          subtitle="Fill in the details — your property goes for review before it goes live (demo)."
        >
          {formSubmitted && (
            <p className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
              Property submitted for review — demo
            </p>
          )}
          <form onSubmit={handleAddProperty} className="space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="prop-name" className={labelCls}>Property name *</label>
                <input
                  id="prop-name"
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Lekki Palm Suites"
                  className={inputCls}
                />
                {formErrors.name && <p className={errorCls}>{formErrors.name}</p>}
              </div>
              <div>
                <label htmlFor="prop-city" className={labelCls}>City *</label>
                <select
                  id="prop-city"
                  value={formCity}
                  onChange={(e) => setFormCity(e.target.value)}
                  className={inputCls}
                >
                  {lagosAreas.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                {formErrors.city && <p className={errorCls}>{formErrors.city}</p>}
              </div>
              <div>
                <label htmlFor="prop-area" className={labelCls}>Area / neighbourhood</label>
                <input
                  id="prop-area"
                  type="text"
                  value={formArea}
                  onChange={(e) => setFormArea(e.target.value)}
                  placeholder="e.g. Lekki Phase 1"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="prop-type" className={labelCls}>Property type</label>
                <select
                  id="prop-type"
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as AccommodationType)}
                  className={inputCls}
                >
                  {PROPERTY_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="prop-stars" className={labelCls}>Stars</label>
                <select
                  id="prop-stars"
                  value={formStars}
                  onChange={(e) => setFormStars(Number(e.target.value))}
                  className={inputCls}
                >
                  {[3, 4, 5].map((s) => (
                    <option key={s} value={s}>{s} stars</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="prop-price" className={labelCls}>Price per night (₦) *</label>
                <input
                  id="prop-price"
                  type="number"
                  min={1}
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  placeholder="e.g. 98000"
                  className={inputCls}
                />
                {formErrors.price && <p className={errorCls}>{formErrors.price}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="prop-description" className={labelCls}>Description</label>
              <textarea
                id="prop-description"
                rows={4}
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="Describe the property, its rooms and what makes it special…"
                className={inputCls}
              />
            </div>

            <fieldset>
              <legend className={labelCls}>Facilities</legend>
              <div className="flex flex-wrap gap-2">
                {FACILITY_OPTIONS.map((f) => {
                  const checked = formFacilities.includes(f);
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => toggleFacility(f)}
                      aria-pressed={checked}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                        checked
                          ? "border-royal-600 bg-royal-600 text-white"
                          : "border-mist-300 bg-white text-slate-600 hover:border-royal-600 hover:text-royal-600"
                      )}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="prop-photo" className={labelCls}>Photo URL</label>
              <input
                id="prop-photo"
                type="text"
                inputMode="url"
                value={formPhotoUrl}
                onChange={(e) => setFormPhotoUrl(e.target.value)}
                placeholder="https://…"
                className={inputCls}
              />
              {photoPreviewValid && (
                <div className="mt-3">
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">Photo preview</p>
                  {/* Plain img: user-entered URLs may not match the next/image allowlist. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={formPhotoUrl.trim()}
                    alt="Property photo preview"
                    className="h-44 w-full rounded-2xl object-cover"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600/90"
            >
              <Plus className="h-4 w-4" aria-hidden /> Submit property for review
            </button>
            <p className="text-xs text-slate-500">Demo only — nothing is submitted to RoomFinder.</p>
          </form>
        </SectionCard>
      )}

      {/* ---------- MANAGE ROOMS ---------- */}
      {activeId === "rooms" && (
        <SectionCard title="Manage rooms" subtitle="Lekki Crest Hotel — edit base prices and availability (demo).">
          <div className="overflow-x-auto">
            <table className="w-full min-w-160 text-left text-sm">
              <thead>
                <tr className="border-b border-mist-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="py-3 pr-3 font-bold">Room</th>
                  <th className="py-3 pr-3 font-bold">Capacity</th>
                  <th className="py-3 pr-3 font-bold">Size</th>
                  <th className="py-3 pr-3 font-bold">Base price / night</th>
                  <th className="py-3 font-bold">Available</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => {
                  const state = roomState[room.id] ?? { price: room.pricePerNight, available: true };
                  return (
                    <tr key={room.id} className="border-b border-mist-100 last:border-0">
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg">
                            <Image src={room.image} alt={room.name} fill sizes="80px" className="object-cover" />
                          </div>
                          <div>
                            <p className="font-bold text-navy-900">{room.name}</p>
                            <p className="text-xs text-slate-500">{room.bedType}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-3">
                        <span className="flex items-center gap-1 font-medium text-navy-900">
                          <Users className="h-4 w-4 text-slate-400" aria-hidden /> {room.capacity} guests
                        </span>
                      </td>
                      <td className="py-3 pr-3 font-medium text-navy-900">{room.sizeSqm} m²</td>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={1}
                            aria-label={`Base price for ${room.name}`}
                            value={state.price}
                            onChange={(e) =>
                              setRoomState((prev) => ({
                                ...prev,
                                [room.id]: { ...prev[room.id], price: Number(e.target.value) || 0 },
                              }))
                            }
                            className="w-32 rounded-xl border border-mist-300 bg-white px-3 py-2 text-sm font-medium text-navy-900 outline-none focus:border-royal-600"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveRoomPrice(room.id)}
                            className={cn(
                              "flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition-colors",
                              savedRoomId === room.id
                                ? "bg-emerald-600 text-white"
                                : "bg-royal-600 text-white hover:bg-royal-600/90"
                            )}
                          >
                            {savedRoomId === room.id ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden /> Saved
                              </>
                            ) : (
                              "Save"
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="py-3">
                        <Toggle
                          checked={state.available}
                          onChange={(v) =>
                            setRoomState((prev) => ({
                              ...prev,
                              [room.id]: { ...prev[room.id], available: v },
                            }))
                          }
                          label={`${room.name} availability`}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-slate-500">Demo only — prices and availability are stored in this browser session.</p>
        </SectionCard>
      )}

      {/* ---------- MANAGE ROOM PRICES ---------- */}
      {activeId === "prices" && (
        <div className="space-y-4">
          <DemoNote text="Demonstration only — seasonal prices are calculated in your browser and never submitted anywhere." />
          {rooms.map((room) => {
            const state = roomState[room.id] ?? { price: room.pricePerNight, available: true };
            const season = SEASONS.find((s) => s.multiplier === seasonByRoom[room.id]) ?? SEASONS[0];
            const seasonalPrice = Math.round(state.price * season.multiplier);
            const saved = savedPriceId === room.id;
            return (
              <SectionCard key={room.id} title={room.name} subtitle={`${room.bedType} · ${room.capacity} guests · ${room.sizeSqm} m²`}>
                <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
                  <div>
                    <label htmlFor={`price-${room.id}`} className={labelCls}>Base price / night (₦)</label>
                    <input
                      id={`price-${room.id}`}
                      type="number"
                      min={1}
                      value={state.price}
                      onChange={(e) =>
                        setRoomState((prev) => ({
                          ...prev,
                          [room.id]: { ...prev[room.id], price: Number(e.target.value) || 0 },
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor={`season-${room.id}`} className={labelCls}>Season</label>
                    <select
                      id={`season-${room.id}`}
                      value={season.multiplier}
                      onChange={(e) => setSeasonByRoom((prev) => ({ ...prev, [room.id]: Number(e.target.value) }))}
                      className={inputCls}
                    >
                      {SEASONS.map((s) => (
                        <option key={s.label} value={s.multiplier}>
                          {s.label} {s.display}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="rounded-xl bg-royal-50 px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      {season.label} price
                    </p>
                    <p className="mt-0.5 text-xl font-extrabold text-navy-900">{formatNaira(seasonalPrice)}</p>
                    <p className="text-xs text-slate-500">per night</p>
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => handleSaveSeasonPrice(room.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition-colors",
                      saved ? "bg-emerald-600" : "bg-royal-600 hover:bg-royal-600/90"
                    )}
                  >
                    {saved ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden /> Saved ✓
                      </>
                    ) : (
                      "Save price"
                    )}
                  </button>
                </div>
              </SectionCard>
            );
          })}
        </div>
      )}

      {/* ---------- MANAGE AVAILABILITY ---------- */}
      {activeId === "availability" && (
        <SectionCard title="Manage availability" subtitle="Tap a day to block or free it — demo only.">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <label htmlFor="avail-room" className={labelCls}>Room</label>
            <select
              id="avail-room"
              value={selectedRoomId}
              onChange={(e) => setSelectedRoomId(e.target.value)}
              className="rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none focus:border-royal-600"
            >
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>{room.name}</option>
              ))}
            </select>
            <span className="text-sm font-semibold text-slate-500">{selectedRoom.name}</span>
          </div>

          {monthState ? (
            <>
              <div className="mb-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Previous month"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-mist-300 text-navy-900 transition-colors hover:bg-mist-100"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <h3 className="text-lg font-extrabold text-navy-900">
                  {MONTH_NAMES[monthState.month]} {monthState.year}
                </h3>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-mist-300 text-navy-900 transition-colors hover:bg-mist-100"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center">
                {WEEKDAYS.map((d) => (
                  <span key={d} className="py-1 text-xs font-bold uppercase tracking-wide text-slate-500">{d}</span>
                ))}
                {Array.from({ length: calendarMeta.leadingBlanks }).map((_, i) => (
                  <span key={`blank-${i}`} aria-hidden />
                ))}
                {Array.from({ length: calendarMeta.daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const iso = isoForDay(monthState.year, monthState.month, day);
                  const blocked = blockedForRoom.has(iso);
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => toggleDayBlocked(day)}
                      aria-pressed={blocked}
                      aria-label={`${MONTH_NAMES[monthState.month]} ${day}, ${blocked ? "blocked" : "available"}`}
                      className={cn(
                        "flex h-11 flex-col items-center justify-center rounded-xl border text-sm font-bold transition-colors",
                        blocked
                          ? "border-gold-500 bg-gold-500 text-white"
                          : "border-mist-200 bg-white text-navy-900 hover:border-royal-600"
                      )}
                    >
                      {day}
                      {!blocked && <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium text-slate-600">
                <span className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded bg-white ring-1 ring-mist-300" aria-hidden />
                  Available <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded bg-gold-500" aria-hidden /> Blocked
                </span>
                <span className="text-slate-500">
                  {blockedForRoom.size} day{blockedForRoom.size === 1 ? "" : "s"} blocked for {selectedRoom.name}
                </span>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">Loading calendar…</p>
          )}
        </SectionCard>
      )}

      {/* ---------- RESERVATIONS ---------- */}
      {activeId === "reservations" && (
        <SectionCard title="Reservations" subtitle="Demonstration reservations at Lekki Crest Hotel.">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {RESERVATION_STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  aria-pressed={statusFilter === status}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                    statusFilter === status
                      ? "bg-royal-600 text-white"
                      : "bg-mist-100 text-slate-600 hover:bg-mist-200"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
            <div className="ml-auto">
              <SearchInput
                value={reservationQuery}
                onChange={setReservationQuery}
                placeholder="Search guest or reference…"
              />
            </div>
          </div>

          {filteredReservations.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="No reservations found"
              body="No demonstration reservations match this filter or search. Try a different status or clear the search."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter("All");
                    setReservationQuery("");
                  }}
                  className="rounded-xl bg-royal-600 px-4 py-2.5 text-sm font-bold text-white"
                >
                  Clear filters
                </button>
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-200 text-left text-sm">
                <thead>
                  <tr className="border-b border-mist-200 text-xs uppercase tracking-wide text-slate-500">
                    <th className="py-3 pr-3 font-bold">Reference</th>
                    <th className="py-3 pr-3 font-bold">Guest</th>
                    <th className="py-3 pr-3 font-bold">Room</th>
                    <th className="py-3 pr-3 font-bold">Dates</th>
                    <th className="py-3 pr-3 font-bold">Guests</th>
                    <th className="py-3 pr-3 font-bold">Total</th>
                    <th className="py-3 pr-3 font-bold">Source</th>
                    <th className="py-3 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReservations.map((r) => (
                    <tr key={r.id} className="border-b border-mist-100 last:border-0">
                      <td className="py-3 pr-3 font-bold text-navy-900">{r.reference}</td>
                      <td className="py-3 pr-3 font-medium text-navy-900">{r.guestName}</td>
                      <td className="py-3 pr-3 text-slate-600">{r.roomName}</td>
                      <td className="py-3 pr-3 whitespace-nowrap text-slate-600">
                        {formatDateShort(r.checkIn)} → {formatDateShort(r.checkOut)}
                      </td>
                      <td className="py-3 pr-3">
                        <span className="flex items-center gap-1 text-slate-600">
                          <Users className="h-4 w-4 text-slate-400" aria-hidden /> {r.guests}
                        </span>
                      </td>
                      <td className="py-3 pr-3 font-bold text-navy-900">{formatNaira(r.total)}</td>
                      <td className="py-3 pr-3 text-slate-600">{r.source}</td>
                      <td className="py-3">
                        <StatusBadge status={r.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {/* ---------- EARNINGS OVERVIEW ---------- */}
      {activeId === "earnings" && (
        <div className="space-y-6">
          <SectionCard title="Earnings — Jan–Dec 2026" subtitle="Demonstration earnings for Lekki Crest Hotel.">
            <BarChart
              data={demoMonthlyEarnings.map((m) => ({ label: m.month, value: m.earnings }))}
              format={formatNairaCompact}
              highlightIndex={demoMonthlyEarnings.length - 1}
            />
          </SectionCard>
          <SectionCard title="Monthly breakdown" subtitle="Earnings and bookings per month (demo).">
            <div className="overflow-x-auto">
              <table className="w-full min-w-120 text-left text-sm">
                <thead>
                  <tr className="border-b border-mist-200 text-xs uppercase tracking-wide text-slate-500">
                    <th className="py-3 pr-3 font-bold">Month</th>
                    <th className="py-3 pr-3 font-bold">Earnings</th>
                    <th className="py-3 font-bold">Bookings</th>
                  </tr>
                </thead>
                <tbody>
                  {demoMonthlyEarnings.map((m) => (
                    <tr key={m.month} className="border-b border-mist-100 last:border-0">
                      <td className="py-2.5 pr-3 font-bold text-navy-900">{m.month}</td>
                      <td className="py-2.5 pr-3 text-slate-600">{formatNaira(m.earnings)}</td>
                      <td className="py-2.5 text-slate-600">{m.bookings}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-mist-200 font-extrabold text-navy-900">
                    <td className="py-3 pr-3">Total</td>
                    <td className="py-3 pr-3">{formatNaira(totalEarnings)}</td>
                    <td className="py-3">{totalBookings}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-gold-100 px-4 py-3 text-xs font-semibold leading-relaxed text-gold-600">
              <Banknote className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              Payouts are demo figures — these earnings are examples only, not real money paid out.
            </p>
          </SectionCard>
        </div>
      )}

      {/* ---------- ANALYTICS ---------- */}
      {activeId === "analytics" && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard title="Occupancy by room type" subtitle="Share of nights booked, demo figures.">
              <ShareBars
                data={[
                  { label: "Deluxe Room", value: 78, sub: "% occupancy" },
                  { label: "Standard Room", value: 64, sub: "% occupancy" },
                  { label: "Executive Suite", value: 52, sub: "% occupancy" },
                ]}
                format={(v) => `${v}%`}
              />
            </SectionCard>
            <SectionCard title="Where bookings come from" subtitle="Demo booking sources.">
              <ShareBars
                data={demoBookingSources.map((s) => ({
                  label: s.source,
                  value: s.bookings,
                  sub: `${s.share}%`,
                }))}
                format={(v) => `${v} bookings`}
              />
            </SectionCard>
          </div>

          <SectionCard title="Top-performing room" subtitle="Most booked room type at Lekki Crest Hotel (demo).">
            <div className="flex flex-col gap-5 sm:flex-row">
              <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-2xl sm:w-64">
                <Image
                  src={deluxeRoom.image}
                  alt={deluxeRoom.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 256px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="flex items-center gap-2 text-lg font-extrabold text-navy-900">
                  <TrendingUp className="h-5 w-5 text-royal-600" aria-hidden />
                  Deluxe Room
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {deluxeRoom.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="rounded-xl bg-mist-100 px-3 py-2 text-sm font-bold text-navy-900">
                    {deluxeReservations.length} demo bookings
                  </span>
                  <span className="rounded-xl bg-mist-100 px-3 py-2 text-sm font-bold text-navy-900">
                    {formatNaira(deluxeEarnings)} demo earnings
                  </span>
                  <span className="rounded-xl bg-royal-50 px-3 py-2 text-sm font-bold text-royal-600">
                    78% occupancy
                  </span>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Bookings and earnings counted from the demonstration reservations on this dashboard.
                </p>
              </div>
            </div>
          </SectionCard>
        </div>
      )}

      {/* ---------- ACCOUNT SETTINGS ---------- */}
      {activeId === "settings" && (
        <div className="space-y-6">
          <p className="flex items-start gap-2 rounded-xl border border-gold-400/60 bg-gold-100 px-4 py-3 text-sm font-semibold leading-relaxed text-gold-600">
            <Eye className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            Demonstration only — no real bank details are submitted or stored anywhere; this form never leaves your browser.
          </p>
          <SectionCard title="Payout details" subtitle="Where RoomFinder would send your earnings (demo).">
            {payoutSaved && (
              <p className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
                Payout details saved — demo only, nothing was sent anywhere.
              </p>
            )}
            <form onSubmit={handleSavePayout} className="max-w-lg space-y-5" noValidate>
              <div>
                <label htmlFor="payout-bank" className={labelCls}>Bank name</label>
                <select
                  id="payout-bank"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className={inputCls}
                >
                  {BANKS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="payout-account" className={labelCls}>Account number (10 digits)</label>
                <input
                  id="payout-account"
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 0123456789"
                  className={inputCls}
                />
                {payoutError && <p className={errorCls}>{payoutError}</p>}
              </div>
              <div>
                <label htmlFor="payout-name" className={labelCls}>Account name</label>
                <input
                  id="payout-name"
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="e.g. Lekki Crest Hotel Ltd"
                  className={inputCls}
                />
              </div>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600/90"
              >
                <Check className="h-4 w-4" aria-hidden /> Save payout details
              </button>
            </form>
          </SectionCard>
        </div>
      )}
    </DashboardShell>
  );
}
