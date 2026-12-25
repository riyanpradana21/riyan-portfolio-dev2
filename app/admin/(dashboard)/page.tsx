import { prisma } from "@/lib/db";
import Link from "next/link";
import {
  FolderGit2,
  FileText,
  Cpu,
  Briefcase,
  Mail,
  Eye,
  Plus,
  Activity,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [
    totalProjects,
    publishedProjects,
    draftProjects,
    totalPosts,
    publishedPosts,
    totalSkills,
    totalExperiences,
    unreadMessages,
    totalViews,
    recentActivities,
    recentMessages,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { status: "PUBLISHED" } }),
    prisma.project.count({ where: { status: "DRAFT" } }),
    prisma.post.count(),
    prisma.post.count({ where: { status: "PUBLISHED" } }),
    prisma.skill.count(),
    prisma.experience.count(),
    prisma.contactMessage.count({ where: { status: "UNREAD" } }),
    prisma.pageView.count(),
    prisma.activityLog.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true } } },
    }),
    prisma.contactMessage.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const cards = [
    { label: "Total Projects", value: totalProjects, sub: `${publishedProjects} published · ${draftProjects} draft`, icon: FolderGit2, color: "text-[#00C9FF]", href: "/admin/projects" },
    { label: "Blog Articles", value: totalPosts, sub: `${publishedPosts} published`, icon: FileText, color: "text-[#10B981]", href: "/admin/blog" },
    { label: "Skills", value: totalSkills, sub: "Active catalog", icon: Cpu, color: "text-blue-400", href: "/admin/skills" },
    { label: "Experiences", value: totalExperiences, sub: "Career timeline", icon: Briefcase, color: "text-indigo-400", href: "/admin/experiences" },
    { label: "Unread Messages", value: unreadMessages, sub: "Contact inbox", icon: Mail, color: "text-amber-400", href: "/admin/messages" },
    { label: "Page Views", value: totalViews, sub: "Recorded internal events", icon: Eye, color: "text-cyan-300", href: "/admin/analytics" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Live metrics directly from your MySQL database.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <Plus size={14} /> Manage Projects
          </Link>
          <Link
            href="/admin/blog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#162238] border border-slate-700 text-slate-100 text-xs font-semibold hover:border-[#00C9FF]/50 transition-colors"
          >
            <Plus size={14} /> Write Article
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              href={c.href}
              className="rounded-xl bg-[#101A2B] border border-slate-800/80 p-5 hover:border-[#00C9FF]/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {c.label}
                </span>
                <Icon size={18} className={c.color} />
              </div>
              <p className="font-display text-3xl font-bold text-white">{c.value}</p>
              <p className="text-xs text-slate-500 mt-1">{c.sub}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-[#101A2B] border border-slate-800/80 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold flex items-center gap-2">
              <Activity size={16} className="text-[#00C9FF]" />
              Recent Activities
            </h2>
            <Link href="/admin/activity-logs" className="text-xs text-[#00C9FF] hover:underline">
              View all
            </Link>
          </div>
          {recentActivities.length === 0 ? (
            <p className="text-sm text-slate-500">No activity recorded yet.</p>
          ) : (
            <div className="divide-y divide-slate-800/70">
              {recentActivities.map((log) => (
                <div key={log.id} className="py-3 flex items-center justify-between text-xs gap-4">
                  <div className="min-w-0">
                    <span className="font-mono text-[#00C9FF] font-semibold">{log.action}</span>{" "}
                    <span className="text-slate-300">{log.entity}</span>
                    {log.user && <span className="text-slate-500"> · {log.user.name}</span>}
                  </div>
                  <span className="text-slate-500 shrink-0 font-mono">
                    {new Date(log.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl bg-[#101A2B] border border-slate-800/80 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold flex items-center gap-2">
              <Mail size={16} className="text-amber-400" />
              Recent Contact Messages
            </h2>
            <Link href="/admin/messages" className="text-xs text-[#00C9FF] hover:underline">
              Open inbox
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="text-sm text-slate-500">No messages received yet.</p>
          ) : (
            <div className="divide-y divide-slate-800/70">
              {recentMessages.map((m) => (
                <div key={m.id} className="py-3 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-100 truncate">{m.subject}</p>
                    <p className="text-xs text-slate-400 truncate">
                      {m.name} · {m.email}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      m.status === "UNREAD"
                        ? "bg-amber-500/15 text-amber-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
