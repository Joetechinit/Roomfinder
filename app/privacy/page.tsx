import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/info/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy — RoomFinder",
  description:
    "How RoomFinder collects, uses and protects your personal information when you search and book hotels.",
};

const SECTIONS = [
  {
    title: "1. What we collect",
    body: [
      "When you search and browse, we collect basic usage information — the pages you visit, the searches you run and your approximate location — so we can show relevant hotels and keep the site working well.",
      "When you book or create an account, we collect the details you give us: your name, email address, phone number and booking details. We collect payment details only through our licensed payment providers; your card number never touches RoomFinder's own servers.",
    ],
  },
  {
    title: "2. How we use your information",
    body: [
      "We use your information to run the service: to show you hotels, process bookings, send confirmations and receipts, answer your questions, and keep your account secure.",
      "We also use aggregated, anonymous usage data to improve the website — for example, to learn which destinations travellers search for most. We do not sell your personal information to anyone.",
    ],
  },
  {
    title: "3. Cookies",
    body: [
      "RoomFinder uses cookies for the essentials: keeping you signed in, remembering your search and your saved hotels. We also use anonymous analytics cookies to understand how the site is used.",
      "You can block cookies in your browser settings, but some parts of the site — such as staying signed in — will not work without them.",
    ],
  },
  {
    title: "4. Who we share information with",
    body: [
      "We share your booking details with the hotel you book — the hotel needs your name and contact details to hold your room. We share payment information only with the payment provider processing your payment.",
      "We do not share your personal information with advertisers or data brokers. We will only disclose information where the law requires it.",
    ],
  },
  {
    title: "5. How long we keep it",
    body: [
      "We keep booking records for as long as needed to manage your booking and meet our legal and tax obligations — normally up to 7 years for financial records. You can ask us to delete your account at any time, and we will remove your personal details except where the law requires us to keep them.",
    ],
  },
  {
    title: "6. Your rights",
    body: [
      "You can ask us at any time to show you the personal information we hold about you, correct it, or delete your account. You can also ask us to stop sending you marketing messages — every marketing email includes an unsubscribe link.",
      "To make any of these requests, email info@joetech360.ng or use the contact form. We will respond within 30 days.",
    ],
  },
  {
    title: "7. Security",
    body: [
      "We protect your information with encrypted connections, access controls and regular security reviews. No system is perfect, and if we ever discover a breach affecting your information, we will tell you promptly.",
    ],
  },
  {
    title: "8. Changes to this policy",
    body: [
      "We may update this policy when we add features or enter new countries. We will show the new date at the top of this page, and significant changes will be highlighted on the website.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        eyebrow="Privacy Policy"
        title="Your information, handled with care."
        intro="What we collect when you search and book, why we need it, and the choices you have. Last updated 3 December 2026."
      />

      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="rounded-xl border border-gold-100 bg-gold-100/60 px-4 py-3 text-sm leading-relaxed text-navy-900">
          RoomFinder collects the details you give us when you create an
          account or book — your name, email address and phone number, and
          your booking details. If you sign in with Google, we receive your
          name and email address from Google. We do not store card details;
          payments go through a licensed payment provider. We do not sell
          your personal information.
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
            <h2 className="text-xl font-extrabold">Questions about your privacy?</h2>
            <p className="mt-1 text-sm leading-relaxed text-white/75">
              Email info@joetech360.ng or send us a message — we will answer.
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
