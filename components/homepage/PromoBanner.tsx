import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgePercent } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="bg-mist-50 pb-16 sm:pb-20" aria-label="Current promotion">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 shadow-lg">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14">
              <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-400/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-400">
                <BadgePercent className="h-4 w-4" aria-hidden />
                Limited-time deal
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                Weekend escapes, up to 30% off
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-white/80">
                Book a Friday-to-Sunday stay in Lagos, Abuja or Calabar and
                save on selected hotels and apartments. No code needed — the
                discount is applied at checkout.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/deals"
                  className="flex items-center gap-1.5 rounded-full bg-gold-500 px-5 py-3 text-sm font-bold text-navy-950 shadow-sm transition-colors hover:bg-gold-400"
                >
                  Browse deals
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/hotels"
                  className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy-900"
                >
                  See all hotels
                </Link>
              </div>
              <p className="mt-4 text-xs text-white/60">
                Demonstration offer — shown to preview the deals experience. No
                booking or payment is processed.
              </p>
            </div>
            <div className="relative min-h-64 lg:min-h-full">
              <Image
                src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80"
                alt="A comfortable weekend stay with a pool"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
