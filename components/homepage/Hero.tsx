import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, ShieldCheck, Star } from "lucide-react";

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

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-400">
            <Star className="h-3.5 w-3.5 fill-gold-400" aria-hidden />
            Lagos · Hotels &amp; apartments
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Find and book hotels in Lagos.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Hand-picked hotels and apartments across Lekki, Victoria Island,
            Ikoyi, Ikeja and more — see the stays first, then search by
            area, name or budget when you are ready.
          </p>
        </div>

        {/* Browse first — no search form on the first visit */}
        <div className="mx-auto mt-9 flex max-w-2xl flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/hotels"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-royal-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-royal-700 sm:w-auto"
          >
            Browse hotels
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/hotels?type=Apartment"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white hover:text-navy-900 sm:w-auto"
          >
            <Building2 className="h-4 w-4" aria-hidden />
            Browse apartments
          </Link>
        </div>

        {/* Trust row */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white/85 sm:text-sm">
          <span className="flex items-center gap-1.5">
            <BadgeCheck className="h-4 w-4 text-gold-400" aria-hidden />
            No booking fees
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-gold-400" aria-hidden />
            Secure booking
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden />
            Verified guest reviews
          </span>
        </div>
      </div>
    </section>
  );
}
