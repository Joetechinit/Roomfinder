export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Today as YYYY-MM-DD for <input type="date"> min attributes. */
export function todayISO(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Hydration-safe "today" for useSyncExternalStore: the server snapshot
 * is empty (no Date during prerender), the client snapshot is the real
 * date. The value never changes during a session, so the subscription
 * is a no-op. Use as:
 *   useSyncExternalStore(() => () => {}, getTodaySnapshot, getTodayServerSnapshot)
 */
export function getTodaySnapshot(): string {
  return todayISO();
}

export function getTodayServerSnapshot(): string {
  return "";
}

export function formatDateShort(iso: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Whole nights between two YYYY-MM-DD dates. Pure and deterministic
 * (parses fixed strings only) so it is safe to call during render.
 */
export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const parse = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  const nights = Math.round((parse(checkOut) - parse(checkIn)) / 86400000);
  return nights > 0 ? nights : 0;
}

/** 7.5% VAT, shown as a demo line item on every price summary. */
export const VAT_RATE = 0.075;

/** Flat demo service fee per booking (charged only when nights > 0). */
export const SERVICE_FEE = 2500;

export interface PriceBreakdown {
  subtotal: number;
  taxes: number;
  serviceFee: number;
  total: number;
}

/**
 * The single source of truth for booking maths, shared by the hotel
 * page BookingCard and the checkout flow so totals always agree.
 */
export function priceBreakdown(
  pricePerNight: number,
  nights: number,
  roomsCount: number
): PriceBreakdown {
  const subtotal = pricePerNight * nights * roomsCount;
  const taxes = Math.round(subtotal * VAT_RATE);
  const serviceFee = nights > 0 ? SERVICE_FEE : 0;
  return { subtotal, taxes, serviceFee, total: subtotal + taxes + serviceFee };
}

/** Demo booking reference, e.g. RF-K7Q2XA. Called in event handlers only. */
export function generateBookingReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "";
  for (let i = 0; i < 6; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return `RF-${ref}`;
}

/** Demo hall-enquiry reference, e.g. EH-K7Q2XA. Called in event handlers only. */
export function generateEnquiryReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "";
  for (let i = 0; i < 6; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return `EH-${ref}`;
}

/**
 * URL slug from a name, e.g. "De Phantom Continental" →
 * "de-phantom-continental". Pure and deterministic.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
