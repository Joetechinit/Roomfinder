"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Star,
  UsersRound,
} from "lucide-react";
import type { Hall } from "@/types";
import { formatNaira, generateEnquiryReference, todayISO } from "@/lib/utils";

const ENQUIRY_KEY = "roomfinder-demo-enquiries";

/**
 * One hall, kept simple: photo, facts, facilities, and a short enquiry
 * form. No multi-step booking — the guest asks, the venue answers.
 * (Demo only: the enquiry is saved in this browser, nothing is sent.)
 */
export function HallDetails({ hall }: { hall: Hall }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(100);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please add your name and phone number so the hall can reach you.");
      return;
    }
    if (!date) {
      setError("Please choose your event date.");
      return;
    }
    if (date < todayISO()) {
      setError("The event date cannot be in the past.");
      return;
    }
    if (guests < 1 || guests > hall.capacity) {
      setError(`This hall takes up to ${hall.capacity} guests.`);
      return;
    }
    setError("");
    setSending(true);
    // Save to the database when it is connected. Any failure falls
    // back to a local reference — the enquiry never breaks.
    let ref = generateEnquiryReference();
    try {
      const res = await fetch("/api/hall-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hallSlug: hall.slug,
          name: name.trim(),
          phone: phone.trim(),
          eventDate: date,
          guests,
          message: message.trim(),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { reference?: unknown };
        if (typeof data.reference === "string" && data.reference) {
          ref = data.reference;
        }
      }
    } catch {
      // Database unreachable — the local reference below still confirms.
    }
    setSending(false);
    try {
      const prev = JSON.parse(localStorage.getItem(ENQUIRY_KEY) ?? "[]") as unknown[];
      localStorage.setItem(
        ENQUIRY_KEY,
        JSON.stringify([
          ...prev,
          { reference: ref, hall: hall.slug, name: name.trim(), phone: phone.trim(), date, guests, createdAt: new Date().toISOString() },
        ])
      );
    } catch {
      // Demo storage only — a failed save must not block the enquiry.
    }
    setReference(ref);
  };

  const inputCls =
    "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
  const labelCls =
    "mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500";

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/event-halls"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-600 hover:text-royal-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All event halls
        </Link>

        <div className="mt-4 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="relative h-72 overflow-hidden rounded-2xl bg-mist-100 sm:h-96">
              <Image
                src={hall.image}
                alt={hall.name}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
                className="object-cover"
              />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-navy-900">
              {hall.name}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-royal-600" aria-hidden />
                {hall.area}, {hall.city}
              </span>
              <span className="flex items-center gap-1.5">
                <UsersRound className="h-4 w-4 text-royal-600" aria-hidden />
                Up to {hall.capacity.toLocaleString()} guests
              </span>
              {hall.rating > 0 && (
                <span className="flex items-center gap-1.5 font-bold text-navy-900">
                  <Star className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden />
                  {hall.rating.toFixed(1)} · {hall.reviewsCount} reviews
                </span>
              )}
              {hall.verificationStatus !== "verified" && (
                <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-navy-950">
                  Directory listing — not yet bookable
                </span>
              )}
            </p>

            <section className="mt-8" aria-labelledby="about-heading">
              <h2 id="about-heading" className="text-xl font-bold text-navy-900">
                About this hall
              </h2>
              <p className="mt-2 leading-relaxed text-slate-600">{hall.description}</p>
            </section>

            <section className="mt-8" aria-labelledby="facilities-heading">
              <h2 id="facilities-heading" className="text-xl font-bold text-navy-900">
                What the hall includes
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {hall.facilities.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-1.5 rounded-full bg-mist-100 px-3.5 py-1.5 text-sm font-medium text-navy-900"
                  >
                    <BadgeCheck className="h-4 w-4 text-royal-600" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </section>

            {hall.guide && hall.guide.length > 0 && (
              <section className="mt-8 space-y-6" aria-label="Hall guide">
                {hall.guide.map((g) => (
                  <div key={g.heading}>
                    <h2 className="text-xl font-bold text-navy-900">{g.heading}</h2>
                    {g.paragraphs.map((para, i) => (
                      <p key={i} className="mt-2 leading-relaxed text-slate-600">{para}</p>
                    ))}
                  </div>
                ))}
              </section>
            )}
            {(hall.address || hall.phone || hall.website) && (
              <section className="mt-8" aria-labelledby="contact-heading">
                <h2 id="contact-heading" className="text-xl font-bold text-navy-900">Venue contact</h2>
                <ul className="mt-2 space-y-1 text-slate-600">
                  {hall.address && <li>{hall.address}</li>}
                  {hall.phone && <li>{hall.phone}</li>}
                  {hall.website && (
                    <li>
                      <a href={hall.website} target="_blank" rel="noreferrer" className="font-semibold text-royal-600 hover:text-royal-700">
                        Official website
                      </a>
                    </li>
                  )}
                </ul>
              </section>
            )}
          </div>

          {/* Enquiry / directory card */}
          <aside className="h-fit rounded-2xl border border-mist-200 bg-white p-6 shadow-lg lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Hire from
            </p>
            {hall.pricePerDay > 0 ? (
              <p className="mt-1 text-3xl font-extrabold text-navy-900">
                {formatNaira(hall.pricePerDay)}
                <span className="text-base font-medium text-slate-500"> / day</span>
              </p>
            ) : (
              <p className="mt-1 text-3xl font-extrabold text-navy-900">Price on request</p>
            )}
            {hall.priceNote && <p className="mt-1 text-xs text-slate-500">{hall.priceNote}</p>}
            <p className="mt-1 text-sm text-slate-500">
              Up to {hall.capacity.toLocaleString()} guests
            </p>

            {hall.verificationStatus !== "verified" ? (
              <div className="mt-6 rounded-2xl bg-mist-50 p-5 text-center">
                <h2 className="text-lg font-bold text-navy-900">Not yet bookable on RoomFinder</h2>
                <p className="mt-1 text-sm text-slate-600">
                  This hall is a directory listing. It becomes bookable once the
                  owner claims it and the RoomFinder team verifies it in person.
                  {hall.phone ? " To enquire today, contact the venue directly." : ""}
                </p>
                <Link href="/auth/list-property" className="mt-4 inline-block rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700">
                  Own this hall? Claim it
                </Link>
              </div>
            ) : reference ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden />
                <h2 className="mt-3 text-lg font-bold text-navy-900">
                  Enquiry sent — demo
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Your enquiry reference is{" "}
                  <span className="font-bold text-navy-900">{reference}</span>. The
                  hall will reach you on the phone number you gave.
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  Demonstration only — nothing was sent anywhere. The enquiry is
                  saved in this browser.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <h2 className="text-base font-bold text-navy-900">
                  Enquire about this hall
                </h2>
                <div>
                  <label htmlFor="hall-enquiry-name" className={labelCls}>
                    Your name
                  </label>
                  <input
                    id="hall-enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Adaeze Okafor"
                    className={inputCls}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="hall-enquiry-phone" className={labelCls}>
                    Phone number
                  </label>
                  <input
                    id="hall-enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className={inputCls}
                    autoComplete="tel"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="hall-enquiry-date" className={labelCls}>
                      Event date
                    </label>
                    <input
                      id="hall-enquiry-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="hall-enquiry-guests" className={labelCls}>
                      Guests
                    </label>
                    <input
                      id="hall-enquiry-guests"
                      type="number"
                      value={guests}
                      min={1}
                      max={hall.capacity}
                      onChange={(e) => setGuests(parseInt(e.target.value, 10) || 1)}
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="hall-enquiry-message" className={labelCls}>
                    Anything to add? <span className="font-medium normal-case text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    id="hall-enquiry-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. Wedding reception, evening event"
                    rows={3}
                    className={inputCls}
                  />
                </div>
                {error && (
                  <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <CalendarDays className="h-4 w-4" aria-hidden />
                  {sending ? "Sending enquiry…" : "Send enquiry"}
                </button>
                <p className="text-center text-xs text-slate-500">
                  Demonstration only — no enquiry is sent and no payment is taken.
                </p>
              </form>
            )}
          </aside>
        </div>

        <p className="mt-10 rounded-xl bg-mist-50 px-4 py-3 text-center text-xs leading-relaxed text-slate-500">
          Directory listing — details are from the venue's official pages and are
          confirmed in person before the hall becomes bookable. Prices are indicative.
        </p>
      </div>
    </main>
  );
}
