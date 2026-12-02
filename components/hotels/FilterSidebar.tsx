"use client";

import {
  Car,
  Coffee,
  Snowflake,
  UtensilsCrossed,
  Waves,
  Wifi,
  X,
} from "lucide-react";
import type { AccommodationType } from "@/types";
import { formatNaira } from "@/lib/utils";
import { cn } from "@/lib/utils";

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  stars: number[];
  minRating: number | null; // 8 or 9, or null for "any"
  types: AccommodationType[];
  amenities: string[]; // facility names, e.g. "Swimming pool"
}

export const DEFAULT_FILTERS: FilterState = {
  minPrice: 0,
  maxPrice: 250000,
  stars: [],
  minRating: null,
  types: [],
  amenities: [],
};

export const PRICE_FLOOR = 0;
export const PRICE_CEIL = 250000;

export const AMENITY_OPTIONS: { label: string; facility: string; icon: typeof Wifi }[] = [
  { label: "Swimming pool", facility: "Swimming pool", icon: Waves },
  { label: "Free Wi-Fi", facility: "Free Wi-Fi", icon: Wifi },
  { label: "Parking", facility: "Parking", icon: Car },
  { label: "Breakfast", facility: "Breakfast", icon: Coffee },
  { label: "Restaurant", facility: "Restaurant", icon: UtensilsCrossed },
  { label: "Air conditioning", facility: "Air conditioning", icon: Snowflake },
];

export const TYPE_OPTIONS: AccommodationType[] = [
  "Luxury",
  "Budget",
  "Resort",
  "Apartment",
  "Shortlet",
  "Boutique",
];

export function countActiveFilters(f: FilterState): number {
  let n = 0;
  if (f.minPrice > PRICE_FLOOR || f.maxPrice < PRICE_CEIL) n += 1;
  n += f.stars.length;
  if (f.minRating !== null) n += 1;
  n += f.types.length;
  n += f.amenities.length;
  return n;
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-mist-100 py-5 last:border-0">
      <h3 className="mb-3 text-sm font-bold text-navy-900">{title}</h3>
      {children}
    </div>
  );
}

function CheckRow({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-slate-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 shrink-0 accent-royal-600"
      />
      <span className="font-medium">{label}</span>
      {hint && <span className="ml-auto text-xs text-slate-400">{hint}</span>}
    </label>
  );
}

export function FilterSidebar({
  filters,
  onChange,
  onClear,
}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onClear: () => void;
}) {
  const active = countActiveFilters(filters);
  const set = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  const toggleInList = <T,>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-base font-bold text-navy-900">Filters</h2>
        {active > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 rounded-full bg-royal-50 px-2.5 py-1 text-xs font-bold text-royal-600 transition-colors hover:bg-royal-100"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
            Clear all ({active})
          </button>
        )}
      </div>

      {/* Price */}
      <Section title="Price per night">
        <div className="flex items-center gap-2">
          <label className="flex-1">
            <span className="sr-only">Minimum price</span>
            <input
              type="number"
              min={PRICE_FLOOR}
              max={filters.maxPrice}
              step={5000}
              value={filters.minPrice}
              onChange={(e) =>
                set({ minPrice: Math.max(PRICE_FLOOR, Math.min(Number(e.target.value) || 0, filters.maxPrice)) })
              }
              className="w-full rounded-lg border border-mist-300 px-3 py-2 text-sm font-medium text-navy-900 outline-none focus:border-royal-600"
            />
          </label>
          <span className="text-sm text-slate-400">–</span>
          <label className="flex-1">
            <span className="sr-only">Maximum price</span>
            <input
              type="number"
              min={filters.minPrice}
              max={PRICE_CEIL}
              step={5000}
              value={filters.maxPrice}
              onChange={(e) =>
                set({ maxPrice: Math.min(PRICE_CEIL, Math.max(Number(e.target.value) || 0, filters.minPrice)) })
              }
              className="w-full rounded-lg border border-mist-300 px-3 py-2 text-sm font-medium text-navy-900 outline-none focus:border-royal-600"
            />
          </label>
        </div>
        <input
          type="range"
          aria-label="Maximum price"
          min={PRICE_FLOOR}
          max={PRICE_CEIL}
          step={5000}
          value={filters.maxPrice}
          onChange={(e) => set({ maxPrice: Math.max(Number(e.target.value), filters.minPrice) })}
          className="mt-3 w-full accent-royal-600"
        />
        <p className="mt-1 text-xs text-slate-500">
          {formatNaira(filters.minPrice)} – {formatNaira(filters.maxPrice)} per night
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[50000, 100000, 150000, 250000].map((cap) => (
            <button
              key={cap}
              type="button"
              onClick={() => set({ maxPrice: cap, minPrice: PRICE_FLOOR })}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                filters.maxPrice === cap && filters.minPrice === PRICE_FLOOR
                  ? "border-royal-600 bg-royal-600 text-white"
                  : "border-mist-300 text-slate-600 hover:border-royal-600 hover:text-royal-600"
              )}
            >
              Up to {formatNaira(cap)}
            </button>
          ))}
        </div>
      </Section>

      {/* Star category */}
      <Section title="Star category">
        {[5, 4, 3].map((stars) => (
          <CheckRow
            key={stars}
            label={`${stars} star${stars > 1 ? "s" : ""}`}
            checked={filters.stars.includes(stars)}
            onChange={(v) => set({ stars: toggleInList(filters.stars, stars) })}
            hint={`${"★".repeat(stars)}`}
          />
        ))}
      </Section>

      {/* Guest rating */}
      <Section title="Guest rating">
        {[
          { value: 9, label: "9+ — Excellent" },
          { value: 8, label: "8+ — Very good" },
        ].map(({ value, label }) => (
          <label key={value} className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-slate-700">
            <input
              type="radio"
              name="min-rating"
              checked={filters.minRating === value}
              onChange={() => set({ minRating: value })}
              className="h-4 w-4 shrink-0 accent-royal-600"
            />
            <span className="font-medium">{label}</span>
          </label>
        ))}
        <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-slate-700">
          <input
            type="radio"
            name="min-rating"
            checked={filters.minRating === null}
            onChange={() => set({ minRating: null })}
            className="h-4 w-4 shrink-0 accent-royal-600"
          />
          <span className="font-medium">Any rating</span>
        </label>
      </Section>

      {/* Accommodation type */}
      <Section title="Accommodation type">
        {TYPE_OPTIONS.map((type) => (
          <CheckRow
            key={type}
            label={type}
            checked={filters.types.includes(type)}
            onChange={() => set({ types: toggleInList(filters.types, type) })}
          />
        ))}
      </Section>

      {/* Amenities */}
      <Section title="Amenities">
        {AMENITY_OPTIONS.map(({ label, facility, icon: Icon }) => (
          <label key={facility} className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={filters.amenities.includes(facility)}
              onChange={() => set({ amenities: toggleInList(filters.amenities, facility) })}
              className="h-4 w-4 shrink-0 accent-royal-600"
            />
            <Icon className="h-4 w-4 text-royal-600" aria-hidden />
            <span className="font-medium">{label}</span>
          </label>
        ))}
      </Section>
    </div>
  );
}
