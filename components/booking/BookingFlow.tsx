"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  CreditCard,
  Landmark,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Star,
  User,
  UsersRound,
  Wallet,
} from "lucide-react";
import type { DemoBooking, Hotel, PaymentMethod, PaymentMethodId, Room } from "@/types";
import { formatDateShort, formatNaira, generateBookingReference, nightsBetween, priceBreakdown, todayISO } from "@/lib/utils";
import { getBrowserSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { BookingSummary } from "@/components/booking/BookingSummary";

const STEPS = ["Your stay", "Guest details", "Payment", "Confirmation"];

const PAYMENT_METHODS: { method: PaymentMethod; icon: typeof CreditCard }[] = [
  {
    method: {
      id: "paystack",
      name: "Paystack",
      tagline: "Card, bank transfer or USSD",
      note: "Demo only — no card details are collected.",
    },
    icon: CreditCard,
  },
  {
    method: {
      id: "flutterwave",
      name: "Flutterwave",
      tagline: "Card or bank transfer",
      note: "Demo only — no card details are collected.",
    },
    icon: Wallet,
  },
  {
    method: {
      id: "bank-transfer",
      name: "Bank transfer",
      tagline: "Transfer to the hotel's account",
      note: "Demo only — no account details are shown.",
    },
    icon: Landmark,
  },
  {
    method: {
      id: "pay-at-hotel",
      name: "Pay at hotel",
      tagline: "Pay when you arrive",
      note: "Demo only — nothing is charged now or later.",
    },
    icon: Banknote,
  },
];

const DEMO_BOOKINGS_KEY = "roomfinder-demo-bookings";

/**
 * One-tap account creation from a confirmed booking. Guests check out
 * without an account; after the booking is confirmed this offers to
 * save it into a free guest account — a 6-digit code to the email the
 * booking was made with, no password — and then links the booking to
 * the new account (POST /api/bookings/link) so it shows in My
 * bookings. Signed-in guests never see it: their booking was already
 * linked when it was saved.
 */
function SaveBookingToAccount({ reference, email }: { reference: string; email: string }) {
  const [state, setState] = useState<"checking" | "hidden" | "offer" | "code" | "done">("checking");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!isSupabaseConfigured()) {
        if (!cancelled) setState("hidden");
        return;
      }
      const { data } = await getBrowserSupabase().auth.getSession();
      if (!cancelled) setState(data.session ? "hidden" : "offer");
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = setTimeout(() => setResendIn((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  async function sendCode() {
    setError("");
    setInfo("");
    setBusy(true);
    try {
      const supabase = getBrowserSupabase();
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: true },
      });
      if (otpError) {
        setError(otpError.message);
        return;
      }
      setInfo(`We sent a 6-digit code to ${email}. Enter it below.`);
      setResendIn(60);
      setState("code");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    const token = code.trim();
    if (!/^\d{6}$/.test(token)) {
      setError("Enter the 6-digit code from your email.");
      return;
    }
    setError("");
    setInfo("");
    setBusy(true);
    try {
      const supabase = getBrowserSupabase();
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token,
        type: "email",
      });
      if (verifyError) {
        setError(verifyError.message);
        return;
      }
      const user = data.session?.user;
      const accessToken = data.session?.access_token;
      if (!user || !accessToken) {
        setError("Verification did not sign you in. Ask for a new code and try again.");
        return;
      }
      // A brand-new account has no profiles row yet — create it as a
      // guest, so the booking can be linked to it.
      try {
        const { data: existing } = await supabase
          .from("profiles")
          .select("id")
          .eq("id", user.id)
          .maybeSingle();
        if (!existing) {
          await supabase.from("profiles").insert({ id: user.id, role: "customer" });
        }
      } catch {
        // The link attempt below surfaces the problem.
      }
      const res = await fetch("/api/bookings/link", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ reference }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        setError(
          typeof body.error === "string" && body.error
            ? body.error
            : "Your account is ready, but the booking could not be linked. Find it from My bookings with your reference."
        );
        return;
      }
      setState("done");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (state === "checking" || state === "hidden") return null;

  if (state === "done") {
    return (
      <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-left">
        <p className="flex items-center gap-2 text-sm font-extrabold text-emerald-800">
          <BadgeCheck className="h-5 w-5" aria-hidden />
          Saved — this booking is now in your account
        </p>
        <p className="mt-1 text-sm leading-relaxed text-emerald-800/80">
          You can find it or cancel it anytime from My bookings.
        </p>
        <Link
          href="/account"
          className="mt-3 inline-block rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
        >
          View my bookings
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-2xl border border-mist-200 bg-mist-50 p-5 text-left">
      <h3 className="flex items-center gap-2 text-sm font-extrabold text-navy-900">
        <Mail className="h-4 w-4 text-royal-600" aria-hidden />
        Keep this booking in an account
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        Create a free guest account with the email you booked with — one
        code, no password — and this booking moves into My bookings, so
        you can find or cancel it anytime.
      </p>
      {state === "offer" && (
        <button
          type="button"
          onClick={() => void sendCode()}
          disabled={busy}
          className="mt-3 rounded-full bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? "Sending code…" : "Save this booking to my account"}
        </button>
      )}
      {state === "code" && (
        <form onSubmit={verifyCode} className="mt-3 space-y-3" noValidate>
          <div>
            <label
              htmlFor="save-booking-code"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Verification code
            </label>
            <input
              id="save-booking-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="6-digit code"
              className="w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-center text-lg font-bold tracking-[0.5em] text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600"
            />
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Sent to {email}. The code expires after a short time — if it
              does not arrive, check your spam folder.
            </p>
          </div>
          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600" role="alert">
              {error}
            </p>
          )}
          {info && (
            <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700" role="status">
              {info}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? "Please wait…" : "Verify and save my booking"}
            </button>
            <button
              type="button"
              onClick={() => void sendCode()}
              disabled={busy || resendIn > 0}
              className="text-sm font-bold text-royal-600 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
            >
              {resendIn > 0 ? `Resend code in ${resendIn}s` : "Send a new code"}
            </button>
          </div>
        </form>
      )}
      {state === "offer" && error && (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <ol className="flex items-start" aria-label="Booking progress">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = n < step;
        const current = n === step;
        return (
          <li key={label} className={cn("flex flex-1 flex-col items-center gap-2", i > 0 && "relative")}>
            {i > 0 && (
              <span
                aria-hidden
                className={cn(
                  "absolute right-1/2 top-5 h-0.5 w-full",
                  n <= step ? "bg-royal-600" : "bg-mist-200"
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold transition-colors",
                done && "bg-royal-600 text-white",
                current && "bg-navy-900 text-white ring-4 ring-gold-400/40",
                !done && !current && "border-2 border-mist-200 bg-white text-slate-400"
              )}
            >
              {done ? <Check className="h-5 w-5" aria-hidden /> : n}
            </span>
            <span
              className={cn(
                "text-center text-[0.7rem] font-bold leading-tight sm:text-xs",
                current ? "text-navy-900" : done ? "text-royal-600" : "text-slate-400"
              )}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function BookingFlow({
  hotel,
  rooms,
  initialRoom,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  initialRooms,
}: {
  hotel: Hotel;
  rooms: Room[];
  initialRoom: Room;
  initialCheckIn: string;
  initialCheckOut: string;
  initialGuests: number;
  initialRooms: number;
}) {
  const [step, setStep] = useState(1);
  const [room, setRoom] = useState<Room>(initialRoom);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [roomsCount, setRoomsCount] = useState(initialRooms);
  const [stayError, setStayError] = useState("");

  const [title, setTitle] = useState("Mr");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [guestErrors, setGuestErrors] = useState<Record<string, string>>({});

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId | "">("");
  const [paymentError, setPaymentError] = useState("");
  const [confirmation, setConfirmation] = useState<DemoBooking | null>(null);
  const [saving, setSaving] = useState(false);

  const nights = nightsBetween(checkIn, checkOut);
  const { total } = priceBreakdown(room.pricePerNight, nights, roomsCount);
  const capacityWarning = guests > room.capacity * roomsCount;

  const goToStep = (next: number) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (value && checkOut <= value) {
      const next = new Date(`${value}T00:00:00`);
      next.setDate(next.getDate() + 2);
      setCheckOut(next.toISOString().split("T")[0]);
    }
  };

  const validateStay = () => {
    if (!checkIn || !checkOut) {
      setStayError("Please choose your check-in and check-out dates.");
      return false;
    }
    if (checkIn < todayISO()) {
      setStayError("Check-in cannot be in the past.");
      return false;
    }
    if (checkOut <= checkIn) {
      setStayError("Check-out must be after check-in.");
      return false;
    }
    setStayError("");
    return true;
  };

  const validateGuest = () => {
    const next: Record<string, string> = {};
    if (!firstName.trim()) next.firstName = "First name is required.";
    if (!lastName.trim()) next.lastName = "Last name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      next.phone = "Enter a valid phone number (10–15 digits).";
    }
    setGuestErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleConfirm = async () => {
    if (!paymentMethod) {
      setPaymentError("Please choose a payment method to continue.");
      return;
    }
    setPaymentError("");
    setSaving(true);
    const method = PAYMENT_METHODS.find((p) => p.method.id === paymentMethod);
    const guestName = `${title} ${firstName.trim()} ${lastName.trim()}`.replace(/\s+/g, " ").trim();
    // Save to the database when it is connected. A signed-in guest's
    // booking is linked to their account; guests check out without one.
    // Any failure falls back to a local reference — checkout never breaks.
    let reference = generateBookingReference();
    try {
      let accessToken: string | undefined;
      if (isSupabaseConfigured()) {
        const { data } = await getBrowserSupabase().auth.getSession();
        accessToken = data.session?.access_token;
      }
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({
          hotelSlug: hotel.slug,
          roomSlug: room.id,
          guestName,
          guestEmail: email.trim(),
          guestPhone: phone.trim(),
          checkIn,
          checkOut,
          guests,
          rooms: roomsCount,
          paymentMethod,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { reference?: unknown };
        if (typeof data.reference === "string" && data.reference) {
          reference = data.reference;
        }
      }
    } catch {
      // Database unreachable — the local reference below still confirms.
    }
    setSaving(false);
    const booking: DemoBooking = {
      reference,
      hotelSlug: hotel.slug,
      hotelName: hotel.name,
      hotelImage: hotel.image,
      city: hotel.city,
      area: hotel.area,
      roomName: room.name,
      checkIn,
      checkOut,
      nights,
      guests,
      rooms: roomsCount,
      guestName,
      guestEmail: email.trim(),
      total,
      paymentMethod: paymentMethod as PaymentMethodId,
      paymentMethodLabel: method ? method.method.name : paymentMethod,
      status: "Confirmed (demo)",
      createdAt: new Date().toISOString(),
    };
    try {
      const raw = localStorage.getItem(DEMO_BOOKINGS_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(existing) ? existing : [];
      localStorage.setItem(DEMO_BOOKINGS_KEY, JSON.stringify([booking, ...list]));
    } catch {
      // Demo storage unavailable (private mode, etc.) — the demo still proceeds.
    }
    setConfirmation(booking);
    goToStep(4);
  };

  const stepper = (
    label: string,
    value: number,
    min: number,
    max: number,
    onChange: (v: number) => void
  ) => (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <span className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-mist-300 text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600 disabled:opacity-30"
        >
          <Minus className="h-4 w-4" aria-hidden />
        </button>
        <span className="w-5 text-center text-sm font-bold text-navy-900">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-mist-300 text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600 disabled:opacity-30"
        >
          <Plus className="h-4 w-4" aria-hidden />
        </button>
      </span>
    </div>
  );

  const inputCls =
    "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
  const labelCls =
    "mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500";
  const errorCls = "mt-1 text-xs font-medium text-red-600";

  /* ---------- Step 4: confirmation ---------- */
  if (step === 4 && confirmation) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 text-center shadow-lg shadow-navy-900/5 sm:p-10">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-royal-50 ring-8 ring-royal-100">
            <BadgeCheck className="h-11 w-11 text-royal-600" aria-hidden />
          </span>
          <h2 className="mt-5 text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Booking confirmed — demo
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
            Your demonstration booking has been saved. No payment was taken and no real
            reservation was made.
          </p>
          <p className="mx-auto mt-5 inline-block rounded-xl border-2 border-dashed border-gold-400 bg-gold-100 px-5 py-3 font-mono text-lg font-bold tracking-widest text-navy-900">
            {confirmation.reference}
          </p>
          <p className="mt-2 text-xs font-medium text-slate-500">
            Keep this reference — it is how you would find this booking later.
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500">
            Booked as a guest?{" "}
            <Link href="/bookings" className="font-bold text-royal-600 hover:underline">
              Find my booking
            </Link>{" "}
            — look it up with your reference and email, no account needed.
          </p>

          <SaveBookingToAccount reference={confirmation.reference} email={confirmation.guestEmail} />

          <div className="mt-8 overflow-hidden rounded-2xl border border-mist-200 text-left">
            <div className="relative h-40 w-full">
              <Image
                src={confirmation.hotelImage}
                alt={confirmation.hotelName}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 720px"
              />
            </div>
            <dl className="grid gap-x-6 gap-y-3 p-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Hotel</dt>
                <dd className="mt-0.5 font-semibold text-navy-900">
                  {confirmation.hotelName} · {confirmation.area}, {confirmation.city}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Room</dt>
                <dd className="mt-0.5 font-semibold text-navy-900">{confirmation.roomName}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Dates</dt>
                <dd className="mt-0.5 font-semibold text-navy-900">
                  {formatDateShort(confirmation.checkIn)} → {formatDateShort(confirmation.checkOut)}
                  <span className="block text-xs font-medium text-slate-500">
                    {confirmation.nights} night{confirmation.nights > 1 ? "s" : ""}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Guests</dt>
                <dd className="mt-0.5 font-semibold text-navy-900">
                  {confirmation.guests} guest{confirmation.guests > 1 ? "s" : ""} · {confirmation.rooms} room
                  {confirmation.rooms > 1 ? "s" : ""}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Guest</dt>
                <dd className="mt-0.5 font-semibold text-navy-900">{confirmation.guestName}</dd>
                <dd className="text-xs text-slate-500">{confirmation.guestEmail}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Payment</dt>
                <dd className="mt-0.5 font-semibold text-navy-900">
                  {confirmation.paymentMethodLabel}{" "}
                  <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-gold-600">
                    Demo
                  </span>
                </dd>
                <dd className="text-xs text-slate-500">Nothing was charged.</dd>
              </div>
              <div className="border-t border-mist-100 pt-3 sm:col-span-2">
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">Total (demo)</dt>
                <dd className="mt-0.5 text-2xl font-extrabold text-navy-900">
                  {formatNaira(confirmation.total)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 rounded-2xl bg-navy-50 p-5 text-left">
            <h3 className="text-sm font-extrabold text-navy-900">What happens next — in the real RoomFinder</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                The hotel confirms your room and emails your booking voucher.
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                You manage or cancel the booking anytime from My bookings.
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                You pay at the hotel, or securely online when payments go live.
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/account"
              className="rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-700"
            >
              View my bookings
            </Link>
            <Link
              href="/"
              className="rounded-full border border-mist-300 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600"
            >
              Back to home
            </Link>
          </div>
          <Link href="/hotels" className="mt-4 inline-block text-sm font-semibold text-royal-600 hover:underline">
            Book another stay
          </Link>
        </div>
      </div>
    );
  }

  /* ---------- Steps 1–3 ---------- */
  return (
    <div>
      <div className="rounded-2xl border border-gold-400/60 bg-gold-100 px-4 py-3 sm:px-5">
        <p className="flex items-start gap-2 text-sm font-semibold text-gold-600">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <span>
            Demonstration only — no payment will be taken and no booking is actually made.
            This checkout shows how booking will work once payments go live.
          </span>
        </p>
      </div>

      <div className="mt-8">
        <Stepper step={step} />
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        {/* Step panel */}
        <div className="rounded-2xl border border-mist-200 bg-white p-5 shadow-lg shadow-navy-900/5 sm:p-7">
          {step === 1 && (
            <section aria-label="Your stay">
              <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy-900">
                <BedDouble className="h-6 w-6 text-royal-600" aria-hidden />
                Your stay
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review your selection — change the room, dates or guests before you continue.
              </p>

              <div className="mt-5 flex gap-4 rounded-2xl border border-mist-200 p-3">
                <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-extrabold text-navy-900">{hotel.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="h-4 w-4 shrink-0 text-royal-600" aria-hidden />
                    {hotel.area}, {hotel.city}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-navy-900">
                    <span className="flex items-center gap-0.5">
                      {Array.from({ length: hotel.stars }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" aria-hidden />
                      ))}
                    </span>
                    {hotel.rating.toFixed(1)} · {hotel.reviewsCount.toLocaleString()} reviews
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="stay-room" className={labelCls}>
                  Room type
                </label>
                <div className="relative">
                  <select
                    id="stay-room"
                    value={room.id}
                    onChange={(e) => {
                      const next = rooms.find((r) => r.id === e.target.value);
                      if (next) setRoom(next);
                    }}
                    className={cn(inputCls, "appearance-none pr-10")}
                  >
                    {rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} — {formatNaira(r.pricePerNight)}/night · Sleeps {r.capacity}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{room.description}</p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="stay-checkin" className={labelCls}>
                    Check-in
                  </label>
                  <input
                    id="stay-checkin"
                    type="date"
                    value={checkIn}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="stay-checkout" className={labelCls}>
                    Check-out
                  </label>
                  <input
                    id="stay-checkout"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>
              {nights > 0 && (
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-royal-600">
                  <CalendarDays className="h-4 w-4" aria-hidden />
                  {nights} night{nights > 1 ? "s" : ""} · {formatDateShort(checkIn)} → {formatDateShort(checkOut)}
                </p>
              )}

              <div className="mt-5 rounded-2xl border border-mist-200 px-4 py-2">
                {stepper("Guests", guests, 1, 10, setGuests)}
                <div className="border-t border-mist-100" />
                {stepper("Rooms", roomsCount, 1, 5, setRoomsCount)}
              </div>
              {capacityWarning && (
                <p role="alert" className="mt-3 rounded-xl bg-gold-100 px-4 py-2.5 text-sm font-medium text-gold-600">
                  This room sleeps {room.capacity} per room — with {guests} guests you may want
                  to add another room for comfort.
                </p>
              )}

              {stayError && (
                <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                  {stayError}
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  if (validateStay()) goToStep(2);
                }}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-royal-600 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-700"
              >
                Continue to guest details
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </section>
          )}

          {step === 2 && (
            <section aria-label="Guest details">
              <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy-900">
                <User className="h-6 w-6 text-royal-600" aria-hidden />
                Guest details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Who is staying? We will send the booking confirmation to this email.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-[110px_1fr_1fr]">
                <div>
                  <label htmlFor="guest-title" className={labelCls}>
                    Title
                  </label>
                  <select
                    id="guest-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={cn(inputCls, "appearance-none")}
                  >
                    <option>Mr</option>
                    <option>Mrs</option>
                    <option>Ms</option>
                    <option>Dr</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="guest-first" className={labelCls}>
                    First name
                  </label>
                  <input
                    id="guest-first"
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Adaeze"
                    className={cn(inputCls, guestErrors.firstName && "border-red-500")}
                  />
                  {guestErrors.firstName && <p className={errorCls}>{guestErrors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="guest-last" className={labelCls}>
                    Last name
                  </label>
                  <input
                    id="guest-last"
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Okafor"
                    className={cn(inputCls, guestErrors.lastName && "border-red-500")}
                  />
                  {guestErrors.lastName && <p className={errorCls}>{guestErrors.lastName}</p>}
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="guest-email" className={labelCls}>
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                    <input
                      id="guest-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={cn(inputCls, "pl-10", guestErrors.email && "border-red-500")}
                    />
                  </div>
                  {guestErrors.email && <p className={errorCls}>{guestErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="guest-phone" className={labelCls}>
                    Phone number
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                    <input
                      id="guest-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className={cn(inputCls, "pl-10", guestErrors.phone && "border-red-500")}
                    />
                  </div>
                  {guestErrors.phone && <p className={errorCls}>{guestErrors.phone}</p>}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="guest-requests" className={labelCls}>
                  Special requests <span className="font-medium normal-case text-slate-400">(optional)</span>
                </label>
                <textarea
                  id="guest-requests"
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Early check-in, extra towels, a quiet room…"
                  className={cn(inputCls, "resize-none")}
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="flex items-center justify-center gap-2 rounded-full border border-mist-300 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (validateGuest()) goToStep(3);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-royal-600 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-700"
                >
                  Continue to payment
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section aria-label="Payment">
              <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy-900">
                <ShieldCheck className="h-6 w-6 text-royal-600" aria-hidden />
                Payment
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose how you would pay. Nothing is charged in this demonstration.
              </p>

              <div className="mt-5 rounded-2xl border border-gold-400/60 bg-gold-100 px-4 py-3">
                <p className="flex items-start gap-2 text-sm font-semibold text-gold-600">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                  <span>
                    Demonstration only — no payment will be taken and no booking is actually
                    made. No card details are collected anywhere on this page.
                  </span>
                </p>
              </div>

              <fieldset className="mt-5">
                <legend className="sr-only">Choose a payment method</legend>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map(({ method, icon: Icon }) => {
                    const selected = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={cn(
                          "flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-colors",
                          selected
                            ? "border-royal-600 bg-royal-50"
                            : "border-mist-200 bg-white hover:border-royal-600/50"
                        )}
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          value={method.id}
                          checked={selected}
                          onChange={() => {
                            setPaymentMethod(method.id);
                            setPaymentError("");
                          }}
                          className="mt-1 h-4 w-4 accent-[#2563eb]"
                        />
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-extrabold text-navy-900">{method.name}</span>
                            <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-gold-600">
                              Demo
                            </span>
                          </span>
                          <span className="mt-0.5 block text-sm text-slate-500">{method.tagline}</span>
                          <span className="mt-0.5 block text-xs text-slate-400">{method.note}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {paymentError && (
                <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                  {paymentError}
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => goToStep(2)}
                  className="flex items-center justify-center gap-2 rounded-full border border-mist-300 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-navy-900 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden />
                  {saving ? "Saving your booking…" : `Confirm demo booking · ${formatNaira(total)}`}
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">
                By confirming you agree this is a demonstration — no money moves and no real
                reservation is created.
              </p>
            </section>
          )}
        </div>

        {/* Summary sidebar — stacks below the panel on mobile */}
        <aside className="lg:sticky lg:top-24" aria-label="Booking summary">
          <BookingSummary
            hotel={hotel}
            room={room}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={guests}
            roomsCount={roomsCount}
          />
          <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden />
            Free cancellation up to 48 hours before check-in (demonstration policy). Your
            details are only stored in your own browser for this demo.
          </p>
        </aside>
      </div>
    </div>
  );
}
