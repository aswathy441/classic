import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ArticleDetails from "@/components/ArticleDetails";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { articles, getArticle } from "@/lib/articles-data";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }) {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: `${a.title} | Classic Furnishing`,
    description: a.text,
  };
}

export default function ArticlePage({ params }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  return (
    <main>
      <Navbar />
      <ArticleDetails article={article} />
      <FloatingContact />
      <Footer />
    </main>
  );
}

