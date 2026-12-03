import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Gold "Verified by RoomFinder" badge. Shown on verified hotel cards
 * and detail pages — the payoff for the in-person verification: this
 * hotel was visited by the RoomFinder team and its owner agreed to
 * list it. In demo mode every demo property counts as verified, so
 * the badge shows there too (the site's demo labelling covers it).
 */
export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-gold-700",
        className
      )}
      title="RoomFinder visited this hotel in person and confirmed it with the owner."
    >
      <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
      Verified by RoomFinder
    </span>
  );
}
