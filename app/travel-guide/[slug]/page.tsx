import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, getPopularArticles } from "@/data/articles";
import { ArticleView } from "@/components/blog/ArticleView";

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Guide not found — RoomFinder" };
  }
  return {
    title: `${article.title} | RoomFinder Travel Guide`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = articles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => {
      const aScore = (a.category === article.category ? 2 : 0) + a.views / 10000;
      const bScore = (b.category === article.category ? 2 : 0) + b.views / 10000;
      return bScore - aScore;
    })
    .slice(0, 3);

  const popular = getPopularArticles(articles, 4, article.slug);

  return (
    <main className="min-h-screen bg-white">
      <ArticleView article={article} related={related} popular={popular} />
    </main>
  );
}
