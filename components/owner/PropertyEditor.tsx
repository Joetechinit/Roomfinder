"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BedDouble, CheckCircle2, ImagePlus, Star, Trash2, Upload } from "lucide-react";
import type { Hotel, PayoutDetails, PropertyPhoto, Room } from "@/types";
import { api, apiForm } from "@/components/owner/session";
import { StatusPill } from "@/components/claims/StatusPill";
import { VerifiedBadge } from "@/components/claims/VerifiedBadge";
import {
  EmptyState,
  errorCls,
  inputCls,
  labelCls,
} from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";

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

interface PropertyData {
  property: Hotel & { propertyId: string };
  photos: PropertyPhoto[];
  rooms: Room[];
  payout: PayoutDetails | null;
}

/**
 * Manage one property: edit its details, rooms and policies; add,
 * cover and delete its carousel photos; set its payout bank details.
 * Only the owning owner (or an admin) ever reaches this page — the
 * API route enforces it again server-side.
 */
export function PropertyEditor({ slug }: { slug: string }) {
  const [data, setData] = useState<PropertyData | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Details form state, seeded from the loaded property.
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [stars, setStars] = useState(4);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [policies, setPolicies] = useState("");
  const [facilities, setFacilities] = useState<string[]>([]);
  const [detailsError, setDetailsError] = useState("");
  const [detailsBusy, setDetailsBusy] = useState(false);

  // Claim fields — only for an unclaimed property: saving the
  // details submits the claim at the same time.
  const [claimantName, setClaimantName] = useState("");
  const [claimantPhone, setClaimantPhone] = useState("");
  const [claimantEmail, setClaimantEmail] = useState("");
  const [claimantRole, setClaimantRole] = useState("");
  const [cacNumber, setCacNumber] = useState("");
  const [hotelContact, setHotelContact] = useState("");
  const [proofText, setProofText] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [proofFileName, setProofFileName] = useState("");
  const [proofFilePath, setProofFilePath] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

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

  // Rooms.
  const [roomPrices, setRoomPrices] = useState<Record<string, string>>({});
  const [roomBusy, setRoomBusy] = useState<string | null>(null);
  const [roomError, setRoomError] = useState("");

  // Photos.
  const [photoUrl, setPhotoUrl] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement | null>(null);

  // Payout.
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [payoutError, setPayoutError] = useState("");
  const [payoutBusy, setPayoutBusy] = useState(false);
  const [payoutSaved, setPayoutSaved] = useState(false);

  async function load() {
    try {
      const loaded = await api<PropertyData>(
        `/api/properties?slug=${encodeURIComponent(slug)}`
      );
      setData(loaded);
      const p = loaded.property;
      setName(p.name);
      setArea(p.area);
      setAddress(p.address ?? "");
      setStars(p.stars);
      setPrice(String(p.pricePerNight));
      setDescription(p.description);
      setPolicies(p.policies ?? "");
      setFacilities(p.facilities);
      setRoomPrices(
        Object.fromEntries(loaded.rooms.map((r) => [r.id, String(r.pricePerNight)]))
      );
      if (loaded.payout) {
        setBankName(loaded.payout.bankName);
        setAccountNumber(loaded.payout.accountNumber);
        setAccountName(loaded.payout.accountName);
        setPayoutSaved(true);
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not load the property.");
    }
  }

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      if (cancelled) return;
      await load();
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  function toggleFacility(facility: string) {
    setFacilities((current) =>
      current.includes(facility)
        ? current.filter((f) => f !== facility)
        : [...current, facility]
    );
  }

  async function saveDetails(e: React.FormEvent) {
    e.preventDefault();
    setDetailsError("");
    setNotice("");
    setDetailsBusy(true);
    try {
      // On an unclaimed property, saving submits the claim: the
      // claim fields travel with the details.
      const isClaim = data?.property.verificationStatus === "unclaimed";
      const result = await api<{ ok: boolean; claimed?: boolean; hotelId?: string | null }>("/api/properties", {
        method: "PATCH",
        body: {
          slug,
          name,
          area,
          address,
          stars,
          pricePerNight: Number(price),
          description,
          policies,
          facilities,
          ...(isClaim
            ? {
                claimantName,
                claimantPhone,
                claimantEmail,
                claimantRole,
                cacNumber,
                hotelContact,
                proofText,
                proofUrl,
                proofFilePath,
              }
            : {}),
        },
      });
      setNotice(
        result.claimed
          ? `Claim submitted — the RoomFinder team will visit and verify your hotel, then it goes live for guests.${result.hotelId ? ` Your hotel ID is ${result.hotelId}.` : ""}`
          : "Details saved."
      );
      await load();
    } catch (e: unknown) {
      setDetailsError(e instanceof Error ? e.message : "Could not save the details.");
    } finally {
      setDetailsBusy(false);
    }
  }

  async function saveRoomPrice(room: Room) {
    setRoomError("");
    setRoomBusy(room.id);
    try {
      await api("/api/rooms", {
        method: "PATCH",
        body: { id: room.id, pricePerNight: Number(roomPrices[room.id]) },
      });
      setNotice(`Price saved for ${room.name}.`);
    } catch (e: unknown) {
      setRoomError(e instanceof Error ? e.message : "Could not save the room price.");
    } finally {
      setRoomBusy(null);
    }
  }

  async function addPhotoByUrl(e: React.FormEvent) {
    e.preventDefault();
    setPhotoError("");
    setPhotoBusy(true);
    try {
      await api("/api/property-photos", {
        method: "POST",
        body: { slug, url: photoUrl },
      });
      setPhotoUrl("");
      setNotice("Photo added.");
      await load();
    } catch (e: unknown) {
      setPhotoError(e instanceof Error ? e.message : "Could not add the photo.");
    } finally {
      setPhotoBusy(false);
    }
  }

  async function uploadPhoto(file: File) {
    setPhotoError("");
    setPhotoBusy(true);
    try {
      const form = new FormData();
      form.append("slug", slug);
      form.append("file", file);
      await apiForm("/api/property-photos", form);
      setNotice("Photo uploaded.");
      await load();
    } catch (e: unknown) {
      setPhotoError(e instanceof Error ? e.message : "Could not upload the photo.");
    } finally {
      setPhotoBusy(false);
    }
  }

  async function setCover(photo: PropertyPhoto) {
    setPhotoError("");
    try {
      await api("/api/property-photos", {
        method: "PATCH",
        body: { id: photo.id, slug, isPrimary: true },
      });
      setNotice("Cover photo updated.");
      await load();
    } catch (e: unknown) {
      setPhotoError(e instanceof Error ? e.message : "Could not set the cover photo.");
    }
  }

  async function deletePhoto(photo: PropertyPhoto) {
    setPhotoError("");
    try {
      await api(
        `/api/property-photos?id=${encodeURIComponent(photo.id)}&slug=${encodeURIComponent(slug)}`,
        { method: "DELETE" }
      );
      setNotice("Photo deleted.");
      await load();
    } catch (e: unknown) {
      setPhotoError(e instanceof Error ? e.message : "Could not delete the photo.");
    }
  }

  async function savePayout(e: React.FormEvent) {
    e.preventDefault();
    setPayoutError("");
    setPayoutBusy(true);
    try {
      await api("/api/payout-details", {
        method: "POST",
        body: { slug, bankName, accountNumber, accountName },
      });
      setPayoutSaved(true);
      setNotice("Payout details saved. Only you and the RoomFinder admin can see them.");
    } catch (e: unknown) {
      setPayoutError(e instanceof Error ? e.message : "Could not save the payout details.");
    } finally {
      setPayoutBusy(false);
    }
  }

  if (error) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-mist-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-medium text-red-600" role="alert">
            {error}
          </p>
          <Link
            href="/partner"
            className="mt-4 inline-block rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white"
          >
            Back to my properties
          </Link>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="animate-pulse rounded-3xl border border-mist-200 bg-white p-6 shadow-sm">
          <div className="h-6 w-72 max-w-full rounded-full bg-mist-100" />
          <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-mist-100" />
        </div>
      </main>
    );
  }

  const property = data.property;

  return (
    <main className="min-h-screen bg-mist-50">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 sm:px-6">
        <Link
          href="/partner"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-royal-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to my properties
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            {property.name}
          </h1>
          <StatusPill status={property.verificationStatus ?? "unclaimed"} />
          {property.verificationStatus === "verified" && <VerifiedBadge />}
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {property.area}, {property.city} · {property.type}
        </p>

        {notice && (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700" role="status">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
            {notice}
          </p>
        )}

        {/* Details */}
        <form
          onSubmit={saveDetails}
          className="mt-6 rounded-3xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6"
          noValidate
        >
          <h2 className="text-lg font-bold text-navy-900">Property details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="edit-name" className={labelCls}>
                Hotel name
              </label>
              <input id="edit-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label htmlFor="edit-area" className={labelCls}>
                Area
              </label>
              <input id="edit-area" type="text" value={area} onChange={(e) => setArea(e.target.value)} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="edit-address" className={labelCls}>
                Address
              </label>
              <input id="edit-address" type="text" value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label htmlFor="edit-stars" className={labelCls}>
                Stars
              </label>
              <select id="edit-stars" value={stars} onChange={(e) => setStars(Number(e.target.value))} className={inputCls}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <option key={s} value={s}>
                    {s} star{s > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="edit-price" className={labelCls}>
                Price per night (₦)
              </label>
              <input id="edit-price" type="number" min={1} step={1000} value={price} onChange={(e) => setPrice(e.target.value)} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="edit-description" className={labelCls}>
                Description
              </label>
              <textarea id="edit-description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="edit-policies" className={labelCls}>
                House policies
              </label>
              <textarea
                id="edit-policies"
                value={policies}
                onChange={(e) => setPolicies(e.target.value)}
                rows={3}
                placeholder="Check-in from 2:00 PM, check-out until 12:00 PM. Free cancellation until 48 hours before check-in."
                className={inputCls}
              />
              <p className="mt-1 text-xs text-slate-500">
                Shown on your hotel page. Leave it empty to use the site-wide defaults.
              </p>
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
          {detailsError && (
            <p className={cn(errorCls, "mt-3")} role="alert">
              {detailsError}
            </p>
          )}
          {/* Claim by editing — an unclaimed hotel is claimed by
              saving its details with these fields. */}
          {property.verificationStatus === "unclaimed" && (
            <div className="mt-5 rounded-2xl border border-gold-500/50 bg-gold-50 p-4">
              <h3 className="text-sm font-bold text-navy-900">
                Claim this hotel
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                This hotel is not claimed yet. Check the details above,
                add your contact and proof, and save — that submits your
                claim. Our team visits and verifies the hotel in person
                before guests can book it.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="claim-name" className={labelCls}>
                    Your full name *
                  </label>
                  <input id="claim-name" type="text" value={claimantName} onChange={(e) => setClaimantName(e.target.value)} placeholder="e.g. Adaeze Okafor" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="claim-phone" className={labelCls}>
                    Your phone number *
                  </label>
                  <input id="claim-phone" type="tel" value={claimantPhone} onChange={(e) => setClaimantPhone(e.target.value)} placeholder="e.g. 0803 123 4567" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="claim-email" className={labelCls}>
                    Your email address *
                  </label>
                  <input id="claim-email" type="email" value={claimantEmail} onChange={(e) => setClaimantEmail(e.target.value)} placeholder="you@example.com" className={inputCls} autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="claim-role" className={labelCls}>
                    Your role at the hotel *
                  </label>
                  <select id="claim-role" value={claimantRole} onChange={(e) => setClaimantRole(e.target.value)} className={inputCls}>
                    <option value="">Choose your role…</option>
                    {["Owner", "General Manager", "Front Office Manager", "Marketing Manager", "Other"].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="claim-cac" className={labelCls}>
                    CAC / business registration number *
                  </label>
                  <input id="claim-cac" type="text" value={cacNumber} onChange={(e) => setCacNumber(e.target.value)} placeholder="e.g. RC 1234567" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="claim-hotel-contact" className={labelCls}>
                    Hotel&apos;s official contact *
                  </label>
                  <input id="claim-hotel-contact" type="text" value={hotelContact} onChange={(e) => setHotelContact(e.target.value)} placeholder="e.g. 0803 000 0000 or info@hotel.com" className={inputCls} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="claim-proof" className={labelCls}>
                    How are you connected to this hotel? *
                  </label>
                  <textarea
                    id="claim-proof"
                    value={proofText}
                    onChange={(e) => setProofText(e.target.value)}
                    rows={2}
                    placeholder="e.g. I am the owner — the hotel is registered in my name."
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <span className={labelCls}>
                    The proof document — upload it, or paste a link *
                  </span>
                  <label
                    htmlFor="claim-proof-file"
                    className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-mist-300 bg-mist-50 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-royal-600 hover:text-royal-600"
                  >
                    <Upload className="h-4 w-4 shrink-0" aria-hidden />
                    {uploading
                      ? "Uploading…"
                      : proofFileName
                        ? `Uploaded: ${proofFileName}`
                        : "Upload a PDF, JPG or PNG (max 5 MB)"}
                    <input
                      id="claim-proof-file"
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
                  <label htmlFor="claim-proof-url" className={labelCls}>
                    Proof document link
                  </label>
                  <input
                    id="claim-proof-url"
                    type="url"
                    value={proofUrl}
                    onChange={(e) => setProofUrl(e.target.value)}
                    placeholder="Link to a CAC document, bill or letter — https://…"
                    className={inputCls}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Upload the file above, or paste a link to it — one of the two is required.
                  </p>
                </div>
              </div>
            </div>
          )}
          <button
            type="submit"
            disabled={detailsBusy}
            className="mt-5 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {detailsBusy
              ? "Saving…"
              : property.verificationStatus === "unclaimed"
                ? "Save and submit for verification"
                : "Save details"}
          </button>
        </form>

        {/* Rooms */}
        <section className="mt-6 rounded-3xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-navy-900">Rooms &amp; prices</h2>
          <p className="mt-1 text-sm text-slate-500">
            Change a room&apos;s nightly price — the hotel page and booking
            totals update at once.
          </p>
          {data.rooms.length === 0 ? (
            <div className="mt-4">
              <EmptyState icon={BedDouble} title="No rooms yet" body="Rooms are added when the hotel is listed. Contact the admin if yours are missing." />
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {data.rooms.map((room) => (
                <li key={room.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-mist-200 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-navy-900">{room.name}</p>
                    <p className="text-xs text-slate-500">
                      Sleeps {room.capacity} · {room.bedType} · {room.sizeSqm} m²
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    ₦
                    <input
                      type="number"
                      min={1}
                      step={1000}
                      value={roomPrices[room.id] ?? room.pricePerNight}
                      onChange={(e) =>
                        setRoomPrices((current) => ({ ...current, [room.id]: e.target.value }))
                      }
                      className="w-32 rounded-xl border border-mist-300 px-3 py-2 text-sm font-bold text-navy-900 outline-none focus:border-royal-600"
                      aria-label={`Price per night for ${room.name}`}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => void saveRoomPrice(room)}
                    disabled={roomBusy === room.id}
                    className="rounded-full bg-navy-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-royal-600 disabled:opacity-60"
                  >
                    {roomBusy === room.id ? "Saving…" : "Save price"}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {roomError && (
            <p className={cn(errorCls, "mt-3")} role="alert">
              {roomError}
            </p>
          )}
        </section>

        {/* Photos */}
        <section className="mt-6 rounded-3xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-navy-900">Photos</h2>
          <p className="mt-1 text-sm text-slate-500">
            Your hotel&apos;s carousel — the first photo is the cover. Add
            as many as you like; guests see them in order.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void uploadPhoto(file);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              disabled={photoBusy}
              className="flex items-center gap-2 rounded-full bg-royal-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:opacity-60"
            >
              <ImagePlus className="h-4 w-4" aria-hidden />
              {photoBusy ? "Uploading…" : "Upload a photo"}
            </button>
          </div>
          <form onSubmit={addPhotoByUrl} className="mt-3 flex flex-wrap gap-3" noValidate>
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="Or paste a photo URL — https://…"
              className={cn(inputCls, "min-w-0 flex-1")}
              aria-label="Photo URL"
            />
            <button
              type="submit"
              disabled={photoBusy || !photoUrl.trim()}
              className="rounded-full border-2 border-navy-900 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white disabled:opacity-60"
            >
              Add by URL
            </button>
          </form>
          {photoError && (
            <p className={cn(errorCls, "mt-3")} role="alert">
              {photoError}
            </p>
          )}
          {data.photos.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                icon={ImagePlus}
                title="No photos yet"
                body="Upload photos of your hotel — the cover photo is what guests see first in search."
              />
            </div>
          ) : (
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {data.photos.map((photo) => (
                <li key={photo.id} className="relative overflow-hidden rounded-2xl border border-mist-200">
                  <div className="relative h-32">
                    <Image src={photo.url} alt="" fill sizes="33vw" className="object-cover" />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2">
                    {photo.isPrimary ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-gold-700">
                        <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" aria-hidden />
                        Cover
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void setCover(photo)}
                        className="text-xs font-bold text-royal-600 hover:underline"
                      >
                        Make cover
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void deletePhoto(photo)}
                      aria-label="Delete photo"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-600 transition-colors hover:bg-red-100"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Payout */}
        <form
          onSubmit={savePayout}
          className="mt-6 rounded-3xl border border-mist-200 bg-white p-5 shadow-sm sm:p-6"
          noValidate
        >
          <h2 className="text-lg font-bold text-navy-900">Payout details</h2>
          <p className="mt-1 text-sm text-slate-500">
            Where RoomFinder sends your payouts. Only you and the RoomFinder
            admin can see these — guests never do.
          </p>
          {payoutSaved && (
            <p className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Payout details saved.
            </p>
          )}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="payout-bank" className={labelCls}>
                Bank name
              </label>
              <input id="payout-bank" type="text" value={bankName} onChange={(e) => setBankName(e.target.value)} placeholder="e.g. GTBank" className={inputCls} />
            </div>
            <div>
              <label htmlFor="payout-account" className={labelCls}>
                Account number
              </label>
              <input
                id="payout-account"
                type="text"
                inputMode="numeric"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="10-digit account number"
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="payout-name" className={labelCls}>
                Account name
              </label>
              <input id="payout-name" type="text" value={accountName} onChange={(e) => setAccountName(e.target.value)} placeholder="Name on the account" className={inputCls} />
            </div>
          </div>
          {payoutError && (
            <p className={cn(errorCls, "mt-3")} role="alert">
              {payoutError}
            </p>
          )}
          <button
            type="submit"
            disabled={payoutBusy}
            className="mt-5 rounded-full bg-royal-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {payoutBusy ? "Saving…" : "Save payout details"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          {property.verificationStatus === "verified" ? (
            <>
              Your hotel is live for guests.{" "}
              <Link href={`/hotels/${property.slug}`} className="font-bold text-royal-600 hover:underline">
                View the hotel page
              </Link>
            </>
          ) : (
            "Your hotel is not visible to guests yet — it goes live once the RoomFinder team verifies it."
          )}
        </p>
      </div>
    </main>
  );
}
