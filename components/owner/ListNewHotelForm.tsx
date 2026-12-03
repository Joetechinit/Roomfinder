"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { lagosAreas } from "@/data/hotels";
import { api } from "@/components/owner/session";
import {
  EmptyState,
  errorCls,
  inputCls,
  labelCls,
} from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";

const PROPERTY_TYPES = ["Luxury", "Budget", "Resort", "Boutique", "Apartment"];

const COMMON_FACILITIES = [
  "Swimming pool",
  "Free Wi-Fi",
  "Restaurant",
  "Gym",
  "Spa",
  "Parking",
  "Bar",
  "Kitchenette",
  "Air conditioning",
  "Conference rooms",
  "Gardens",
  "Breakfast",
  "Flat-screen TV",
  "En-suite bathroom",
  "Mini bar",
  "Work desk",
  "City view",
  "Living room",
];

/**
 * List a hotel from scratch. The hotel is created as "claim_requested"
 * with starter rooms, plus a claim row for the admin queue. It stays
 * hidden from guests until the RoomFinder team has visited and
 * approved it — the owner then edits prices, rooms and photos from
 * their dashboard.
 */
export function ListNewHotelForm() {
  const [name, setName] = useState("");
  const [propertyType, setPropertyType] = useState("Boutique");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [stars, setStars] = useState(4);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [facilities, setFacilities] = useState<string[]>(["Free Wi-Fi", "Parking"]);
  const [imageUrl, setImageUrl] = useState("");
  const [claimantName, setClaimantName] = useState("");
  const [phone, setPhone] = useState("");
  const [proof, setProof] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [createdSlug, setCreatedSlug] = useState("");

  function toggleFacility(facility: string) {
    setFacilities((current) =>
      current.includes(facility)
        ? current.filter((f) => f !== facility)
        : [...current, facility]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await api<{ propertySlug: string }>("/api/claims", {
        method: "POST",
        body: {
          kind: "new",
          claimantName,
          claimantPhone: phone,
          proofText: proof,
          proofUrl,
          hotel: {
            name,
            propertyType,
            area,
            address,
            stars,
            pricePerNight: Number(price),
            description,
            facilities,
            image: imageUrl,
          },
        },
      });
      setCreatedSlug(result.propertySlug);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not list the hotel.");
    } finally {
      setBusy(false);
    }
  }

  if (createdSlug) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
        <p className="flex items-center gap-2 text-base font-bold text-emerald-800">
          <CheckCircle2 className="h-5 w-5" aria-hidden />
          {name} has been listed for review
        </p>
        <p className="mt-2 text-sm leading-relaxed text-emerald-800/80">
          Your hotel is saved and waiting in the verification queue. Our team
          will check your proof, visit the hotel and meet you in person.
          Once they confirm it, the hotel goes live for guests and you can
          edit its prices, rooms and photos from your dashboard.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/partner"
            className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
          >
            Go to my properties
          </Link>
          <button
            type="button"
            onClick={() => {
              setCreatedSlug("");
              setName("");
              setArea("");
              setAddress("");
              setPrice("");
              setDescription("");
              setImageUrl("");
              setProof("");
              setProofUrl("");
            }}
            className="rounded-full border-2 border-navy-900 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            List another hotel
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <section className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-base font-bold text-navy-900">The hotel</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="new-name" className={labelCls}>
              Hotel name
            </label>
            <input
              id="new-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. De Phantom Continental Hotel"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="new-type" className={labelCls}>
              Property type
            </label>
            <select
              id="new-type"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className={inputCls}
            >
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type === "Apartment" ? "Apartment" : `${type} hotel`}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="new-area" className={labelCls}>
              Area
            </label>
            <input
              id="new-area"
              type="text"
              list="new-area-list"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. Lekki"
              className={inputCls}
            />
            <datalist id="new-area-list">
              {lagosAreas.map((a) => (
                <option key={a} value={a} />
              ))}
            </datalist>
          </div>
          <div>
            <label htmlFor="new-stars" className={labelCls}>
              Stars
            </label>
            <select
              id="new-stars"
              value={stars}
              onChange={(e) => setStars(Number(e.target.value))}
              className={inputCls}
            >
              {[1, 2, 3, 4, 5].map((s) => (
                <option key={s} value={s}>
                  {s} star{s > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="new-address" className={labelCls}>
              Address
            </label>
            <input
              id="new-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Plot 20, Alternative Route, Off Chevron Drive, Lekki"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="new-price" className={labelCls}>
              Price per night (₦)
            </label>
            <input
              id="new-price"
              type="number"
              min={1}
              step={1000}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 85000"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="new-image" className={labelCls}>
              Cover photo URL (optional)
            </label>
            <input
              id="new-image"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://…"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="new-description" className={labelCls}>
              Short description
            </label>
            <textarea
              id="new-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="A line or two about the hotel for guests."
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-4">
          <span className={labelCls}>Facilities</span>
          <div className="flex flex-wrap gap-2">
            {COMMON_FACILITIES.map((facility) => {
              const active = facilities.includes(facility);
              return (
                <button
                  key={facility}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleFacility(facility)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
                    active
                      ? "border-royal-600 bg-royal-600 text-white"
                      : "border-mist-300 bg-white text-slate-600 hover:border-royal-600 hover:text-royal-600"
                  )}
                >
                  {facility}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-base font-bold text-navy-900">Your details &amp; proof</h2>
        <p className="mt-1 text-sm text-slate-500">
          Our team will visit the hotel and meet you in person before it goes
          live. The proof helps them confirm you are the owner.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="new-claimant" className={labelCls}>
              Your full name
            </label>
            <input
              id="new-claimant"
              type="text"
              value={claimantName}
              onChange={(e) => setClaimantName(e.target.value)}
              placeholder="e.g. Adaeze Okafor"
              className={inputCls}
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="new-phone" className={labelCls}>
              Phone number
            </label>
            <input
              id="new-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 0803 123 4567"
              className={inputCls}
              autoComplete="tel"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="new-proof" className={labelCls}>
              Proof — one document linking you to the hotel
            </label>
            <input
              id="new-proof"
              type="text"
              value={proof}
              onChange={(e) => setProof(e.target.value)}
              placeholder="e.g. CAC certificate, RC 1234567 — or a utility bill in my name"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="new-proof-url" className={labelCls}>
              Link to the document (optional)
            </label>
            <input
              id="new-proof-url"
              type="url"
              value={proofUrl}
              onChange={(e) => setProofUrl(e.target.value)}
              placeholder="https://…"
              className={inputCls}
            />
          </div>
        </div>
      </section>

      {error && (
        <p className={errorCls} role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {busy ? "Listing…" : "List hotel for review"}
      </button>
      <p className="text-xs leading-relaxed text-slate-500">
        Listing is free. Your hotel stays hidden from guests until our team
        has visited and approved it.
      </p>
    </form>
  );
}
