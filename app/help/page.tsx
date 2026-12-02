import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/info/PageHero";
import { FaqAccordion } from "@/components/help/FaqAccordion";

export const metadata: Metadata = {
  title: "Help Centre — RoomFinder",
  description:
    "Answers about booking, payments, cancellation, accounts and listing your property on RoomFinder.",
};

const CONTACT_POINTERS = [
  {
    icon: MessageCircle,
    title: "Send us a message",
    body: "Use the contact form and we reply within one business day.",
    href: "/contact",
    cta: "Contact us",
  },
  {
    icon: Mail,
    title: "Email support",
    body: "hello@roomfinder.ng — for bookings, refunds and general help.",
    href: "/contact",
    cta: "Email us",
  },
  {
    icon: Phone,
    title: "Call us",
    body: "+234 816 709 9131, Monday–Saturday, 8am–8pm WAT.",
    href: "/contact",
    cta: "Call details",
  },
];

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        eyebrow="Help Centre"
        title="How can we help?"
        intro="Find answers about booking, paying, cancelling and listing your property — or get in touch with the team."
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-slate-600">
              Tap a question to see the answer. Filter by topic to narrow it down.
            </p>
            <div className="mt-6">
              <FaqAccordion />
            </div>
          </div>

          <aside>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
              Still need help?
            </h2>
            <p className="mt-2 text-slate-600">
              Our support team answers within one business day.
            </p>
            <div className="mt-6 space-y-4">
              {CONTACT_POINTERS.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-mist-200 bg-mist-50 p-5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900">
                    <p.icon className="h-5 w-5 text-gold-400" aria-hidden />
                  </span>
                  <h3 className="mt-3 font-bold text-navy-900">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
                  <Link
                    href={p.href}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-royal-600 transition-colors hover:text-royal-700"
                  >
                    {p.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
