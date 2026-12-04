"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Upload } from "lucide-react";
import { lagosAreas } from "@/data/hotels";
import { api, apiForm } from "@/components/owner/session";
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
 * with starter rooms, plus a claim row for the admin queue. It shows
 * in the directory as not yet bookable until the RoomFinder team has
 * visited and approved it — the owner then edits prices, rooms and
 * photos from their dashboard.
 */
const ROLES = [
  "Owner",
  "General Manager",
  "Front Office Manager",
  "Marketing Manager",
  "Other",
];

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
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [cacNumber, setCacNumber] = useState("");
  const [hotelContact, setHotelContact] = useState("");
  const [proof, setProof] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [proofFileName, setProofFileName] = useState("");
  const [proofFilePath, setProofFilePath] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<{ slug: string; hotelId: string | null } | null>(null);

  function toggleFacility(facility: string) {
    setFacilities((current) =>
      current.includes(facility)
        ? current.filter((f) => f !== facility)
        : [...current, facility]
    );
  }

  async function handleProofFile(file: File | null) {
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const result = await apiForm<{ path: string }>("/api/claim-proof", form);
      setProofFilePath(result.path);
      setProofFileName(file.name);
    } catch (e: unknown) {
      setUploadError(
        e instanceof Error
          ? e.message
          : "Could not upload the file — paste a link to the document instead."
      );
      setProofFilePath("");
      setProofFileName("");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await api<{ propertySlug: string; hotelId?: string | null }>("/api/claims", {
        method: "POST",
        body: {
          kind: "new",
          claimantName,
          claimantPhone: phone,
          claimantEmail: email,
          claimantRole: role,
          cacNumber,
          hotelContact,
          proofText: proof,
          proofUrl,
          proofFilePath,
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
      setCreated({ slug: result.propertySlug, hotelId: result.hotelId ?? null });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not list the hotel.");
    } finally {
      setBusy(false);
    }
  }

  if (created) {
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
        {created.hotelId && (
          <p className="mt-3 rounded-xl bg-white px-4 py-3 text-sm text-emerald-800">
            Your hotel&apos;s RoomFinder ID is{" "}
            <span className="font-mono font-bold">{created.hotelId}</span> —
            quote it when you contact us about this hotel.
          </p>
        )}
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
              setCreated(null);
              setName("");
              setArea("");
              setAddress("");
              setPrice("");
              setDescription("");
              setImageUrl("");
              setClaimantName("");
              setPhone("");
              setEmail("");
              setRole("");
              setCacNumber("");
              setHotelContact("");
              setProof("");
              setProofUrl("");
              setProofFileName("");
              setProofFilePath("");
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
              Your full name *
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
              Phone number *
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
          <div>
            <label htmlFor="new-email" className={labelCls}>
              Email address *
            </label>
            <input
              id="new-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputCls}
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="new-role" className={labelCls}>
              Your role at the hotel *
            </label>
            <select
              id="new-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={inputCls}
            >
              <option value="">Choose your role…</option>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="new-cac" className={labelCls}>
              CAC / business registration number *
            </label>
            <input
              id="new-cac"
              type="text"
              value={cacNumber}
              onChange={(e) => setCacNumber(e.target.value)}
              placeholder="e.g. RC 1234567"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="new-hotel-contact" className={labelCls}>
              Hotel&apos;s official contact *
            </label>
            <input
              id="new-hotel-contact"
              type="text"
              value={hotelContact}
              onChange={(e) => setHotelContact(e.target.value)}
              placeholder="e.g. 0803 000 0000 or info@hotel.com"
              className={inputCls}
            />
            <p className="mt-1 text-xs text-slate-500">
              The phone or email our team uses to verify the hotel with you.
            </p>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="new-proof" className={labelCls}>
              Proof — one document linking you to the hotel *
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
            <span className={labelCls}>
              The document itself — upload it, or paste a link *
            </span>
            <label
              htmlFor="new-proof-file"
              className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-mist-300 bg-mist-50 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-royal-600 hover:text-royal-600"
            >
              <Upload className="h-4 w-4 shrink-0" aria-hidden />
              {uploading
                ? "Uploading…"
                : proofFileName
                  ? `Uploaded: ${proofFileName}`
                  : "Upload a PDF, JPG or PNG (max 5 MB)"}
              <input
                id="new-proof-file"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => void handleProofFile(e.target.files?.[0] ?? null)}
              />
            </label>
            {uploadError && (
              <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                {uploadError}
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="new-proof-url" className={labelCls}>
              Link to the document
            </label>
            <input
              id="new-proof-url"
              type="url"
              value={proofUrl}
              onChange={(e) => setProofUrl(e.target.value)}
              placeholder="https://…"
              className={inputCls}
            />
            <p className="mt-1 text-xs text-slate-500">
              Upload the file above, or paste a link to it — one of the two is required.
            </p>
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
        disabled={busy || uploading}
        className="w-full rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {busy ? "Listing…" : "List hotel for review"}
      </button>
      <p className="text-xs leading-relaxed text-slate-500">
        Listing is free. Your hotel shows in the directory as not yet
        bookable until our team has visited and approved it.
      </p>
    </form>
  );
}
