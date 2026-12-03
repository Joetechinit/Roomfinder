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
    subtitle: "The latest bookings and hall enquiries.",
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
};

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

  /* ---------- Nav ---------- */
  const navItems: DashboardNavItem[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "hotels", label: "Hotels", icon: HotelIcon },
    { id: "rooms", label: "Rooms", icon: BedDouble },
    { id: "bookings", label: "Bookings", icon: CalendarDays },
    { id: "enquiries", label: "Enquiries", icon: FileText, badge: realEnquiries?.length },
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
                ? "Live data — the bookings and hall enquiries below come from the RoomFinder database."
                : "Demonstration admin console — the hotels, rooms and bookings here are invented example data. Nothing is a real business record."
            }
          />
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

    </DashboardShell>
  );
}
