import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { destinations } from "@/data/destinations";

const COMPANY_LINKS = [
  { label: "About RoomFinder", href: "/about" },
  { label: "Event Halls", href: "/event-halls" },
  { label: "Careers", href: "/careers" },
  { label: "Press", href: "/press" },
  { label: "List Your Property", href: "/partner" },
  { label: "Partner Help", href: "/partner" },
];

const SUPPORT_LINKS = [
  { label: "Help Centre", href: "/help" },
  { label: "Contact Us", href: "/contact" },
  { label: "Booking Terms", href: "/terms" },
  { label: "Cancellation Policy", href: "/terms" },
  { label: "FAQs", href: "/help" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Company */}
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Find your perfect stay across Nigeria — hotels, apartments,
              resorts and shortlets, all in one place. Easy discovery,
              honest prices and support when you need it.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                Lekki Phase 1, Lagos, Nigeria
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                +234 816 709 9131
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                hello@roomfinder.ng
              </li>
            </ul>
            {/* Social links — text pills (lucide-react no longer ships brand icons) */}
            <div className="mt-5 flex flex-wrap gap-2">
              {["Facebook", "X", "Instagram", "LinkedIn"].map((name) => (
                <a
                  key={name}
                  href="https://roomfinder.ng"
                  aria-label={`RoomFinder on ${name}`}
                  className="rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-royal-500 hover:bg-royal-600"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Company links */}
          <nav aria-label="Company">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Destinations */}
          <nav aria-label="Destinations">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Top Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {destinations.slice(0, 6).map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/destinations/${d.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    Hotels in {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Demo-data note */}
        <p className="mt-12 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-relaxed text-slate-400">
          Demonstration data: the hotels, event halls, prices, reviews and property counts
          shown on this website are illustrative examples for the RoomFinder
          frontend demo. They are not real hotel inventory and no booking or
          payment is processed.
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 RoomFinder · roomfinder.ng — Find Your Perfect Stay.</p>
          <ul className="flex flex-wrap items-center gap-4">
            {LEGAL_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
