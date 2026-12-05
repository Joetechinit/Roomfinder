"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * ANNOUNCEMENT BAR — edit the three lines below to change what the
 * slim strip directly under the header on every page says. Each item
 * is one announcement: `text` is the line shown, `href` is where it
 * links. The bar rotates through them, one every 5 seconds, and
 * pauses while the mouse hovers over it. There is no dismiss button.
 *
 * The gold "NEW" pill is part of the bar itself (shown on every
 * rotation), so the texts below do not carry a "NEW:" prefix.
 */
const ANNOUNCEMENTS: { text: string; href: string }[] = [
  {
    text: "Lagos hotels now listed — from Victoria Island to Lekki, with more added daily",
    href: "/hotels",
  },
  {
    text: "Own a hotel in Lagos? Claim your listing free and start taking bookings",
    href: "/partner/list",
  },
  {
    text: "Now on RoomFinder: De Phantom Continental Hotels, Chevron & Ikate",
    href: "/hotels/de-phantom-continental-hotel-chevron",
  },
];

const ROTATE_MS = 5000;

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % ANNOUNCEMENTS.length),
      ROTATE_MS
    );
    return () => clearInterval(id);
  }, [paused]);

  const current = ANNOUNCEMENTS[index];

  return (
    <div
      className="bg-navy-900 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-live="polite"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center sm:px-6">
        <span className="shrink-0 rounded-full bg-gold-500 px-2 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wide text-navy-950">
          New
        </span>
        <Link
          key={index}
          href={current.href}
          className="min-w-0 truncate text-xs font-medium text-white/90 transition-colors hover:text-white sm:text-sm"
        >
          {current.text} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
