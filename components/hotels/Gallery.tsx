"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Gallery({ images, hotelName }: { images: string[]; hotelName: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const go = (dir: 1 | -1) =>
    setActive((i) => (i + dir + images.length) % images.length);

  // Close the lightbox with Escape and step with arrow keys
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox]);

  return (
    <div>
      {/* Main image */}
      <div className="relative h-72 overflow-hidden rounded-2xl bg-mist-100 sm:h-96">
        <Image
          src={images[active]}
          alt={`${hotelName} — photo ${active + 1} of ${images.length}`}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          priority
          className="object-cover"
        />
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-navy-900/85 px-3 py-2 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-navy-900"
        >
          <Expand className="h-4 w-4" aria-hidden />
          View all {images.length} photos
        </button>
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow transition-transform hover:scale-105"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="mt-3 grid grid-cols-4 gap-3">
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-pressed={active === i}
            className={cn(
              "relative h-16 overflow-hidden rounded-xl transition-all sm:h-20",
              active === i ? "ring-2 ring-royal-600 ring-offset-2" : "opacity-70 hover:opacity-100"
            )}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="25vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-navy-950/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${hotelName} photo gallery`}
        >
          <div className="flex items-center justify-between text-white">
            <p className="text-sm font-semibold">
              {active + 1} / {images.length} — {hotelName}
            </p>
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image
              src={images[active]}
              alt={`${hotelName} — photo ${active + 1} of ${images.length}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <div className="flex gap-2">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-colors",
                    active === i ? "bg-white" : "bg-white/40 hover:bg-white/70"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
