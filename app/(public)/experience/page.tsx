import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { getPublicExperiences } from "@/lib/public-data";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Experience" };

export default async function ExperiencePage() {
  const experiences = await getPublicExperiences();
  return (
    <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 space-y-10">
      <PageTracker path="/experience" />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-2">Career Timeline</p>
        <h1 className="font-display text-4xl font-bold">Experience</h1>
      </div>
      <div className="space-y-5">
        {experiences.map((exp) => (
          <div key={exp.id} className="glass-panel rounded-2xl p-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#162238] flex items-center justify-center"><Briefcase size={18} className="text-[#00C9FF]" /></div>
                <div>
                  <h2 className="font-display text-xl font-bold text-white">{exp.position}</h2>
                  <p className="text-sm text-slate-300">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#10B981]">
                {new Date(exp.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} —{" "}
                {exp.isCurrent ? "Present" : exp.endDate ? new Date(exp.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : ""}
              </span>
            </div>
            {exp.description && <p className="text-sm text-slate-400 leading-relaxed">{exp.description}</p>}
            {exp.responsibilities && (
              <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
                {exp.responsibilities.split("\n").filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
