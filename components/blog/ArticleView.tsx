"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Eye,
  ListTree,
  Star,
} from "lucide-react";
import type { Article } from "@/types";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { HotelCard } from "@/components/homepage/HotelCard";
import { getFeaturedHotels } from "@/data/hotels";
import { cn } from "@/lib/utils";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function TableOfContents({ article }: { article: Article }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const headings = article.body.map((s) => slugify(s.heading));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    headings.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [article]);

  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-mist-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
      <h2 className="flex items-center gap-2 text-base font-bold text-navy-900">
        <ListTree className="h-5 w-5 text-royal-600" aria-hidden />
        In this guide
      </h2>
      <ol className="mt-4 space-y-2.5">
        {article.body.map((section, i) => {
          const id = slugify(section.heading);
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                className={cn(
                  "flex gap-2.5 text-sm leading-snug transition-colors",
                  active === id
                    ? "font-bold text-royal-600"
                    : "text-slate-600 hover:text-navy-900"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold",
                    active === id ? "bg-royal-600 text-white" : "bg-mist-100 text-slate-500"
                  )}
                >
                  {i + 1}
                </span>
                {section.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function ArticleView({
  article,
  related,
  popular,
}: {
  article: Article;
  related: Article[];
  popular: Article[];
}) {
  const suggestedHotels = getFeaturedHotels(3);

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden bg-navy-900">
        <div className="relative h-[22rem] sm:h-[26rem]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-navy-950/20" />
        </div>
        <div className="relative mx-auto -mt-32 max-w-4xl px-4 pb-10 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 shadow-xl sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/travel-guide"
                className="rounded-full bg-royal-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-royal-600 transition-colors hover:bg-royal-100"
              >
                {article.category}
              </Link>
              <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gold-600">
                Travel guide
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">{article.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-mist-100 pt-5 text-sm text-slate-500">
              <span className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                  {article.author.split(" ").map((w) => w[0]).join("")}
                </span>
                <span>
                  <span className="block font-bold text-navy-900">{article.author}</span>
                  <span className="block text-xs">{article.authorRole}</span>
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" aria-hidden />
                {article.readTime}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" aria-hidden />
                {article.views.toLocaleString()} reads
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Body + TOC */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
          <aside className="order-2 lg:order-1">
            <TableOfContents article={article} />
            <div className="mt-6 rounded-2xl bg-navy-900 p-6 text-white">
              <h2 className="text-lg font-bold">Ready to book?</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Find a stay in the places this guide talks about — with free
                cancellation on most rooms.
              </p>
              <Link
                href="/hotels"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-gold-400"
              >
                Search hotels
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </aside>

          <article className="order-1 min-w-0 lg:order-2">
            {article.body.map((section) => (
              <section key={section.heading} className="scroll-mt-28">
                <h2
                  id={slugify(section.heading)}
                  className="scroll-mt-28 text-2xl font-extrabold tracking-tight text-navy-900"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-2xl border border-mist-200 bg-mist-50 p-5">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-slate-700">
                        <Star className="mt-1 h-4 w-4 shrink-0 fill-gold-500 text-gold-500" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-mist-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-base font-bold text-white">
                  {article.author.split(" ").map((w) => w[0]).join("")}
                </span>
                <div>
                  <p className="font-bold text-navy-900">{article.author}</p>
                  <p className="text-sm text-slate-500">{article.authorRole}</p>
                </div>
              </div>
              <Link
                href="/travel-guide"
                className="inline-flex items-center gap-2 rounded-full border border-mist-300 px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors hover:border-navy-900"
              >
                More guides
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-slate-400">
              Demonstration content: this guide is written by the RoomFinder
              travel team as general travel advice. Hotel prices and property
              counts shown on this site are illustrative demo data, not real
              inventory.
            </p>
          </article>
        </div>
      </div>

      {/* Suggested hotels */}
      <section className="bg-mist-50 py-14" aria-labelledby="suggested-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="suggested-heading" className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Stays to go with this guide
          </h2>
          <p className="mt-1 text-slate-600">
            Highly rated demo hotels across Nigeria — prices shown are illustrative.
          </p>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggestedHotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </div>
      </section>

      {/* Related + popular */}
      <section className="py-14" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-heading" className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              Keep reading
            </h2>
            <Link
              href="/travel-guide"
              className="flex items-center gap-1.5 rounded-full border border-mist-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
            >
              All guides
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
            {popular.slice(0, Math.max(0, 3 - related.length)).map((a) => (
              <ArticleCard key={`pop-${a.id}`} article={a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
