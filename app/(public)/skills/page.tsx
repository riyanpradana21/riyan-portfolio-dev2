import type { Metadata } from "next";
import { getPublicSkills } from "@/lib/public-data";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Expertise & Skills" };

export default async function SkillsPage() {
  const categories = await getPublicSkills();
  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-10">
      <PageTracker path="/skills" />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-2">Technical Domains</p>
        <h1 className="font-display text-4xl font-bold">Expertise & Infrastructure Stack</h1>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="glass-panel rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#00C9FF]">{cat.name}</h2>
            {cat.description && <p className="text-xs text-slate-400">{cat.description}</p>}
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((s) => (
                <span key={s.id} className="px-2.5 py-1 rounded-md bg-[#080D1A] border border-slate-800 text-xs font-mono text-slate-200">{s.name}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
