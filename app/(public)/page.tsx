import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Briefcase,
  Code2,
  GitBranch,
  Server,
  ShieldCheck,
  Terminal,
  Activity,
  Database,
  ExternalLink,
  BookOpen,
  Star,
} from "lucide-react";
import Hero from "@/components/Hero";
import Preloader from "@/components/Preloader";
import ContactForm from "@/components/ContactForm";
import PageTracker from "@/components/PageTracker";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import CicdFactoryLoader from "@/components/three/CicdFactoryLoader";
import {
  getGitHubOverview,
  getPublicExperiences,
  getPublicPosts,
  getPublicProfile,
  getPublicProjects,
  getPublicSkills,
} from "@/lib/public-data";

export const dynamic = "force-dynamic";

const workflowSteps = [
  "Plan",
  "Develop",
  "Build",
  "Deploy",
  "Monitor",
  "Secure",
  "Improve",
];

function CategoryIcon({ icon }: { icon: string | null }) {
  switch (icon) {
    case "terminal": return <Terminal size={18} className="text-[#00C9FF]" />;
    case "server": return <Server size={18} className="text-[#2563EB]" />;
    case "git-branch": return <GitBranch size={18} className="text-[#10B981]" />;
    case "activity": return <Activity size={18} className="text-[#00C9FF]" />;
    case "shield-check": return <ShieldCheck size={18} className="text-[#10B981]" />;
    case "database": return <Database size={18} className="text-[#2563EB]" />;
    default: return <Code2 size={18} className="text-[#00C9FF]" />;
  }
}

export default async function HomePage() {
  const [profile, skillCategories, experiences, featuredProjects, recentPosts] =
    await Promise.all([
      getPublicProfile(),
      getPublicSkills(),
      getPublicExperiences(),
      getPublicProjects({ featuredOnly: true, limit: 4 }),
      getPublicPosts({ limit: 3 }),
    ]);

  const githubUsername = profile?.githubUsername || "riyanpradana21";
  const github = await getGitHubOverview(githubUsername);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile?.fullName || "I Putu Riyan Pradana",
    jobTitle: profile?.professionalTitle || "DevOps Engineer",
    address: { "@type": "PostalAddress", addressLocality: "Bali", addressCountry: "ID" },
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    sameAs: (profile?.socialLinks || []).filter((s) => s.url.startsWith("http")).map((s) => s.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Preloader />
      <PageTracker path="/" />

      <Hero
        fullName={profile?.fullName || "I Putu Riyan Pradana"}
        title={profile?.professionalTitle || "DevOps Engineer"}
        tagline={profile?.tagline || "Building, Automating & Securing Digital Infrastructure."}
        shortBio={
          profile?.shortBio ||
          "Hi, I'm Riyan. A DevOps Engineer focused on Linux systems, server infrastructure, automation, CI/CD, monitoring, and secure technology operations."
        }
        location={profile?.location || "Bali, Indonesia"}
        availabilityText={profile?.availabilityText || "Open to Infrastructure & DevOps Collaboration"}
        cvUrl={profile?.cvFileUrl}
        socials={profile?.socialLinks || []}
      />

      {/* About Preview */}
      <section className="py-24 border-t border-slate-800/70">
        <ScrollReveal className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-3">
              01 / About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              From Software Engineering to Reliable Infrastructure.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-slate-300 leading-relaxed text-base">
              {profile?.fullBio ||
                "I am I Putu Riyan Pradana, a DevOps Engineer based in Bali, Indonesia, focused on Linux server administration, virtualization, CI/CD automation, observability, and infrastructure security."}
            </p>
            {profile?.engineeringPhilosophy && (
              <blockquote className="border-l-2 border-[#00C9FF] pl-4 text-sm text-slate-400 italic">
                &ldquo;{profile.engineeringPhilosophy}&rdquo;
              </blockquote>
            )}
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-[#00C9FF] hover:underline">
              Read full profile <ArrowRight size={15} />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Expertise / Skills Ecosystem */}
      {skillCategories.length > 0 && (
        <section className="py-24 border-t border-slate-800/70 bg-[#0A1120]">
          <div className="max-w-7xl mx-auto px-6 space-y-12">
            <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-3">
                  02 / Infrastructure Ecosystem
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  Core Expertise & Technology Stack
                </h2>
              </div>
              <Link href="/skills" className="text-sm font-semibold text-[#00C9FF] inline-flex items-center gap-1.5 hover:underline">
                View all domains <ArrowRight size={15} />
              </Link>
            </ScrollReveal>

            <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {skillCategories.map((cat) => (
                <StaggerItem key={cat.id}>
                  <div className="glass-panel rounded-2xl p-6 space-y-4 hover:border-[#00C9FF]/45 transition-colors h-full">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#162238] border border-slate-700/60 flex items-center justify-center">
                        <CategoryIcon icon={cat.icon} />
                      </div>
                      <h3 className="font-display font-semibold text-base text-white">
                        {cat.name}
                      </h3>
                    </div>
                    {cat.description && (
                      <p className="text-xs text-slate-400 leading-relaxed">{cat.description}</p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((s) => (
                        <span key={s.id} className="px-2.5 py-1 rounded-md bg-[#080D1A] border border-slate-800 text-[11px] font-mono text-slate-300">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* Technical Workflow 3D Conveyor Machine */}
      <section className="py-24 border-t border-slate-800/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10B981]">
              03 / Engineering Workflow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Automated CI/CD Delivery Machine
            </h2>
            <p className="text-sm text-slate-400">
              Visualizing each release package moving through every automated stage — from planning to continuous security &amp; improvement.
            </p>
          </ScrollReveal>

          <div className="glass-panel rounded-3xl p-4 sm:p-6 space-y-4 overflow-hidden">
            <div className="h-[220px] sm:h-[260px] w-full">
              <CicdFactoryLoader />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-2 border-t border-slate-800/70">
              {workflowSteps.map((step, idx) => (
                <div
                  key={step}
                  className="rounded-2xl bg-[#080D1A]/75 px-3 py-2.5 text-center border border-slate-800/60 hover:border-[#00C9FF]/45 transition-colors"
                >
                  <span className="font-mono text-[10px] text-[#00C9FF] block">0{idx + 1}</span>
                  <span className="font-display font-semibold text-xs text-slate-100">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline Preview */}
      {experiences.length > 0 && (
        <section className="py-24 border-t border-slate-800/70 bg-[#0A1120]">
          <div className="max-w-7xl mx-auto px-6 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-3">
                  04 / Experience
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold">Career Journey</h2>
              </div>
              <Link href="/experience" className="text-sm font-semibold text-[#00C9FF] inline-flex items-center gap-1.5 hover:underline">
                Full timeline <ArrowRight size={15} />
              </Link>
            </div>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#162238] border border-slate-700/60 flex items-center justify-center shrink-0">
                      <Briefcase size={18} className="text-[#00C9FF]" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">{exp.position}</h3>
                      <p className="text-sm text-slate-300">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                      {exp.description && <p className="text-xs text-slate-400 mt-1.5 max-w-2xl">{exp.description}</p>}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-[#10B981] shrink-0">
                    {new Date(exp.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })} —{" "}
                    {exp.isCurrent ? "Present" : exp.endDate ? new Date(exp.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-24 border-t border-slate-800/70">
          <div className="max-w-7xl mx-auto px-6 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-3">
                  05 / Featured Projects
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold">Selected Engineering Work</h2>
              </div>
              <Link href="/projects" className="text-sm font-semibold text-[#00C9FF] inline-flex items-center gap-1.5 hover:underline">
                Browse all projects <ArrowRight size={15} />
              </Link>
            </div>
            <StaggerGrid className="grid md:grid-cols-2 gap-6">
              {featuredProjects.map((p) => (
                <StaggerItem key={p.id}>
                  <Link href={`/projects/${p.slug}`} className="group glass-panel rounded-2xl overflow-hidden hover:border-[#00C9FF]/50 transition-all flex flex-col h-full">
                    <div className="relative h-52 bg-[#101A2B] overflow-hidden">
                      {p.thumbnailUrl && (
                        <Image
                          src={p.thumbnailUrl}
                          alt={p.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-transparent to-transparent" />
                      {p.category && (
                        <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-[#080D1A]/85 border border-slate-700 text-[10px] font-mono uppercase tracking-wider text-[#00C9FF]">
                          {p.category.name}
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1 space-y-3">
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-[#00C9FF] transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed flex-1">{p.summary}</p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {p.technologies.slice(0, 5).map((t) => (
                          <span key={t.technology.id} className="px-2 py-0.5 rounded bg-[#080D1A] border border-slate-800 text-[10px] font-mono text-slate-300">
                            {t.technology.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* Live GitHub Section (only renders real public API data) */}
      {github && (
        <section className="py-24 border-t border-slate-800/70 bg-[#0A1120]">
          <div className="max-w-7xl mx-auto px-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10B981] mb-2">
                  06 / Open Source
                </p>
                <h2 className="font-display text-3xl font-bold">
                  GitHub Activity (@{github.login})
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  {github.publicRepos} public repositories · {github.followers} followers
                </p>
              </div>
              <a href={github.profileUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#00C9FF] inline-flex items-center gap-1.5 hover:underline">
                View GitHub Profile <ExternalLink size={14} />
              </a>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {github.repos.map((r) => (
                <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className="glass-panel rounded-xl p-5 hover:border-[#00C9FF]/40 transition-colors flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-mono text-sm font-semibold text-white truncate">{r.name}</h3>
                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{r.description || "Public repository"}</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>{r.language || "Repository"}</span>
                    <span className="inline-flex items-center gap-1"><Star size={12} /> {r.stars}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Blog Articles */}
      {recentPosts.length > 0 && (
        <section className="py-24 border-t border-slate-800/70">
          <div className="max-w-7xl mx-auto px-6 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-2">
                  07 / Technical Writing
                </p>
                <h2 className="font-display text-3xl font-bold">Latest Articles</h2>
              </div>
              <Link href="/blog" className="text-sm font-semibold text-[#00C9FF] inline-flex items-center gap-1.5 hover:underline">
                All articles <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="glass-panel rounded-2xl p-6 hover:border-[#00C9FF]/40 transition-colors flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[#00C9FF]">
                    <BookOpen size={13} /> {post.category?.name || "Engineering"}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white leading-snug">{post.title}</h3>
                  <p className="text-sm text-slate-400 line-clamp-3 flex-1">{post.excerpt}</p>
                  <span className="text-xs font-mono text-slate-500">
                    {post.readingTimeMin || 1} min read
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-24 border-t border-slate-800/70 bg-[#0A1120]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10B981]">
              08 / Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Let&apos;s build reliable infrastructure together.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Messages submitted here are validated and saved securely to the RIYAN.DEV MySQL database.
            </p>
            {profile?.email && (
              <p className="font-mono text-xs text-[#00C9FF]">{profile.email}</p>
            )}
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
