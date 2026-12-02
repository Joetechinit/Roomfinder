import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}

/**
 * Shared hero for the informational pages (About, Contact, Help,
 * Terms, Privacy, Careers, Press) — navy brand hero with a real
 * hotel photograph at low opacity, matching the Deals page hero.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80",
  imageAlt = "",
  children,
}: PageHeroProps) {
  return (
    <div className="relative overflow-hidden bg-navy-900">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/70 to-navy-900/30" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
          {eyebrow}
        </p>
        <h1
          className={cn(
            "mt-3 max-w-2xl text-4xl font-extrabold leading-tight text-white",
            "sm:text-5xl"
          )}
        >
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>
        {children}
      </div>
    </div>
  );
}
