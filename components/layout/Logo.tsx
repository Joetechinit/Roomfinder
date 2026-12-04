import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The RoomFinder logo — Concept A (the pin and house), picked by
 * Joel 2026-12-04. The mark is inlined here so the pin colour can
 * switch: royal blue (#2563eb) on light backgrounds, the lightened
 * blue from the dark lockup (#3B82F6) on navy, so it still reads.
 * The full lockups live in public/ as logo-lockup.svg (light) and
 * logo-lockup-dark.svg (dark); the standalone mark is
 * public/logo-mark.svg and app/icon.svg (favicon).
 */
function PinMark({ light = false }: { light?: boolean }) {
  return (
    <svg
      viewBox="0 0 96 96"
      width="40"
      height="40"
      role="img"
      aria-label="RoomFinder mark"
      className="h-10 w-10 shrink-0"
    >
      <title>RoomFinder</title>
      <path
        fill={light ? "#3B82F6" : "#2563eb"}
        d="M48 6 C30 6 16 20 16 38 C16 58 48 90 48 90 C48 90 80 58 80 38 C80 20 66 6 48 6 Z"
      />
      <path fill="#D4A017" d="M33 48 L48 36 L63 48 Z" />
      <rect x="36" y="48" width="24" height="14" fill="#FFFFFF" />
      <rect x="44" y="54" width="8" height="8" fill="#0A2540" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="RoomFinder home">
      <PinMark light={light} />
      <span className="leading-none">
        <span
          className={cn(
            "block text-[1.35rem] font-extrabold tracking-tight",
            light ? "text-white" : "text-navy-900"
          )}
        >
          ROOM<span className="text-royal-600">FINDER</span>
        </span>
        <span
          className={cn(
            "mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.18em]",
            light ? "text-navy-100/80" : "text-slate-500"
          )}
        >
          Find Your Perfect Stay
        </span>
      </span>
    </Link>
  );
}
