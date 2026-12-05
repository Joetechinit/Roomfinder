import Link from "next/link";
import { Logo } from "./Logo";

/** The only footer links: the essentials, matching the header nav.
 * "List your property" is deliberately NOT here — owners claim via
 * "Claim your hotel" instead; the /auth/list-property route itself
 * still exists for the claim flow's signed-out redirect. */
const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Locations", href: "/destinations" },
  { label: "Claim your hotel", href: "/partner/claim" },
  { label: "Contact", href: "/contact" },
  { label: "Help", href: "/help" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Logo light />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Find your perfect stay in Lagos — every hotel visited in
              person and verified before guests can book it.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
              {FOOTER_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8 border-t border-white/10 pt-6 text-xs text-slate-400">
          © 2026 RoomFinder · roomfinder.ng — Find Your Perfect Stay.
        </p>
      </div>
    </footer>
  );
}
