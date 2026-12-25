import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { getPublicPosts } from "@/lib/public-data";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await getPublicPosts();
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-10">
      <PageTracker path="/blog" />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-2">Technical Writing</p>
        <h1 className="font-display text-4xl font-bold">Blog & Engineering Notes</h1>
      </div>
      {posts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-slate-400">
          No published articles yet. Write and publish articles via the CMS Dashboard.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="glass-panel rounded-2xl p-6 hover:border-[#00C9FF]/45 transition-colors flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#00C9FF]">
                <BookOpen size={13} /> {post.category?.name || "Engineering"}
              </div>
              <h2 className="font-display font-bold text-lg text-white leading-snug">{post.title}</h2>
              <p className="text-sm text-slate-400 flex-1 line-clamp-3">{post.excerpt}</p>
              <span className="text-xs font-mono text-slate-500">
                {post.readingTimeMin || 1} min read
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
