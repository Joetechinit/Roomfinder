"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  BedDouble,
  CalendarDays,
  CheckCircle2,
  FileText,
  Globe,
  Hotel as HotelIcon,
  LayoutDashboard,
  MapPin,
  Pencil,
  Plus,
  SearchX,
  Settings,
  Star,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  DashboardShell,
  type DashboardNavItem,
} from "@/components/dashboard/DashboardShell";
import {
  BarChart,
  DemoNote,
  EmptyState,
  Modal,
  SearchInput,
  SectionCard,
  StatCard,
  StatusBadge,
  Toggle,
  errorCls,
  inputCls,
  labelCls,
} from "@/components/dashboard/ui";
import {
  bookingKind,
  demoCountries,
  demoCustomers,
  demoMonthlyEarnings,
  demoPendingProperties,
  demoPromos,
  seedDemoBookings,
} from "@/data/dashboard";
import { articles } from "@/data/articles";
import { destinations } from "@/data/destinations";
import { hotels } from "@/data/hotels";
import { getRoomsForHotel } from "@/data/rooms";
import { formatDateShort, formatNaira, getTodayServerSnapshot, getTodaySnapshot } from "@/lib/utils";
import type { AdminEnquiry } from "@/lib/data";
import type {
  AccommodationType,
  Article,
  DemoBooking,
  DemoPendingProperty,
  DemoPromo,
  Destination,
  Hotel,
} from "@/types";

/* ---------- Section titles ---------- */

const SECTION_TITLES: Record<string, { title: string; subtitle: string }> = {
  overview: {
    title: "Admin overview",
    subtitle: "Demo figures for the whole RoomFinder site.",
  },
  hotels: {
    title: "Hotel management",
    subtitle: "Search, edit and suspend the demo hotels listed on RoomFinder.",
  },
  rooms: {
    title: "Room management",
    subtitle: "Every demo room across all listed hotels.",
  },
  bookings: {
    title: "Booking management",
    subtitle: "Bookings, filtered by status or searched by guest, hotel or reference.",
  },
  enquiries: {
    title: "Hall enquiries",
    subtitle: "Enquiries sent from the event hall pages — live from the database.",
  },
  customers: {
    title: "Customer management",
    subtitle: "Demo customer accounts registered on RoomFinder.",
  },
  approvals: {
    title: "Property approvals",
    subtitle: "New demo properties waiting for a listing decision.",
  },
  destinations: {
    title: "Destination management",
    subtitle: "The demo destinations shown on the public site.",
  },
  blog: {
    title: "Blog management",
    subtitle: "Demo travel-guide articles published on RoomFinder.",
  },
  promotions: {
    title: "Promotions",
    subtitle: "Demo discount codes offered to guests.",
  },
  countries: {
    title: "Country management",
    subtitle: "Markets RoomFinder operates in — or is preparing for.",
  },
  settings: {
    title: "Website settings",
    subtitle: "Demo site details shown across the public pages.",
  },
};

/** Compact naira for chart labels, e.g. ₦3.9m. */
function compactNaira(v: number): string {
  if (v >= 1_000_000) {
    return `₦${(v / 1_000_000).toFixed(1).replace(/\.0$/, "")}m`;
  }
  if (v >= 1_000) return `₦${Math.round(v / 1_000)}k`;
  return formatNaira(v);
}

const ACCOMMODATION_TYPES: AccommodationType[] = [
  "Luxury",
  "Budget",
  "Resort",
  "Apartment",
  "Boutique",
];

type HotelStatus = "Active" | "Suspended";
type BookingFilter = "All" | "Confirmed" | "Completed" | "Cancelled";

/**
 * Admin console (client component). Real bookings and hall enquiries
 * arrive as props from the server wrapper in app/admin/page.tsx:
 * an array means the database is live (possibly empty), null means
 * it could not be reached and the demo data below is used instead.
 * Every other section is still demonstration data.
 */
export function AdminDashboard({
  realBookings,
  realEnquiries,
}: {
  realBookings: DemoBooking[] | null;
  realEnquiries: AdminEnquiry[] | null;
}) {
  const [section, setSection] = useState("overview");

  /* ---------- Shared demo state ---------- */
  // "Today" comes from useSyncExternalStore (no Date during prerender,
  // no state set in an effect); bookings derive from it.
  const today = useSyncExternalStore(
    () => () => {},
    getTodaySnapshot,
    getTodayServerSnapshot
  );
  const bookings = useMemo(
    () =>
      realBookings !== null
        ? realBookings
        : today
          ? seedDemoBookings(today)
          : [],
    [realBookings, today]
  );

  /* ---------- Overview: nothing else needed (bookings above) ---------- */

  /* ---------- Hotels ---------- */
  const [hotelList, setHotelList] = useState<Hotel[]>(hotels);
  const [hotelStatus, setHotelStatus] = useState<Record<string, HotelStatus>>(
    () =>
      Object.fromEntries(
        hotels.map((h) => [h.slug, "Active" as HotelStatus])
      ) as Record<string, HotelStatus>
  );
  const [hotelQuery, setHotelQuery] = useState("");
  const [hotelType, setHotelType] = useState<"All" | AccommodationType>("All");
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);
  const [hotelForm, setHotelForm] = useState({
    name: "",
    city: "",
    stars: "4",
    pricePerNight: "",
  });

  const filteredHotels = useMemo(() => {
    const q = hotelQuery.trim().toLowerCase();
    return hotelList.filter((h) => {
      const matchesQuery =
        !q || h.name.toLowerCase().includes(q) || h.city.toLowerCase().includes(q);
      const matchesType = hotelType === "All" || h.type === hotelType;
      return matchesQuery && matchesType;
    });
  }, [hotelList, hotelQuery, hotelType]);

  const openHotelEdit = (hotel: Hotel) => {
    setEditingHotel(hotel);
    setHotelForm({
      name: hotel.name,
      city: hotel.city,
      stars: String(hotel.stars),
      pricePerNight: String(hotel.pricePerNight),
    });
  };

  const saveHotelEdit = () => {
    if (!editingHotel) return;
    const stars = Math.min(5, Math.max(1, parseInt(hotelForm.stars, 10) || editingHotel.stars));
    const pricePerNight =
      parseInt(hotelForm.pricePerNight, 10) || editingHotel.pricePerNight;
    setHotelList((prev) =>
      prev.map((h) =>
        h.slug === editingHotel.slug
          ? { ...h, name: hotelForm.name.trim() || h.name, city: hotelForm.city.trim() || h.city, stars, pricePerNight }
          : h
      )
    );
    setEditingHotel(null);
  };

  const toggleHotelStatus = (slug: string) => {
    setHotelStatus((prev) => ({
      ...prev,
      [slug]: prev[slug] === "Active" ? "Suspended" : "Active",
    }));
  };

  /* ---------- Rooms ---------- */
  const allRooms = useMemo(
    () =>
      hotels.flatMap((h) =>
        getRoomsForHotel(h).map((r) => ({ ...r, hotelName: h.name }))
      ),
    []
  );
  const [roomQuery, setRoomQuery] = useState("");
  const filteredRooms = useMemo(() => {
    const q = roomQuery.trim().toLowerCase();
    if (!q) return allRooms;
    return allRooms.filter(
      (r) =>
        r.name.toLowerCase().includes(q) || r.hotelName.toLowerCase().includes(q)
    );
  }, [allRooms, roomQuery]);

  /* ---------- Bookings ---------- */
  const [bookingFilter, setBookingFilter] = useState<BookingFilter>("All");
  const [bookingQuery, setBookingQuery] = useState("");
  const filteredBookings = useMemo(() => {
    const q = bookingQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const kind = bookingKind(b, today);
      const matchesFilter =
        bookingFilter === "All" ||
        (bookingFilter === "Confirmed" && kind === "upcoming") ||
        (bookingFilter === "Completed" && kind === "completed") ||
        (bookingFilter === "Cancelled" && kind === "cancelled");
      const matchesQuery =
        !q ||
        b.guestName.toLowerCase().includes(q) ||
        b.hotelName.toLowerCase().includes(q) ||
        b.reference.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [bookings, bookingFilter, bookingQuery, today]);

  /* ---------- Customers ---------- */
  const [customerQuery, setCustomerQuery] = useState("");
  const filteredCustomers = useMemo(() => {
    const q = customerQuery.trim().toLowerCase();
    if (!q) return demoCustomers;
    return demoCustomers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
    );
  }, [customerQuery]);

  /* ---------- Approvals ---------- */
  const [pendingProperties, setPendingProperties] =
    useState<DemoPendingProperty[]>(demoPendingProperties);
  const pendingCount = pendingProperties.filter((p) => p.status === "Pending").length;
  const approvedCount = pendingProperties.filter((p) => p.status === "Approved").length;
  const rejectedCount = pendingProperties.filter((p) => p.status === "Rejected").length;

  const decideProperty = (id: number, status: "Approved" | "Rejected") => {
    setPendingProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  /* ---------- Destinations ---------- */
  const [destList, setDestList] = useState<Destination[]>(destinations);
  const [destModalOpen, setDestModalOpen] = useState(false);
  const [editingDest, setEditingDest] = useState<Destination | null>(null);
  const [destForm, setDestForm] = useState({
    name: "",
    tagline: "",
    propertiesCount: "",
    intro: "",
  });

  const openDestAdd = () => {
    setEditingDest(null);
    setDestForm({ name: "", tagline: "", propertiesCount: "", intro: "" });
    setDestModalOpen(true);
  };

  const openDestEdit = (dest: Destination) => {
    setEditingDest(dest);
    setDestForm({
      name: dest.name,
      tagline: dest.tagline,
      propertiesCount: String(dest.propertiesCount),
      intro: dest.intro,
    });
    setDestModalOpen(true);
  };

  const saveDestination = () => {
    const name = destForm.name.trim();
    if (!name) return;
    const propertiesCount = Math.max(
      0,
      parseInt(destForm.propertiesCount, 10) || 0
    );
    if (editingDest) {
      setDestList((prev) =>
        prev.map((d) =>
          d.id === editingDest.id
            ? {
                ...d,
                name,
                tagline: destForm.tagline.trim(),
                propertiesCount,
                intro: destForm.intro.trim(),
              }
            : d
        )
      );
    } else {
      const nextId = Math.max(...destList.map((d) => d.id), 0) + 1;
      setDestList((prev) => [
        ...prev,
        {
          id: nextId,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
          name,
          tagline: destForm.tagline.trim(),
          // Placeholder photo: new destinations reuse the first destination's image.
          image: destinations[0].image,
          propertiesCount,
          intro: destForm.intro.trim(),
          // Landing-page details start empty for a new destination.
          neighbourhoods: [],
          bestTime: "Add the best time to visit for this destination.",
          gettingThere: "Add how travellers typically get here.",
          gettingAround: "Add how travellers typically get around.",
        },
      ]);
    }
    setDestModalOpen(false);
  };

  /* ---------- Blog ---------- */
  const [articleList, setArticleList] = useState<Article[]>(articles);
  const [articleStatus, setArticleStatus] = useState<Record<number, "Published" | "Draft">>(
    () =>
      Object.fromEntries(
        articles.map((a) => [a.id, "Published" as const])
      ) as Record<number, "Published" | "Draft">
  );
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [articleForm, setArticleForm] = useState({
    title: "",
    category: "",
    excerpt: "",
  });
  const articleCategories = useMemo(
    () => [...new Set(articleList.map((a) => a.category))],
    [articleList]
  );

  const openArticleEdit = (article: Article) => {
    setEditingArticle(article);
    setArticleForm({
      title: article.title,
      category: article.category,
      excerpt: article.excerpt,
    });
  };

  const saveArticleEdit = () => {
    if (!editingArticle) return;
    setArticleList((prev) =>
      prev.map((a) =>
        a.id === editingArticle.id
          ? {
              ...a,
              title: articleForm.title.trim() || a.title,
              category: articleForm.category || a.category,
              excerpt: articleForm.excerpt.trim() || a.excerpt,
            }
          : a
      )
    );
    setEditingArticle(null);
  };

  const toggleArticleStatus = (id: number) => {
    setArticleStatus((prev) => ({
      ...prev,
      [id]: prev[id] === "Published" ? "Draft" : "Published",
    }));
  };

  /* ---------- Promotions ---------- */
  const [promoList, setPromoList] = useState<DemoPromo[]>(demoPromos);
  const [promoForm, setPromoForm] = useState({
    code: "",
    discountPct: "",
    description: "",
    expiry: "",
  });
  const [promoErrors, setPromoErrors] = useState<{ code?: string; discountPct?: string }>({});
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  const createPromo = () => {
    const errors: { code?: string; discountPct?: string } = {};
    if (!promoForm.code.trim()) errors.code = "Enter a promo code.";
    const discount = parseInt(promoForm.discountPct, 10);
    if (Number.isNaN(discount) || discount < 1 || discount > 90) {
      errors.discountPct = "Discount must be between 1% and 90%.";
    }
    setPromoErrors(errors);
    if (Object.keys(errors).length > 0) return;
    const nextId = Math.max(...promoList.map((p) => p.id), 0) + 1;
    const code = promoForm.code.trim().toUpperCase();
    setPromoList((prev) => [
      ...prev,
      {
        id: nextId,
        code,
        discountPct: discount,
        description: promoForm.description.trim(),
        expiry: promoForm.expiry,
        uses: 0,
        active: true,
      },
    ]);
    setPromoForm({ code: "", discountPct: "", description: "", expiry: "" });
    setPromoSuccess(`Promo ${code} created — demo. It is live now.`);
  };

  const togglePromo = (id: number) => {
    setPromoList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  /* ---------- Settings ---------- */
  const [siteName, setSiteName] = useState("RoomFinder");
  const [siteTagline, setSiteTagline] = useState("Find Your Perfect Stay");
  const [supportEmail, setSupportEmail] = useState("support@roomfinder.ng");
  const [supportPhone, setSupportPhone] = useState("+234 800 123 4567");
  const [demoMode, setDemoMode] = useState(true);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const saveSettings = () => {
    setSettingsSaved(true);
  };

  /* ---------- Nav ---------- */
  const navItems: DashboardNavItem[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "hotels", label: "Hotels", icon: HotelIcon },
    { id: "rooms", label: "Rooms", icon: BedDouble },
    { id: "bookings", label: "Bookings", icon: CalendarDays },
    { id: "enquiries", label: "Enquiries", icon: FileText, badge: realEnquiries?.length },
    { id: "customers", label: "Customers", icon: Users },
    { id: "approvals", label: "Approvals", icon: CheckCircle2, badge: pendingCount },
    { id: "destinations", label: "Destinations", icon: MapPin },
    { id: "blog", label: "Blog", icon: FileText },
    { id: "promotions", label: "Promotions", icon: Tag },
    { id: "countries", label: "Countries", icon: Globe },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const active = SECTION_TITLES[section] ?? SECTION_TITLES.overview;

  const tableWrap = "overflow-x-auto -mx-5 px-5 sm:-mx-6 sm:px-6";
  const thCls = "px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wide text-slate-500";
  const tdCls = "px-3 py-3 text-sm text-navy-900 align-top";
  const filterChip = (isActive: boolean) =>
    `rounded-full px-3.5 py-2 text-sm font-bold transition-colors ${
      isActive
        ? "bg-royal-600 text-white"
        : "bg-mist-100 text-navy-900 hover:bg-mist-200"
    }`;

  return (
    <DashboardShell
      brand="Admin Console"
      brandTagline="Manage hotels, bookings, customers and the site."
      userName="RoomFinder Admin"
      userRole="Administrator · demo account"
      navItems={navItems}
      activeId={section}
      onNavigate={setSection}
      title={active.title}
      subtitle={active.subtitle}
    >
      {section === "overview" && (
        <div className="space-y-6">
          <DemoNote
            text={
              realBookings !== null
                ? "Live data — the bookings and hall enquiries below come from the RoomFinder database. Every other figure on this console is still demonstration data."
                : "Demonstration admin console — every hotel, booking, customer and figure here is invented example data. Nothing is a real business record."
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={HotelIcon}
              label="Total hotels"
              value={String(hotelList.length)}
              sub={`across ${destList.length} destinations`}
              tone="royal"
            />
            <StatCard
              icon={CalendarDays}
              label="Total bookings"
              value={realBookings !== null ? String(realBookings.length) : "412"}
              sub={realBookings !== null ? "live bookings in the database" : "demo, all time"}
              tone="navy"
            />
            <StatCard
              icon={FileText}
              label="Hall enquiries"
              value={realEnquiries !== null ? String(realEnquiries.length) : "—"}
              sub={
                realEnquiries !== null
                  ? "live enquiries in the database"
                  : "database not connected"
              }
              tone="gold"
            />
            <StatCard
              icon={Users}
              label="Total customers"
              value="1,284"
              sub="registered demo accounts"
              tone="green"
            />
          </div>
          <SectionCard
            title="Monthly earnings"
            subtitle="Demo gross booking value, last 6 months."
          >
            <BarChart
              data={demoMonthlyEarnings
                .slice(-6)
                .map((m) => ({ label: m.month, value: m.earnings }))}
              format={compactNaira}
              highlightIndex={5}
            />
          </SectionCard>
          <SectionCard title="Recent bookings" subtitle={realBookings !== null ? "The latest live bookings." : "The latest demo bookings."}>
            {bookings.length === 0 ? (
              <p className="text-sm text-slate-500">
                {realBookings !== null ? "No bookings yet." : "Loading demo bookings…"}
              </p>
            ) : (
              <div className={tableWrap}>
                <table className="w-full min-w-[640px] border-collapse">
                  <thead>
                    <tr className="border-b border-mist-200">
                      <th className={thCls}>Hotel</th>
                      <th className={thCls}>Guest</th>
                      <th className={thCls}>Dates</th>
                      <th className={thCls}>Total</th>
                      <th className={thCls}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 5).map((b) => (
                      <tr key={b.reference} className="border-b border-mist-100 last:border-0">
                        <td className={tdCls}>
                          <span className="font-bold">{b.hotelName}</span>
                          <span className="block text-xs text-slate-500">{b.roomName}</span>
                        </td>
                        <td className={tdCls}>{b.guestName}</td>
                        <td className={tdCls}>
                          {formatDateShort(b.checkIn)} – {formatDateShort(b.checkOut)}
                        </td>
                        <td className={tdCls}>{formatNaira(b.total)}</td>
                        <td className={tdCls}>
                          <StatusBadge status={b.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </SectionCard>
          {realEnquiries !== null && (
            <SectionCard title="Recent hall enquiries" subtitle="The latest enquiries from the event hall pages.">
              {realEnquiries.length === 0 ? (
                <p className="text-sm text-slate-500">No hall enquiries yet.</p>
              ) : (
                <div className={tableWrap}>
                  <table className="w-full min-w-[640px] border-collapse">
                    <thead>
                      <tr className="border-b border-mist-200">
                        <th className={thCls}>Reference</th>
                        <th className={thCls}>Hall</th>
                        <th className={thCls}>Guest</th>
                        <th className={thCls}>Event date</th>
                        <th className={thCls}>Guests</th>
                        <th className={thCls}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {realEnquiries.slice(0, 5).map((e) => (
                        <tr key={e.reference} className="border-b border-mist-100 last:border-0">
                          <td className={tdCls}>
                            <span className="font-bold">{e.reference}</span>
                          </td>
                          <td className={tdCls}>{e.hallName}</td>
                          <td className={tdCls}>
                            <span className="block font-semibold">{e.name}</span>
                            <span className="block text-xs text-slate-500">{e.phone}</span>
                          </td>
                          <td className={tdCls}>{formatDateShort(e.eventDate)}</td>
                          <td className={tdCls}>{e.guests}</td>
                          <td className={tdCls}>
                            <StatusBadge status={e.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </SectionCard>
          )}
        </div>
      )}

      {section === "hotels" && (
        <SectionCard title="Hotels" subtitle="10 demo hotels listed on RoomFinder.">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <SearchInput
              value={hotelQuery}
              onChange={setHotelQuery}
              placeholder="Search by name or city"
            />
            <select
              value={hotelType}
              onChange={(e) => setHotelType(e.target.value as "All" | AccommodationType)}
              aria-label="Filter by type"
              className={inputCls}
            >
              <option value="All">All types</option>
              {ACCOMMODATION_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          {filteredHotels.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No hotels found"
              body="Try a different name, city or accommodation type."
            />
          ) : (
            <div className={tableWrap}>
              <table className="w-full min-w-[760px] border-collapse">
                <thead>
                  <tr className="border-b border-mist-200">
                    <th className={thCls}>Hotel</th>
                    <th className={thCls}>Type</th>
                    <th className={thCls}>Stars</th>
                    <th className={thCls}>Rating</th>
                    <th className={thCls}>Price / night</th>
                    <th className={thCls}>Status</th>
                    <th className={thCls}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHotels.map((h) => (
                    <tr key={h.slug} className="border-b border-mist-100 last:border-0">
                      <td className={tdCls}>
                        <span className="flex items-center gap-3">
                          <Image
                            src={h.image}
                            alt={h.name}
                            width={64}
                            height={48}
                            className="h-12 w-16 shrink-0 rounded-lg object-cover"
                          />
                          <span>
                            <span className="block font-bold">{h.name}</span>
                            <span className="block text-xs text-slate-500">
                              {h.area}, {h.city}
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className={tdCls}>{h.type}</td>
                      <td className={tdCls}>
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Star className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden />
                          {h.stars}
                        </span>
                      </td>
                      <td className={tdCls}>{h.rating.toFixed(1)} / 10</td>
                      <td className={tdCls}>{formatNaira(h.pricePerNight)}</td>
                      <td className={tdCls}>
                        <StatusBadge status={hotelStatus[h.slug]} />
                      </td>
                      <td className={tdCls}>
                        <span className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openHotelEdit(h)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-royal-50 px-3 py-2 text-xs font-bold text-royal-600 transition-colors hover:bg-royal-600 hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleHotelStatus(h.slug)}
                            className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                              hotelStatus[h.slug] === "Active"
                                ? "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                                : "bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                            }`}
                          >
                            {hotelStatus[h.slug] === "Active" ? "Suspend" : "Activate"}
                          </button>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {section === "rooms" && (
        <SectionCard title="Rooms" subtitle={`${allRooms.length} demo rooms across all hotels.`}>
          <div className="mb-4">
            <SearchInput
              value={roomQuery}
              onChange={setRoomQuery}
              placeholder="Search by room or hotel name"
            />
          </div>
          {filteredRooms.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No rooms found"
              body="Try a different room or hotel name."
            />
          ) : (
            <div className={tableWrap}>
              <table className="w-full min-w-[720px] border-collapse">
                <thead>
                  <tr className="border-b border-mist-200">
                    <th className={thCls}>Room</th>
                    <th className={thCls}>Hotel</th>
                    <th className={thCls}>Capacity</th>
                    <th className={thCls}>Size</th>
                    <th className={thCls}>Price / night</th>
                    <th className={thCls}>Facilities</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRooms.map((r) => (
                    <tr key={r.id} className="border-b border-mist-100 last:border-0">
                      <td className={tdCls}>
                        <span className="flex items-center gap-3">
                          <Image
                            src={r.image}
                            alt={r.name}
                            width={64}
                            height={48}
                            className="h-12 w-16 shrink-0 rounded-lg object-cover"
                          />
                          <span>
                            <span className="block font-bold">{r.name}</span>
                            <span className="block text-xs text-slate-500">{r.bedType}</span>
                          </span>
                        </span>
                      </td>
                      <td className={tdCls}>{r.hotelName}</td>
                      <td className={tdCls}>{r.capacity} guests</td>
                      <td className={tdCls}>{r.sizeSqm} m²</td>
                      <td className={tdCls}>{formatNaira(r.pricePerNight)}</td>
                      <td className={tdCls}>
                        <span className="flex flex-wrap gap-1.5">
                          {r.facilities.slice(0, 3).map((f) => (
                            <span
                              key={f}
                              className="rounded-full bg-mist-100 px-2.5 py-1 text-[0.7rem] font-semibold text-navy-900"
                            >
                              {f}
                            </span>
                          ))}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {section === "bookings" && (
        <SectionCard
          title="Bookings"
          subtitle={
            realBookings !== null
              ? "Live bookings from the database."
              : "Demo bookings — nothing here is a real reservation."
          }
        >
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bookings by status">
              {(["All", "Confirmed", "Completed", "Cancelled"] as BookingFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setBookingFilter(f)}
                  aria-pressed={bookingFilter === f}
                  className={filterChip(bookingFilter === f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <SearchInput
              value={bookingQuery}
              onChange={setBookingQuery}
              placeholder="Search guest, hotel or reference"
            />
          </div>
          {filteredBookings.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="No bookings match"
              body="Try a different status filter or search — guest name, hotel or booking reference."
            />
          ) : (
            <div className={tableWrap}>
              <table className="w-full min-w-[720px] border-collapse">
                <thead>
                  <tr className="border-b border-mist-200">
                    <th className={thCls}>Reference</th>
                    <th className={thCls}>Guest</th>
                    <th className={thCls}>Hotel</th>
                    <th className={thCls}>Dates</th>
                    <th className={thCls}>Total</th>
                    <th className={thCls}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b) => (
                    <tr key={b.reference} className="border-b border-mist-100 last:border-0">
                      <td className={tdCls}>
                        <span className="font-bold">{b.reference}</span>
                      </td>
                      <td className={tdCls}>
                        <span className="block font-semibold">{b.guestName}</span>
                        <span className="block text-xs text-slate-500">{b.guestEmail}</span>
                      </td>
                      <td className={tdCls}>
                        <span className="block font-semibold">{b.hotelName}</span>
                        <span className="block text-xs text-slate-500">
                          {b.roomName} · {b.nights} night{b.nights === 1 ? "" : "s"}
                        </span>
                      </td>
                      <td className={tdCls}>
                        {formatDateShort(b.checkIn)} – {formatDateShort(b.checkOut)}
                      </td>
                      <td className={tdCls}>{formatNaira(b.total)}</td>
                      <td className={tdCls}>
                        <StatusBadge status={b.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {section === "enquiries" && (
        <SectionCard
          title="Hall enquiries"
          subtitle={
            realEnquiries !== null
              ? "Enquiries sent from the event hall pages — live from the database."
              : "The database is not connected, so no live enquiries can be shown."
          }
        >
          {realEnquiries === null ? (
            <EmptyState
              icon={FileText}
              title="No live enquiries"
              body="Connect the database (Supabase) to see the enquiries guests send from the event hall pages."
            />
          ) : realEnquiries.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No hall enquiries yet"
              body="Enquiries sent from an event hall page will appear here."
            />
          ) : (
            <div className={tableWrap}>
              <table className="w-full min-w-[720px] border-collapse">
                <thead>
                  <tr className="border-b border-mist-200">
                    <th className={thCls}>Reference</th>
                    <th className={thCls}>Hall</th>
                    <th className={thCls}>Guest</th>
                    <th className={thCls}>Event date</th>
                    <th className={thCls}>Guests</th>
                    <th className={thCls}>Message</th>
                    <th className={thCls}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {realEnquiries.map((e) => (
                    <tr key={e.reference} className="border-b border-mist-100 last:border-0">
                      <td className={tdCls}>
                        <span className="font-bold">{e.reference}</span>
                      </td>
                      <td className={tdCls}>
                        <span className="block font-semibold">{e.hallName}</span>
                      </td>
                      <td className={tdCls}>
                        <span className="block font-semibold">{e.name}</span>
                        <span className="block text-xs text-slate-500">{e.phone}</span>
                      </td>
                      <td className={tdCls}>{formatDateShort(e.eventDate)}</td>
                      <td className={tdCls}>{e.guests}</td>
                      <td className={tdCls}>
                        <span className="block max-w-55 text-slate-600">
                          {e.message || "—"}
                        </span>
                      </td>
                      <td className={tdCls}>
                        <StatusBadge status={e.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {section === "customers" && (
        <SectionCard title="Customers" subtitle="Demo customer accounts — invented example people.">
          <div className="mb-4">
            <SearchInput
              value={customerQuery}
              onChange={setCustomerQuery}
              placeholder="Search by name or email"
            />
          </div>
          {filteredCustomers.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No customers found"
              body="Try a different name or email address."
            />
          ) : (
            <div className={tableWrap}>
              <table className="w-full min-w-[760px] border-collapse">
                <thead>
                  <tr className="border-b border-mist-200">
                    <th className={thCls}>Name</th>
                    <th className={thCls}>Email</th>
                    <th className={thCls}>Phone</th>
                    <th className={thCls}>City</th>
                    <th className={thCls}>Bookings</th>
                    <th className={thCls}>Total spent</th>
                    <th className={thCls}>Joined</th>
                    <th className={thCls}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((c) => (
                    <tr key={c.id} className="border-b border-mist-100 last:border-0">
                      <td className={tdCls}>
                        <span className="font-bold">{c.name}</span>
                      </td>
                      <td className={tdCls}>{c.email}</td>
                      <td className={tdCls}>{c.phone}</td>
                      <td className={tdCls}>{c.city}</td>
                      <td className={tdCls}>{c.bookings}</td>
                      <td className={tdCls}>{formatNaira(c.totalSpent)}</td>
                      <td className={tdCls}>{formatDateShort(c.joined)}</td>
                      <td className={tdCls}>
                        <StatusBadge status={c.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {section === "approvals" && (
        <SectionCard
          title="Property approvals"
          subtitle="Demo properties submitted by owners, waiting for a listing decision."
        >
          <p className="mb-4 text-sm font-semibold text-navy-900">
            {pendingCount} pending · {approvedCount} approved · {rejectedCount} rejected
          </p>
          <div className={tableWrap}>
            <table className="w-full min-w-[720px] border-collapse">
              <thead>
                <tr className="border-b border-mist-200">
                  <th className={thCls}>Property</th>
                  <th className={thCls}>Owner</th>
                  <th className={thCls}>Location</th>
                  <th className={thCls}>Type</th>
                  <th className={thCls}>Rooms</th>
                  <th className={thCls}>Submitted</th>
                  <th className={thCls}>Status</th>
                  <th className={thCls}>Decision</th>
                </tr>
              </thead>
              <tbody>
                {pendingProperties.map((p) => (
                  <tr key={p.id} className="border-b border-mist-100 last:border-0">
                    <td className={tdCls}>
                      <span className="font-bold">{p.name}</span>
                    </td>
                    <td className={tdCls}>{p.owner}</td>
                    <td className={tdCls}>
                      {p.area}, {p.city}
                    </td>
                    <td className={tdCls}>{p.type}</td>
                    <td className={tdCls}>{p.rooms}</td>
                    <td className={tdCls}>{formatDateShort(p.submitted)}</td>
                    <td className={tdCls}>
                      <StatusBadge status={p.status} />
                    </td>
                    <td className={tdCls}>
                      {p.status === "Pending" ? (
                        <span className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => decideProperty(p.id, "Approved")}
                            className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => decideProperty(p.id, "Rejected")}
                            className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                          >
                            Reject
                          </button>
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-slate-500">Decided</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {section === "destinations" && (
        <SectionCard
          title="Destinations"
          subtitle="Demo destinations shown on the public site."
          action={
            <button
              type="button"
              onClick={openDestAdd}
              className="inline-flex items-center gap-1.5 rounded-xl bg-royal-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
            >
              <Plus className="h-4 w-4" aria-hidden />
              Add destination
            </button>
          }
        >
          <div className={tableWrap}>
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-mist-200">
                  <th className={thCls}>Destination</th>
                  <th className={thCls}>Tagline</th>
                  <th className={thCls}>Properties</th>
                  <th className={thCls}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {destList.map((d) => (
                  <tr key={d.id} className="border-b border-mist-100 last:border-0">
                    <td className={tdCls}>
                      <span className="flex items-center gap-3">
                        <Image
                          src={d.image}
                          alt={d.name}
                          width={64}
                          height={48}
                          className="h-12 w-16 shrink-0 rounded-lg object-cover"
                        />
                        <span className="font-bold">{d.name}</span>
                      </span>
                    </td>
                    <td className={tdCls}>{d.tagline}</td>
                    <td className={tdCls}>{d.propertiesCount.toLocaleString("en-NG")}</td>
                    <td className={tdCls}>
                      <button
                        type="button"
                        onClick={() => openDestEdit(d)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-royal-50 px-3 py-2 text-xs font-bold text-royal-600 transition-colors hover:bg-royal-600 hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden />
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {section === "blog" && (
        <SectionCard title="Blog articles" subtitle="Demo travel-guide articles published on RoomFinder.">
          <p className="mb-4 rounded-xl bg-royal-50 px-4 py-2.5 text-xs font-semibold leading-relaxed text-royal-600 sm:text-sm">
            Full article editing with body content arrives in Phase 5.
          </p>
          <div className={tableWrap}>
            <table className="w-full min-w-[720px] border-collapse">
              <thead>
                <tr className="border-b border-mist-200">
                  <th className={thCls}>Article</th>
                  <th className={thCls}>Category</th>
                  <th className={thCls}>Date</th>
                  <th className={thCls}>Read time</th>
                  <th className={thCls}>Status</th>
                  <th className={thCls}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {articleList.map((a) => (
                  <tr key={a.id} className="border-b border-mist-100 last:border-0">
                    <td className={tdCls}>
                      <span className="flex items-center gap-3">
                        <Image
                          src={a.image}
                          alt={a.title}
                          width={64}
                          height={48}
                          className="h-12 w-16 shrink-0 rounded-lg object-cover"
                        />
                        <span className="max-w-xs font-bold leading-snug">{a.title}</span>
                      </span>
                    </td>
                    <td className={tdCls}>{a.category}</td>
                    <td className={tdCls}>{a.date}</td>
                    <td className={tdCls}>{a.readTime}</td>
                    <td className={tdCls}>
                      <StatusBadge status={articleStatus[a.id]} />
                    </td>
                    <td className={tdCls}>
                      <span className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openArticleEdit(a)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-royal-50 px-3 py-2 text-xs font-bold text-royal-600 transition-colors hover:bg-royal-600 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleArticleStatus(a.id)}
                          className="rounded-lg bg-mist-100 px-3 py-2 text-xs font-bold text-navy-900 transition-colors hover:bg-mist-200"
                        >
                          {articleStatus[a.id] === "Published" ? "Set to draft" : "Publish"}
                        </button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {section === "promotions" && (
        <div className="space-y-6">
          <SectionCard title="Create a promo" subtitle="Demo discount codes — no real money is ever discounted.">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="promo-code">
                  Promo code
                </label>
                <input
                  id="promo-code"
                  type="text"
                  value={promoForm.code}
                  onChange={(e) => {
                    setPromoForm((f) => ({ ...f, code: e.target.value }));
                    setPromoSuccess(null);
                  }}
                  placeholder="e.g. LAGOS10"
                  className={inputCls}
                />
                {promoErrors.code && <p className={errorCls}>{promoErrors.code}</p>}
              </div>
              <div>
                <label className={labelCls} htmlFor="promo-discount">
                  Discount %
                </label>
                <input
                  id="promo-discount"
                  type="number"
                  min={1}
                  max={90}
                  value={promoForm.discountPct}
                  onChange={(e) => {
                    setPromoForm((f) => ({ ...f, discountPct: e.target.value }));
                    setPromoSuccess(null);
                  }}
                  placeholder="e.g. 10"
                  className={inputCls}
                />
                {promoErrors.discountPct && (
                  <p className={errorCls}>{promoErrors.discountPct}</p>
                )}
              </div>
              <div>
                <label className={labelCls} htmlFor="promo-description">
                  Description
                </label>
                <input
                  id="promo-description"
                  type="text"
                  value={promoForm.description}
                  onChange={(e) =>
                    setPromoForm((f) => ({ ...f, description: e.target.value }))
                  }
                  placeholder="What the promo offers"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="promo-expiry">
                  Expiry date
                </label>
                <input
                  id="promo-expiry"
                  type="date"
                  value={promoForm.expiry}
                  onChange={(e) =>
                    setPromoForm((f) => ({ ...f, expiry: e.target.value }))
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={createPromo}
                className="rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
              >
                Create promo
              </button>
              {promoSuccess && (
                <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700">
                  {promoSuccess}
                </p>
              )}
            </div>
          </SectionCard>
          <SectionCard title="Active promos" subtitle="Demo promotion codes and how often each was used.">
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {promoList.map((p) => (
                <li
                  key={p.id}
                  className="rounded-2xl border border-mist-200 bg-mist-50 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-extrabold text-navy-900">{p.code}</p>
                      <p className="mt-0.5 text-sm font-bold text-royal-600">
                        {p.discountPct}% off
                      </p>
                    </div>
                    <Toggle
                      checked={p.active}
                      onChange={() => togglePromo(p.id)}
                      label={`${p.active ? "Deactivate" : "Activate"} promo ${p.code}`}
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {p.description || "No description."}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-slate-500">
                    Expires {p.expiry ? formatDateShort(p.expiry) : "—"} · {p.uses} uses ·{" "}
                    {p.active ? "Active" : "Inactive"}
                  </p>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      )}

      {section === "countries" && (
        <SectionCard title="Countries" subtitle="African markets RoomFinder is preparing for.">
          <p className="mb-4 rounded-xl bg-royal-50 px-4 py-2.5 text-xs font-semibold leading-relaxed text-royal-600 sm:text-sm">
            Nigeria is the only live market. Other African countries are prepared here
            for future expansion — the public site has no country selector.
          </p>
          <div className={tableWrap}>
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr className="border-b border-mist-200">
                  <th className={thCls}>Country</th>
                  <th className={thCls}>Code</th>
                  <th className={thCls}>Properties</th>
                  <th className={thCls}>Status</th>
                </tr>
              </thead>
              <tbody>
                {demoCountries.map((c) => (
                  <tr key={c.code} className="border-b border-mist-100 last:border-0">
                    <td className={tdCls}>
                      <span className="font-bold">{c.name}</span>
                    </td>
                    <td className={tdCls}>{c.code}</td>
                    <td className={tdCls}>{c.properties.toLocaleString("en-NG")}</td>
                    <td className={tdCls}>
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {section === "settings" && (
        <SectionCard title="Website settings" subtitle="Demo settings — changes stay on this page only.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="settings-site-name">
                Site name
              </label>
              <input
                id="settings-site-name"
                type="text"
                value={siteName}
                onChange={(e) => {
                  setSiteName(e.target.value);
                  setSettingsSaved(false);
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="settings-tagline">
                Tagline
              </label>
              <input
                id="settings-tagline"
                type="text"
                value={siteTagline}
                onChange={(e) => {
                  setSiteTagline(e.target.value);
                  setSettingsSaved(false);
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="settings-email">
                Support email
              </label>
              <input
                id="settings-email"
                type="email"
                value={supportEmail}
                onChange={(e) => {
                  setSupportEmail(e.target.value);
                  setSettingsSaved(false);
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="settings-phone">
                Support phone
              </label>
              <input
                id="settings-phone"
                type="tel"
                value={supportPhone}
                onChange={(e) => {
                  setSupportPhone(e.target.value);
                  setSettingsSaved(false);
                }}
                className={inputCls}
              />
            </div>
          </div>
          <div className="mt-5 flex items-start justify-between gap-4 rounded-2xl border border-mist-200 bg-mist-50 p-4">
            <div>
              <p className="text-sm font-bold text-navy-900">Demo mode</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">
                When demo mode is on, the site shows demonstration data and never takes
                real payments.
              </p>
            </div>
            <Toggle
              checked={demoMode}
              onChange={(v) => {
                setDemoMode(v);
                setSettingsSaved(false);
              }}
              label="Demo mode"
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={saveSettings}
              className="rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
            >
              Save settings
            </button>
            {settingsSaved && (
              <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700">
                Settings saved — demo
              </p>
            )}
          </div>
        </SectionCard>
      )}

      {/* ---------- Hotel edit modal ---------- */}
      <Modal
        open={editingHotel !== null}
        onClose={() => setEditingHotel(null)}
        title={editingHotel ? `Edit ${editingHotel.name}` : "Edit hotel"}
      >
        <div className="space-y-4">
          <div>
            <label className={labelCls} htmlFor="hotel-name">
              Hotel name
            </label>
            <input
              id="hotel-name"
              type="text"
              value={hotelForm.name}
              onChange={(e) => setHotelForm((f) => ({ ...f, name: e.target.value }))}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="hotel-city">
              City
            </label>
            <input
              id="hotel-city"
              type="text"
              value={hotelForm.city}
              onChange={(e) => setHotelForm((f) => ({ ...f, city: e.target.value }))}
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls} htmlFor="hotel-stars">
                Stars (1–5)
              </label>
              <input
                id="hotel-stars"
                type="number"
                min={1}
                max={5}
                value={hotelForm.stars}
                onChange={(e) => setHotelForm((f) => ({ ...f, stars: e.target.value }))}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="hotel-price">
                Price per night (₦)
              </label>
              <input
                id="hotel-price"
                type="number"
                min={0}
                value={hotelForm.pricePerNight}
                onChange={(e) =>
                  setHotelForm((f) => ({ ...f, pricePerNight: e.target.value }))
                }
                className={inputCls}
              />
            </div>
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            Demo only — changes update this page and are not saved anywhere.
          </p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditingHotel(null)}
              className="rounded-xl bg-mist-100 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-mist-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveHotelEdit}
              className="rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
            >
              Save changes
            </button>
          </div>
        </div>
      </Modal>

      {/* ---------- Destination add/edit modal ---------- */}
      <Modal
        open={destModalOpen}
        onClose={() => setDestModalOpen(false)}
        title={editingDest ? `Edit ${editingDest.name}` : "Add destination"}
      >
        <div className="space-y-4">
          <div>
            <label className={labelCls} htmlFor="dest-name">
              Destination name
            </label>
            <input
              id="dest-name"
              type="text"
              value={destForm.name}
              onChange={(e) => setDestForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g. Jos"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="dest-tagline">
              Tagline
            </label>
            <input
              id="dest-tagline"
              type="text"
              value={destForm.tagline}
              onChange={(e) => setDestForm((f) => ({ ...f, tagline: e.target.value }))}
              placeholder="e.g. Cool air and calm hills"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="dest-intro">
              Introduction
            </label>
            <textarea
              id="dest-intro"
              rows={3}
              value={destForm.intro}
              onChange={(e) => setDestForm((f) => ({ ...f, intro: e.target.value }))}
              placeholder="A short paragraph introducing the destination for its landing page."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="dest-count">
              Property count
            </label>
            <input
              id="dest-count"
              type="number"
              min={0}
              value={destForm.propertiesCount}
              onChange={(e) =>
                setDestForm((f) => ({ ...f, propertiesCount: e.target.value }))
              }
              placeholder="e.g. 120"
              className={inputCls}
            />
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            New destinations use the first destination&apos;s image as a placeholder
            photo until a real photo is added.
          </p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDestModalOpen(false)}
              className="rounded-xl bg-mist-100 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-mist-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveDestination}
              className="rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
            >
              {editingDest ? "Save changes" : "Add destination"}
            </button>
          </div>
        </div>
      </Modal>

      {/* ---------- Article edit modal ---------- */}
      <Modal
        open={editingArticle !== null}
        onClose={() => setEditingArticle(null)}
        title={editingArticle ? "Edit article" : "Edit article"}
      >
        <div className="space-y-4">
          <div>
            <label className={labelCls} htmlFor="article-title">
              Title
            </label>
            <input
              id="article-title"
              type="text"
              value={articleForm.title}
              onChange={(e) => setArticleForm((f) => ({ ...f, title: e.target.value }))}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="article-category">
              Category
            </label>
            <select
              id="article-category"
              value={articleForm.category}
              onChange={(e) => setArticleForm((f) => ({ ...f, category: e.target.value }))}
              className={inputCls}
            >
              {articleCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="article-excerpt">
              Excerpt
            </label>
            <textarea
              id="article-excerpt"
              rows={4}
              value={articleForm.excerpt}
              onChange={(e) => setArticleForm((f) => ({ ...f, excerpt: e.target.value }))}
              className={inputCls}
            />
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            Full article editing with body content arrives in Phase 5.
          </p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditingArticle(null)}
              className="rounded-xl bg-mist-100 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-mist-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveArticleEdit}
              className="rounded-xl bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-900"
            >
              Save changes
            </button>
          </div>
        </div>
      </Modal>
    </DashboardShell>
  );
}
