"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Instagram, Mail, Terminal } from "lucide-react";

interface SocialItem {
  id: string;
  platform: string;
  url: string;
  icon: string | null;
}

function SocialIcon({ icon }: { icon: string | null }) {
  switch (icon?.toLowerCase()) {
    case "github":
      return <Github size={16} />;
    case "linkedin":
      return <Linkedin size={16} />;
    case "instagram":
      return <Instagram size={16} />;
    default:
      return <Mail size={16} />;
  }
}

export default function Footer({
  logoText = "RIYAN.DEV",
  footerText = "Building, Automating & Securing Digital Infrastructure.",
  socials = [],
}: {
  logoText?: string;
  footerText?: string;
  socials?: SocialItem[];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#060A14]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <Terminal size={18} className="text-[#00C9FF]" />
              <span className="font-display font-bold text-lg text-white">
                {logoText}
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              {footerText}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
            <Link href="/" className="hover:text-[#00C9FF] transition-colors">Home</Link>
            <Link href="/about" className="hover:text-[#00C9FF] transition-colors">About</Link>
            <Link href="/experience" className="hover:text-[#00C9FF] transition-colors">Experience</Link>
            <Link href="/skills" className="hover:text-[#00C9FF] transition-colors">Expertise</Link>
            <Link href="/projects" className="hover:text-[#00C9FF] transition-colors">Projects</Link>
            <Link href="/certifications" className="hover:text-[#00C9FF] transition-colors">Certifications</Link>
            <Link href="/blog" className="hover:text-[#00C9FF] transition-colors">Blog</Link>
            <Link href="/contact" className="hover:text-[#00C9FF] transition-colors">Contact</Link>
          </div>

          <div className="flex md:justify-end items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target={s.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={s.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={s.platform}
                className="p-2.5 rounded-lg bg-[#101A2B] border border-slate-800 text-slate-400 hover:text-[#00C9FF] hover:border-[#00C9FF]/40 transition-colors"
              >
                <SocialIcon icon={s.icon} />
              </a>
            ))}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="p-2.5 rounded-lg bg-[#101A2B] border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors cursor-pointer"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {year} I Putu Riyan Pradana — {logoText}. All rights reserved.</p>
          <p className="font-mono text-[11px]">Denpasar, Bali, Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
