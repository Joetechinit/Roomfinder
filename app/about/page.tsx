import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Compass,
  MapPin,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PageHero } from "@/components/info/PageHero";

export const metadata: Metadata = {
  title: "About RoomFinder — Find Your Perfect Stay",
  description:
    "RoomFinder is a Nigerian hotel discovery and booking platform. Find your perfect stay across Nigeria — and soon, across Africa.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust",
    body: "Honest prices in naira and clear policies — no hidden fees, no surprises at check-in. Every hotel is visited in person and verified before guests can book it.",
  },
  {
    icon: Zap,
    title: "Convenience",
    body: "Search, compare and book in minutes — no sign-in needed to book. Filters that actually filter, and a checkout that takes a handful of steps.",
  },
  {
    icon: BedDouble,
    title: "Comfort",
    body: "From budget rooms to five-star suites, every stay is chosen for a good night's sleep and a good morning after.",
  },
  {
    icon: BadgeCheck,
    title: "Simplicity",
    body: "No clutter, no jargon. One search, clear choices, and support from real people when you need it.",
  },
];

const FUTURE_COUNTRIES = ["Ghana", "Kenya", "South Africa", "Rwanda", "Senegal"];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        eyebrow="About RoomFinder"
        title="Nigeria first. Africa next."
        intro="RoomFinder helps travellers find and book great places to stay across Nigeria — hotels, apartments, resorts and shortlets, all in one place."
      />

      {/* Sub-navigation — jumps to the two sections below. */}
      <nav
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-4 pt-8 sm:px-6 lg:px-8"
        aria-label="About this page"
      >
        <Link
          href="#why-choose-us"
          className="rounded-full border border-mist-300 px-5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600"
        >
          Why choose us
        </Link>
        <Link
          href="#contact-us"
          className="rounded-full border border-mist-300 px-5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-royal-600 hover:text-royal-600"
        >
          Contact us
        </Link>
      </nav>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
              alt="A welcoming hotel exterior at dusk"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-full bg-navy-950/80 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              Find your perfect stay
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
              Our mission
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Booking a hotel in Nigeria should be the easiest part of the trip.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              Too often, finding a good place to stay means scrolling through
              scattered listings, guessing at prices and hoping the photos are
              honest. RoomFinder brings it together: verified-style listings,
              clear naira pricing, guest reviews and filters that match how
              Nigerians actually travel — whether it is a weekend in Lekki, a
              business trip to Ikeja or a family holiday in Ajah.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              We are launching in Nigeria, and the plan is to carry the same
              simple, honest booking experience across Africa — one country at
              a time, done properly.
            </p>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section
        id="why-choose-us"
        className="scroll-mt-24 bg-mist-50 py-14"
        aria-labelledby="values-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="values-heading"
            className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
          >
            Why choose us
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Four ideas shape every page of RoomFinder.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <article
                key={v.title}
                className="rounded-2xl border border-mist-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900">
                  <v.icon className="h-6 w-6 text-gold-400" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm leading-relaxed text-slate-600">
            Own a hotel in Lagos?{" "}
            <Link
              href="/partner/claim"
              className="font-bold text-royal-600 hover:underline"
            >
              Claim your listing free
            </Link>{" "}
            — our team visits and verifies every hotel in person.
          </p>
        </div>
      </section>

      {/* Where we operate */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-navy-900 p-6 text-white sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-xl">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                <MapPin className="h-4 w-4" aria-hidden />
                Where we operate
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Live in Nigeria today, expanding across Africa tomorrow.
              </h2>
              <p className="mt-3 leading-relaxed text-white/75">
                Our demo covers eight Lagos areas — Lekki, Victoria Island,
                Ikoyi, Ikeja, Ajah, Surulere, Yaba and Ikorodu — with more
                destinations joining as the platform grows. The next stops on
                our expansion map:
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {FUTURE_COUNTRIES.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-semibold"
                  >
                    {c} — coming soon
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-5">
              <Compass className="mt-1 h-8 w-8 shrink-0 text-gold-400" aria-hidden />
              <p className="max-w-xs text-sm leading-relaxed text-white/85">
                No country selector yet — RoomFinder operates only in Nigeria
                at launch, so every search starts at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact us */}
      <section
        id="contact-us"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8"
        aria-labelledby="contact-heading"
      >
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-mist-200 bg-mist-50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2
              id="contact-heading"
              className="text-xl font-extrabold text-navy-900"
            >
              Contact us
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Questions about a stay, a listing or claiming your hotel?
              Email us at{" "}
              <a
                href="mailto:info@joetech360.ng"
                className="font-bold text-royal-600 hover:underline"
              >
                info@joetech360.ng
              </a>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-600"
          >
            All contact details
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-mist-200 bg-mist-50 p-6 sm:flex-row sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold text-navy-900">
              Ready to find your perfect stay?
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Browse hotels and apartments in Lagos — search by area, name
              and budget.
            </p>
          </div>
          <Link
            href="/hotels"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
          >
            Search hotels
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
          Demonstration content: RoomFinder is a frontend demo. Hotels, prices
          and destinations shown are illustrative examples, not real inventory.
        </p>
      </section>
    </main>
  );
}
