import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { articles } from "@/data/articles";
import { GuideExplorer } from "@/components/blog/GuideExplorer";

export const metadata: Metadata = {
  title: "Travel Guide — RoomFinder",
  description:
    "City guides, budget tips and weekend escapes across Nigeria, from the RoomFinder travel team.",
};

export default function TravelGuidePage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="bg-navy-900 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            <Compass className="h-4 w-4" aria-hidden />
            RoomFinder Travel Guide
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Travel well in Nigeria
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/75">
            City guides, budget tips and weekend ideas from the RoomFinder
            travel team — written to help you book smarter and travel better.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <GuideExplorer articles={articles} />
        <p className="mt-12 border-t border-mist-200 pt-6 text-center text-xs leading-relaxed text-slate-400">
          Demonstration content: guides are written by the RoomFinder travel
          team as general travel advice. Hotel prices and property counts
          shown on this site are illustrative demo data, not real inventory.
        </p>
      </div>
    </main>
  );
}
