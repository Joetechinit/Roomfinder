import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Gold "Verified by RoomFinder" badge. Shown ONLY on a verified
 * hotel — one the RoomFinder team visited in person and confirmed
 * with the owner. Callers must gate it on
 * verificationStatus === "verified"; an unverified or demo property
 * never carries it.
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
