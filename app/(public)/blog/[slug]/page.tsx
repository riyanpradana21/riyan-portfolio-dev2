import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublicPostBySlug } from "@/lib/public-data";
import { sanitizeRichHtml } from "@/lib/security";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);
  if (!post) notFound();

  const cleanHtml = sanitizeRichHtml(post.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: post.author.name },
    datePublished: post.publishedAt?.toISOString(),
  };

  return (
    <article className="max-w-3xl mx-auto px-6 pt-32 pb-24 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageTracker path={`/blog/${post.slug}`} entityType="post" entityId={post.id} />
      <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-[#00C9FF]">
        <ArrowLeft size={14} /> Back to Blog
      </Link>
      <header className="space-y-4">
        <span className="text-xs font-mono uppercase tracking-wider text-[#00C9FF]">
          {post.category?.name || "Engineering"} · {post.readingTimeMin || 1} min read
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">{post.title}</h1>
        <p className="text-slate-400 text-sm">
          By {post.author.name}
          {post.publishedAt && ` · ${new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
        </p>
      </header>
      <div
        className="article-prose glass-panel rounded-2xl p-6 sm:p-8"
        dangerouslySetInnerHTML={{ __html: cleanHtml }}
      />
    </article>
  );
}
