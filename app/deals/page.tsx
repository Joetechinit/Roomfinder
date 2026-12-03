import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgePercent, CalendarCheck2, Copy, Search, ShieldCheck, Tag } from "lucide-react";
import { deals } from "@/data/deals";
import { DealCard } from "@/components/deals/DealCard";
import { getProperties } from "@/lib/data";

/** Live data on every request — see lib/data.ts (connection()). */
export const instant = false;

export const metadata: Metadata = {
  title: "Deals & Offers — RoomFinder",
  description:
    "Save on hotels and apartments in Lagos with RoomFinder promo codes — up to 30% off selected stays.",
};

const HOW_IT_WORKS = [
  {
    icon: Search,
    title: "1. Pick a deal",
    body: "Choose a discounted stay below and open the hotel page to check the room that fits you.",
  },
  {
    icon: Copy,
    title: "2. Copy the code",
    body: "Tap “Copy code” on the deal card. The promo code is saved to your clipboard instantly.",
  },
  {
    icon: Tag,
    title: "3. Apply at checkout",
    body: "Paste the code in the promo-code box during booking and the discount is applied before you confirm.",
  },
];

export default async function DealsPage() {
  // Deals only ever point at verified hotels: an unverified stay
  // must not appear here, even as a discounted offer.
  const verified = await getProperties();
  const verifiedSlugs = new Set(verified.map((h) => h.slug));
  const dealCards = deals
    .filter((deal) => verifiedSlugs.has(deal.hotelSlug))
    .map((deal) => ({
      deal,
      hotel: verified.find((h) => h.slug === deal.hotelSlug)!,
    }));

  const maxDiscount =
    dealCards.length > 0 ? Math.max(...dealCards.map((d) => d.deal.discountPct)) : 0;

  return (
    <main className="min-h-screen bg-white">
      {/* Promo hero */}
      <div className="relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/70 to-navy-900/30" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            <BadgePercent className="h-4 w-4" aria-hidden />
            Deals & Offers
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            {dealCards.length > 0
              ? `Save up to ${maxDiscount}% on your next stay`
              : "Deals & offers"}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
            {dealCards.length > 0
              ? "Hand-picked discounts on hotels and apartments in Lagos. Copy a promo code, apply it at checkout, and keep the difference."
              : "Discounts on verified hotels in Lagos appear here — every hotel is visited in person and confirmed with the owner before it can carry an offer."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <CalendarCheck2 className="h-4 w-4 text-gold-400" aria-hidden />
              All deals show a fixed valid-until date
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <Tag className="h-4 w-4 text-gold-400" aria-hidden />
              {dealCards.length} live {dealCards.length === 1 ? "deal" : "deals"} right now
            </span>
          </div>
        </div>
      </div>

      {/* Deal cards */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {dealCards.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-mist-300 bg-white px-6 py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-100">
              <ShieldCheck className="h-8 w-8 text-gold-600" aria-hidden />
            </span>
            <h2 className="mt-4 text-xl font-bold text-navy-900">No deals yet</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              Deals appear here once hotels are verified — every hotel on
              RoomFinder is visited in person and confirmed with the owner
              before guests can see it or book it.
            </p>
            <Link
              href="/auth/list-property"
              className="mt-6 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700"
            >
              List your hotel
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dealCards.map(({ deal, hotel }) => (
              <DealCard key={deal.id} deal={deal} hotel={hotel} />
            ))}
          </div>
        )}

        {/* How it works — only when there are deals to explain. */}
        {dealCards.length > 0 && (
          <section className="mt-16" aria-labelledby="how-heading">
            <h2 id="how-heading" className="text-center text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              How the deals work
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">
              Three steps between you and a cheaper stay — no sign-up needed to
              browse the offers.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((step) => (
                <article
                  key={step.title}
                  className="rounded-2xl border border-mist-200 bg-mist-50 p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900">
                    <step.icon className="h-6 w-6 text-gold-400" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl bg-navy-900 p-6 text-white sm:flex-row sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold">No deal for your dates?</h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-white/75">
              Search all hotels instead — new deals are added regularly, and
              the best prices are often on stays outside the festive season.
            </p>
          </div>
          <Link
            href="/hotels"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
          >
            Search all hotels
          </Link>
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
          Demonstration offers: deals, discounts and promo codes on this page
          are illustrative examples for the RoomFinder demo. No real discount
          is applied and no money ever moves.
        </p>
      </div>
    </main>
  );
}
