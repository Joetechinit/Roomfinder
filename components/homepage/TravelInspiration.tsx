import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/blog/ArticleCard";

export function TravelInspiration() {
  return (
    <section
      className="bg-mist-50 py-16 sm:py-20"
      aria-labelledby="travel-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
              Travel inspiration
            </p>
            <h2
              id="travel-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
            >
              Guides from the road
            </h2>
            <p className="mt-2 max-w-xl text-slate-600">
              City guides, budget tips and weekend ideas from the RoomFinder
              travel team.
            </p>
          </div>
          <Link
            href="/travel-guide"
            className="flex items-center gap-1.5 rounded-full border border-mist-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
          >
            Visit the travel guide
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </div>
    </section>
  );
}
