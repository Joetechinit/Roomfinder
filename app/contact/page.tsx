import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/info/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — RoomFinder",
  description:
    "Talk to the RoomFinder team — booking questions, listing your property, press enquiries and support.",
};

const CONTACT_METHODS = [
  {
    icon: MapPin,
    title: "Visit us",
    lines: ["Lekki Phase 1", "Lagos, Nigeria"],
  },
  {
    icon: Phone,
    title: "Call us",
    lines: ["+234 816 709 9131", "Mon–Sat, 8am–8pm WAT"],
  },
  {
    icon: Mail,
    title: "Email us",
    lines: ["hello@roomfinder.ng", "We reply within one business day"],
  },
  {
    icon: Clock,
    title: "Support hours",
    lines: ["Monday–Saturday", "8:00am–8:00pm WAT"],
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        eyebrow="Contact Us"
        title="Talk to a real person."
        intro="Questions about a booking, listing your property, or anything else? Reach out — the RoomFinder team is here to help."
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
              How to reach us
            </h2>
            <p className="mt-2 leading-relaxed text-slate-600">
              Pick whichever way suits you best. For urgent booking questions,
              calling is fastest; for anything with details, email works well.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {CONTACT_METHODS.map((m) => (
                <div
                  key={m.title}
                  className="rounded-2xl border border-mist-200 bg-mist-50 p-5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900">
                    <m.icon className="h-5 w-5 text-gold-400" aria-hidden />
                  </span>
                  <h3 className="mt-3 font-bold text-navy-900">{m.title}</h3>
                  {m.lines.map((line) => (
                    <p key={line} className="mt-0.5 text-sm text-slate-600">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-gold-100 bg-gold-100/60 px-4 py-3 text-sm leading-relaxed text-navy-900">
              Demonstration contact details: the address, phone number and
              email shown here are illustrative. Please use the form to test
              the experience — nothing is sent.
            </p>
          </div>

          <ContactForm />
        </div>
      </div>
    </main>
  );
}
