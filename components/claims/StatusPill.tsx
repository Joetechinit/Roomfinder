import { cn } from "@/lib/utils";

/**
 * Status pill for a property verification status or a claim status.
 * Same gold/navy language as the rest of RoomFinder.
 */
const STYLES: Record<string, string> = {
  unclaimed: "bg-mist-100 text-slate-600",
  claim_requested: "bg-royal-50 text-royal-700",
  verifying: "bg-gold-100 text-gold-700",
  verified: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-600",
  pending: "bg-royal-50 text-royal-700",
  approved: "bg-emerald-50 text-emerald-700",
};

const LABELS: Record<string, string> = {
  unclaimed: "Unclaimed",
  claim_requested: "Claim requested",
  verifying: "Verifying — visit in progress",
  verified: "Verified — live for guests",
  rejected: "Rejected",
  pending: "Pending review",
  approved: "Approved",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold",
        STYLES[status] ?? "bg-mist-100 text-slate-600"
      )}
    >
      {LABELS[status] ?? status}
    </span>
  );
}
