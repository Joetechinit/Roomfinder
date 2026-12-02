import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import type { Article } from "@/types";

/**
 * Shared article card — used by the homepage travel section, the
 * travel-guide listing and the related-articles blocks.
 */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/travel-guide/${article.slug}`}
        className="relative block h-48 overflow-hidden"
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy-900/85 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-white backdrop-blur">
          {article.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {article.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5" aria-hidden />
            {article.readTime}
          </span>
        </div>
        <h3 className="mt-2.5 text-lg font-bold leading-snug text-navy-900">
          <Link
            href={`/travel-guide/${article.slug}`}
            className="transition-colors hover:text-royal-600"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <Link
          href={`/travel-guide/${article.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-royal-600 transition-colors hover:text-royal-700"
        >
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
