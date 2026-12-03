import type { ReactNode } from "react";
import { Search, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------- Shared dashboard building blocks ---------- */

export const inputCls =
  "w-full rounded-xl border border-mist-300 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-royal-600";
export const labelCls =
  "mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500";
export const errorCls = "mt-1 text-xs font-medium text-red-600";

export function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  tone = "royal",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  sub?: string;
  tone?: "royal" | "navy" | "gold" | "green";
}) {
  const toneCls =
    tone === "navy"
      ? "bg-navy-900 text-white"
      : tone === "gold"
        ? "bg-gold-500 text-white"
        : tone === "green"
          ? "bg-emerald-600 text-white"
          : "bg-royal-600 text-white";
  return (
    <div className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
          {/* Long values (e.g. ₦48,200,000) step down a size so the text
              never runs into the icon on narrow cards. */}
          <p
            className={cn(
              "mt-2 font-extrabold leading-none text-navy-900",
              value.length > 9 ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
            )}
          >
            {value}
          </p>
          {sub && <p className="mt-2 text-xs font-medium text-slate-500">{sub}</p>}
        </div>
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", toneCls)}>
          <Icon className="h-5 w-5" aria-hidden />
        </span>
      </div>
    </div>
  );
}

const STATUS_STYLES: Record<string, string> = {
  Confirmed: "bg-royal-50 text-royal-600",
  "Confirmed (demo)": "bg-royal-50 text-royal-600",
  Completed: "bg-emerald-50 text-emerald-700",
  "Checked out": "bg-emerald-50 text-emerald-700",
  "Checked in": "bg-royal-50 text-royal-600",
  Cancelled: "bg-red-50 text-red-600",
  Pending: "bg-gold-100 text-gold-600",
  Active: "bg-emerald-50 text-emerald-700",
  Live: "bg-emerald-50 text-emerald-700",
  Suspended: "bg-red-50 text-red-600",
  Approved: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-red-50 text-red-600",
  "Under review": "bg-gold-100 text-gold-600",
  Draft: "bg-mist-100 text-slate-500",
  Published: "bg-emerald-50 text-emerald-700",
  New: "bg-royal-50 text-royal-600",
  Contacted: "bg-royal-50 text-royal-600",
  Declined: "bg-red-50 text-red-600",
  "Coming soon": "bg-mist-100 text-slate-500",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.7rem] font-bold",
        STATUS_STYLES[status] ?? "bg-mist-100 text-slate-600"
      )}
    >
      {status}
    </span>
  );
}

export function SectionCard({
  title,
  subtitle,
  action,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6",
        className
      )}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(inputCls, "w-full pl-10 sm:w-72")}
      />
    </div>
  );
}

/** Simple accessible modal — renders nothing when closed. */
export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={cn(
          "max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl",
          wide ? "sm:max-w-3xl" : "sm:max-w-lg"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-lg font-extrabold text-navy-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-mist-100 hover:text-navy-900"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-mist-300 bg-mist-50 px-6 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
        <Icon className="h-7 w-7 text-royal-600" aria-hidden />
      </span>
      <h3 className="mt-4 text-lg font-extrabold text-navy-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Simple div-based vertical bar chart — no chart library. */
export function BarChart({
  data,
  format,
  barClassName = "bg-royal-600",
  highlightIndex,
}: {
  data: { label: string; value: number }[];
  format: (v: number) => string;
  barClassName?: string;
  highlightIndex?: number;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex items-end gap-2 sm:gap-3" role="img" aria-label="Bar chart">
      {data.map((d, i) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-1.5">
          <span className="text-[0.65rem] font-bold text-navy-900 sm:text-xs">
            {format(d.value)}
          </span>
          <div className="flex h-32 w-full items-end rounded-lg bg-mist-100 sm:h-40">
            <div
              className={cn(
                "w-full rounded-lg transition-all",
                i === highlightIndex ? "bg-gold-500" : barClassName
              )}
              style={{ height: `${Math.max(4, (d.value / max) * 100)}%` }}
            />
          </div>
          <span className="text-[0.65rem] font-semibold text-slate-500">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Simple div-based horizontal bars (for shares / sources). */
export function ShareBars({
  data,
  format,
}: {
  data: { label: string; value: number; sub?: string }[];
  format: (v: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-4">
      {data.map((d) => (
        <li key={d.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="font-semibold text-navy-900">{d.label}</span>
            <span className="font-bold text-navy-900">
              {format(d.value)}
              {d.sub && <span className="ml-2 font-medium text-slate-500">{d.sub}</span>}
            </span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-mist-100">
            <div
              className="h-full rounded-full bg-royal-600"
              style={{ width: `${(d.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Accessible switch built on a button — no form submission. */
export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors",
        checked ? "bg-royal-600" : "bg-mist-300"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all",
          checked ? "left-6" : "left-1"
        )}
      />
    </button>
  );
}

/** Small demo-data notice used at the top of every dashboard section. */
export function DemoNote({ text }: { text: string }) {
  return (
    <p className="rounded-xl border border-gold-400/60 bg-gold-100 px-4 py-2.5 text-xs font-semibold leading-relaxed text-gold-600 sm:text-sm">
      {text}
    </p>
  );
}
