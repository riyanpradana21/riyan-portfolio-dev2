import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPublicProjects } from "@/lib/public-data";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const projects = await getPublicProjects();
  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-10">
      <PageTracker path="/projects" />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-2">Portfolio</p>
        <h1 className="font-display text-4xl font-bold">Projects</h1>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <Link key={p.id} href={`/projects/${p.slug}`} className="group glass-panel rounded-2xl overflow-hidden hover:border-[#00C9FF]/45 transition-all flex flex-col">
            <div className="relative h-48 bg-[#101A2B] overflow-hidden">
              {p.thumbnailUrl && <Image src={p.thumbnailUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />}
            </div>
            <div className="p-6 flex flex-col flex-1 space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#00C9FF]">{p.category?.name || "Engineering"}</span>
              <h2 className="font-display text-lg font-bold text-white group-hover:text-[#00C9FF]">{p.title}</h2>
              <p className="text-sm text-slate-400 flex-1">{p.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {p.technologies.slice(0, 4).map((t) => (
                  <span key={t.technology.id} className="px-2 py-0.5 rounded bg-[#080D1A] border border-slate-800 text-[10px] font-mono text-slate-300">{t.technology.name}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
