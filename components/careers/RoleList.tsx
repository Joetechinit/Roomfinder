"use client";

import { useState } from "react";
import { Briefcase, ChevronDown, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface Role {
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  points: string[];
}

const ROLES: Role[] = [
  {
    title: "Frontend Engineer (Next.js)",
    team: "Engineering",
    location: "Lagos · Hybrid",
    type: "Full-time",
    summary:
      "Own the RoomFinder web experience — search, hotel pages and booking flow — in TypeScript, Next.js and Tailwind.",
    points: [
      "Build and polish customer-facing pages with a strong eye for detail",
      "Work with designers on the booking experience and design system",
      "Keep the site fast: Core Web Vitals are part of the job",
    ],
  },
  {
    title: "Customer Experience Lead",
    team: "Support",
    location: "Lagos · On-site",
    type: "Full-time",
    summary:
      "Lead the team that answers travellers and hotels — set the tone for support that feels human, fast and fair.",
    points: [
      "Own the help centre, FAQs and support playbooks",
      "Handle escalations for bookings, refunds and hotel issues",
      "Turn support conversations into product improvements",
    ],
  },
  {
    title: "Hotel Partnerships Manager",
    team: "Supply",
    location: "Abuja · Field-based",
    type: "Full-time",
    summary:
      "Bring the best hotels in the FCT and the North onto RoomFinder, and help them succeed on the platform.",
    points: [
      "Sign and onboard hotels, from boutique lodges to big brands",
      "Train owners on pricing, photos and availability",
      "Grow supply in new cities as we expand",
    ],
  },
  {
    title: "Travel Content Writer",
    team: "Content",
    location: "Remote · Nigeria",
    type: "Part-time",
    summary:
      "Write the travel guides travellers actually read — honest hotel picks, neighbourhood guides and weekend ideas.",
    points: [
      "Research and write city and hotel guides",
      "Visit hotels and verify the details first-hand",
      "Keep every guide accurate, current and genuinely useful",
    ],
  },
];

export function RoleList() {
  const [openTitle, setOpenTitle] = useState<string | null>(ROLES[0].title);

  return (
    <div className="space-y-4">
      {ROLES.map((role) => {
        const open = openTitle === role.title;
        return (
          <article
            key={role.title}
            className={cn(
              "overflow-hidden rounded-2xl border bg-white transition-colors",
              open ? "border-royal-600 shadow-sm" : "border-mist-200"
            )}
          >
            <button
              type="button"
              onClick={() => setOpenTitle(open ? null : role.title)}
              aria-expanded={open}
              className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-5 text-left sm:px-6"
            >
              <span>
                <span className="text-xs font-bold uppercase tracking-wider text-royal-600">
                  {role.team}
                </span>
                <span className="mt-1 block text-lg font-bold text-navy-900">
                  {role.title}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" aria-hidden />
                    {role.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" aria-hidden />
                    {role.type}
                  </span>
                </span>
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-slate-500 transition-transform",
                  open && "rotate-180 text-royal-600"
                )}
                aria-hidden
              />
            </button>
            {open && (
              <div className="border-t border-mist-200 px-5 py-5 sm:px-6">
                <p className="leading-relaxed text-slate-700">{role.summary}</p>
                <ul className="mt-4 space-y-2">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-xl bg-mist-50 px-4 py-3 text-sm leading-relaxed text-slate-600">
                  Applications are not being collected yet — these are
                  demonstration listings showing the kinds of roles RoomFinder
                  will hire for as it grows.
                </p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
