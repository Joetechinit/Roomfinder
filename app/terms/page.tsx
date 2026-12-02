import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/info/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service — RoomFinder",
  description:
    "The terms that govern using RoomFinder to discover and book places to stay across Nigeria.",
};

const SECTIONS = [
  {
    title: "1. About these terms",
    body: [
      "These terms explain how RoomFinder works and what we expect from you when you use the website. By using RoomFinder, you agree to these terms. If you do not agree, please do not use the service.",
      "RoomFinder is a hotel discovery and booking platform operating in Nigeria, with plans to expand across Africa. We help travellers find hotels, apartments, resorts and shortlets, and help property owners reach those travellers.",
    ],
  },
  {
    title: "2. Bookings are between you and the hotel",
    body: [
      "When you book a stay through RoomFinder, your booking contract is with the hotel itself. RoomFinder acts as the platform that connects you — we display the hotel's rooms, prices and policies, and we pass your booking request to the hotel.",
      "The hotel confirms availability and is responsible for the stay: the room, the service and any on-site charges. If something goes wrong at the property, contact the hotel first, then us — we will help you resolve it.",
    ],
  },
  {
    title: "3. Prices, payments and promo codes",
    body: [
      "Prices are shown in Nigerian naira and include taxes and fees where stated. A hotel may change its prices at any time, but the price shown when you confirm a booking is the price you pay for that booking.",
      "Payments are processed by licensed payment providers. RoomFinder does not store your card details. Promo codes apply only to the bookings and dates stated on the offer, and cannot be combined unless the offer says so.",
    ],
  },
  {
    title: "4. Cancellations and changes",
    body: [
      "Each room shows its own cancellation policy before you book — for example, free cancellation up to 48 hours before check-in. That policy is set by the hotel and applies to your booking.",
      "To cancel or change a booking, use your account dashboard or contact us. Refunds, where due, are returned to the original payment method within 5–10 business days.",
    ],
  },
  {
    title: "5. Your account",
    body: [
      "You are responsible for keeping your account details safe and for anything done under your account. Tell us immediately if you think someone else is using it.",
      "You must be 18 or older to create an account or make a booking. Bookings made for guests under 18 must be made by an adult who takes responsibility for them.",
    ],
  },
  {
    title: "6. Listing a property",
    body: [
      "Property owners must provide accurate information, photos and prices, keep availability up to date, and honour confirmed bookings. Listings are reviewed before going live, and RoomFinder may remove a listing that is misleading, out of date or repeatedly fails to honour bookings.",
      "Listing is free; RoomFinder earns a commission only on completed stays.",
    ],
  },
  {
    title: "7. Fair use",
    body: [
      "Use RoomFinder honestly: do not post false reviews, do not try to access other people's accounts or bookings, and do not scrape or copy the website's content for commercial use without permission.",
      "We may suspend or close accounts that break these terms, misuse the platform or harm other users.",
    ],
  },
  {
    title: "8. Liability",
    body: [
      "We work hard to keep listings accurate, but hotel details, photos and prices are supplied by the hotels themselves. RoomFinder is not liable for a hotel's failure to provide the stay as described, although we will always help you resolve problems with a booking.",
      "Nothing in these terms limits your rights under Nigerian consumer protection law.",
    ],
  },
  {
    title: "9. Changes to these terms",
    body: [
      "We may update these terms from time to time, for example when we add new features or enter new countries. We will show the new date at the top of this page, and significant changes will be highlighted on the website.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        eyebrow="Terms of Service"
        title="The rules, in plain language."
        intro="How RoomFinder works, what you agree to when you book, and what we promise in return. Last updated 2 December 2026."
      />

      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="rounded-xl border border-gold-100 bg-gold-100/60 px-4 py-3 text-sm leading-relaxed text-navy-900">
          Demonstration legal text: this page is a readable example written
          for the RoomFinder frontend demo. It is not legal advice and does
          not create a binding agreement.
        </p>

        <div className="mt-10 space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-extrabold tracking-tight text-navy-900 sm:text-2xl">
                {s.title}
              </h2>
              {s.body.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-3 leading-relaxed text-slate-700">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-navy-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold">Questions about these terms?</h2>
            <p className="mt-1 text-sm leading-relaxed text-white/75">
              Our support team can explain anything on this page.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
          >
            Contact us
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </main>
  );
}
