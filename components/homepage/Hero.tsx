import Image from "next/image";
import { Star } from "lucide-react";

/**
 * One photo, one headline, one line — the search card below does the
 * talking. No buttons, no trust row: visitors see the stays first.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      {/* Background photo */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80"
          alt="A beautiful Lagos hotel resort with a swimming pool at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-900/60 to-navy-900/85" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-400">
            <Star className="h-3.5 w-3.5 fill-gold-400" aria-hidden />
            Lagos · Hotels &amp; apartments
          </p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Find and book hotels in Lagos.
          </h1>
          <span className="mx-auto mt-6 block h-1 w-16 rounded-full bg-gold-500" aria-hidden />
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Hand-picked hotels and apartments across Lagos — from ₦32,000 a
            night.
          </p>
        </div>
      </div>
    </section>
  );
}
