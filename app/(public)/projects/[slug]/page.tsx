import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { getPublicProjectBySlug } from "@/lib/public-data";
import { safeUrl } from "@/lib/security";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.summary,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) notFound();

  const gh = safeUrl(project.githubUrl);
  const demo = safeUrl(project.liveDemoUrl);

  return (
    <article className="max-w-4xl mx-auto px-6 pt-32 pb-24 space-y-8">
      <PageTracker path={`/projects/${project.slug}`} entityType="project" entityId={project.id} />
      <Link href="/projects" className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-[#00C9FF]">
        <ArrowLeft size={14} /> Back to Projects
      </Link>
      <div className="space-y-4">
        <span className="text-xs font-mono uppercase tracking-wider text-[#00C9FF]">
          {project.category?.name || "Engineering"} · {project.projectStatus.replace("_", " ")}
        </span>
        <h1 className="font-display text-4xl font-bold text-white">{project.title}</h1>
        <p className="text-lg text-slate-300 leading-relaxed">{project.summary}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {gh && (
            <a href={gh} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#101A2B] border border-slate-700 text-xs font-semibold hover:border-[#00C9FF]">
              <Github size={14} /> View Source
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold hover:opacity-90">
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>

      {project.thumbnailUrl && (
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 bg-[#101A2B]">
          <Image src={project.thumbnailUrl} alt={project.title} fill className="object-cover" />
        </div>
      )}

      <div className="glass-panel rounded-2xl p-6 sm:p-8 text-slate-300 leading-relaxed whitespace-pre-line">
        {project.description}
      </div>

      {project.technologies.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span key={t.technology.id} className="px-3 py-1.5 rounded-lg bg-[#101A2B] border border-slate-800 text-xs font-mono text-[#00C9FF]">
                {t.technology.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
