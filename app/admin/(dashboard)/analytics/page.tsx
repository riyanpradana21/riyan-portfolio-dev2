import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const [totalViews, totalMessages, topProjects, topPosts] = await Promise.all([
    prisma.pageView.count(),
    prisma.contactMessage.count(),
    prisma.project.findMany({ orderBy: { viewCount: "desc" }, take: 5, select: { id: true, title: true, slug: true, viewCount: true } }),
    prisma.post.findMany({ orderBy: { viewCount: "desc" }, take: 5, select: { id: true, title: true, slug: true, viewCount: true } }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Internal Analytics</h1>
        <p className="text-sm text-slate-400">Real privacy-friendly event counts recorded in MySQL.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-6">
          <p className="text-xs uppercase text-slate-400">Total Page Views</p>
          <p className="font-display text-4xl font-bold text-[#00C9FF] mt-2">{totalViews}</p>
        </div>
        <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-6">
          <p className="text-xs uppercase text-slate-400">Total Contact Submissions</p>
          <p className="font-display text-4xl font-bold text-[#10B981] mt-2">{totalMessages}</p>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-6">
          <h2 className="font-semibold mb-4">Top Projects by Views</h2>
          <div className="space-y-3">
            {topProjects.map((p) => (
              <div key={p.id} className="flex justify-between text-sm"><span className="text-slate-200">{p.title}</span><span className="font-mono text-[#00C9FF]">{p.viewCount}</span></div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#101A2B] border border-slate-800 p-6">
          <h2 className="font-semibold mb-4">Top Blog Articles by Views</h2>
          <div className="space-y-3">
            {topPosts.length === 0 ? <p className="text-sm text-slate-500">No articles yet.</p> : topPosts.map((p) => (
              <div key={p.id} className="flex justify-between text-sm"><span className="text-slate-200">{p.title}</span><span className="font-mono text-[#10B981]">{p.viewCount}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
