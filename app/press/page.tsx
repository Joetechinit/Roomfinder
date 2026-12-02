import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Newspaper } from "lucide-react";
import { PageHero } from "@/components/info/PageHero";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = {
  title: "Press — RoomFinder",
  description:
    "Press and media information about RoomFinder — what we do, brand guidelines and how to reach us.",
};

const KEY_FACTS = [
  { label: "Founded", value: "2026" },
  { label: "Headquarters", value: "Lekki, Lagos, Nigeria" },
  { label: "Launch market", value: "Nigeria" },
  { label: "What's next", value: "Expansion across Africa" },
  { label: "What we do", value: "Hotel discovery & booking" },
  { label: "Tagline", value: "Find Your Perfect Stay" },
];

const LOGO_RULES = [
  "Use the logo as supplied — the ROOMFINDER wordmark with the bed mark. Do not redraw, stretch or rearrange it.",
  "Keep clear space around the logo at least the height of the bed mark on all sides.",
  "On dark backgrounds use the light version; on light backgrounds use the dark version. Do not recolour the wordmark.",
  "The royal blue and gold in the mark are brand colours — do not swap them for other colours.",
];

export default function PressPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        eyebrow="Press & Media"
        title="The RoomFinder story."
        intro="Everything journalists need to write about us — what we do, why it matters, and how to get in touch."
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* About + facts */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
              About RoomFinder
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              RoomFinder is a hotel discovery and booking platform launching in
              Nigeria. Travellers search hotels, apartments, resorts and
              shortlets across the country, compare honest naira prices and
              guest ratings, and book in a few steps. Property owners list for
              free and pay only when a guest stays.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              The platform launches Nigeria-first because that is where the
              problem is sharpest: finding a good place to stay should be the
              easiest part of any trip. The plan is to carry the same simple,
              honest booking experience across Africa — one country at a time.
            </p>

            <h3 className="mt-10 text-lg font-bold text-navy-900">Key facts</h3>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {KEY_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-mist-200 bg-mist-50 px-5 py-4"
                >
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-bold text-navy-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Logo usage + contact */}
          <aside>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
              Using our logo
            </h2>
            <p className="mt-2 text-slate-600">
              The RoomFinder logo, on light and dark backgrounds:
            </p>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-center rounded-2xl border border-mist-200 bg-white px-6 py-8">
                <Logo />
              </div>
              <div className="flex items-center justify-center rounded-2xl bg-navy-900 px-6 py-8">
                <Logo light />
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {LOGO_RULES.map((rule) => (
                <li key={rule.slice(0, 24)} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
                  {rule}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-3xl bg-navy-900 p-6 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                <Newspaper className="h-5 w-5 text-gold-400" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-bold">Press contact</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                For interviews, press kits, photos or anything else, reach the
                team at:
              </p>
              <p className="mt-3 flex items-center gap-2 font-bold text-white">
                <Mail className="h-4 w-4 text-gold-400" aria-hidden />
                hello@roomfinder.ng
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
              >
                Request the press kit
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-slate-400">
          Demonstration content: RoomFinder is a frontend demo. The company
          details and facts on this page are illustrative.
        </p>
      </div>
    </main>
  );
}
