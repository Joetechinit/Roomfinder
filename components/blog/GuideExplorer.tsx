"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Eye,
  Newspaper,
  Search,
  TrendingUp,
} from "lucide-react";
import type { Article } from "@/types";
import { getPopularArticles } from "@/data/articles";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { cn } from "@/lib/utils";

function formatViews(views: number): string {
  return views >= 1000 ? `${(views / 1000).toFixed(1)}k reads` : `${views} reads`;
}

function PopularList({ articles, heading }: { articles: Article[]; heading: string }) {
  return (
    <div className="rounded-2xl border border-mist-200 bg-white p-6 shadow-sm">
      <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
        <TrendingUp className="h-5 w-5 text-royal-600" aria-hidden />
        {heading}
      </h2>
      <ol className="mt-5 space-y-5">
        {articles.map((a, i) => (
          <li key={a.id} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-royal-50 text-base font-extrabold text-royal-600">
              {i + 1}
            </span>
            <div>
              <Link
                href={`/travel-guide/${a.slug}`}
                className="text-[0.95rem] font-bold leading-snug text-navy-900 transition-colors hover:text-royal-600"
              >
                {a.title}
              </Link>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
                <span className="font-semibold text-royal-600">{a.category}</span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" aria-hidden />
                  {formatViews(a.views)}
                </span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function GuideExplorer({ articles }: { articles: Article[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const featured = useMemo(
    () => [...articles].sort((a, b) => b.views - a.views)[0],
    [articles]
  );

  const popular = useMemo(() => getPopularArticles(articles, 4), [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const inCategory = category === "All" || a.category === category;
      const inQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [articles, category, query]);

  return (
    <div>
      {/* Featured article */}
      <section aria-labelledby="featured-heading">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-royal-600">
          <Newspaper className="h-4 w-4" aria-hidden />
          Featured guide
        </p>
        <article className="group mt-4 grid overflow-hidden rounded-3xl border border-mist-200 bg-white shadow-sm transition-shadow hover:shadow-xl lg:grid-cols-2">
          <Link
            href={`/travel-guide/${featured.slug}`}
            className="relative block min-h-64 overflow-hidden bg-mist-100 lg:min-h-full"
          >
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-navy-950">
              Featured
            </span>
          </Link>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-widest text-royal-600">
              {featured.category}
            </span>
            <h2
              id="featured-heading"
              className="mt-3 text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl"
            >
              <Link
                href={`/travel-guide/${featured.slug}`}
                className="transition-colors hover:text-royal-600"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">{featured.excerpt}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                  {featured.author.split(" ").map((w) => w[0]).join("")}
                </span>
                <span className="font-semibold text-navy-900">{featured.author}</span>
              </span>
              <span className="flex items-center gap-1">
                <CalendarDays className="h-4 w-4" aria-hidden />
                {featured.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock3 className="h-4 w-4" aria-hidden />
                {featured.readTime}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-4 w-4" aria-hidden />
                {formatViews(featured.views)}
              </span>
            </div>
            <div className="mt-6">
              <Link
                href={`/travel-guide/${featured.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-royal-600"
              >
                Read the guide
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </article>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          {/* Search + category filter */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full max-w-md">
              <span className="sr-only">Search guides</span>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides, cities, tips…"
                className="w-full rounded-full border border-mist-300 bg-white py-3 pl-11 pr-4 text-sm text-navy-900 outline-none transition-shadow placeholder:text-slate-400 focus:border-royal-600 focus:ring-2 focus:ring-royal-100"
              />
            </label>
            <p className="text-sm font-medium text-slate-500" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "guide" : "guides"}
            </p>
          </div>

          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  category === c
                    ? "bg-navy-900 text-white"
                    : "border border-mist-300 bg-white text-slate-700 hover:border-navy-900 hover:text-navy-900"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Listing */}
          {filtered.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {filtered.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-mist-300 bg-white p-10 text-center">
              <Search className="mx-auto h-10 w-10 text-slate-300" aria-hidden />
              <h2 className="mt-4 text-lg font-bold text-navy-900">No guides match that search</h2>
              <p className="mt-1 text-sm text-slate-600">
                Try a different word, or clear the filters to see every guide.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-5 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-royal-600"
              >
                Clear search and filters
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <PopularList articles={popular} heading="Most popular" />
          <div className="rounded-2xl bg-navy-900 p-6 text-white">
            <h2 className="text-lg font-bold">Planning a trip?</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Compare hotels across Lagos — honest prices in naira, real
              guest ratings, and free cancellation on most stays.
            </p>
            <Link
              href="/hotels"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
            >
              Find hotels
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="rounded-2xl border border-mist-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy-900">Browse by destination</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "Lekki", slug: "lekki" },
                { label: "Victoria Island", slug: "victoria-island" },
                { label: "Ikoyi", slug: "ikoyi" },
                { label: "Ikeja", slug: "ikeja" },
                { label: "Ajah", slug: "ajah" },
                { label: "Surulere", slug: "surulere" },
                { label: "Yaba", slug: "yaba" },
                { label: "Ikorodu", slug: "ikorodu" },
              ].map((area) => (
                  <Link
                    key={area.slug}
                    href={`/destinations/${area.slug}`}
                    className="rounded-full bg-mist-100 px-3.5 py-1.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-royal-50 hover:text-royal-600"
                  >
                    {area.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
