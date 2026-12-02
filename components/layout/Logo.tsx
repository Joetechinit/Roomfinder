import Link from "next/link";
import { BedDouble } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="RoomFinder home">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-600 text-white shadow-sm">
        <BedDouble className="h-5.5 w-5.5" strokeWidth={2.2} aria-hidden />
      </span>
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
