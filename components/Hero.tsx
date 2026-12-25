"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  Activity,
  Terminal,
  Box,
  ShieldCheck,
} from "lucide-react";
import InfraSceneLoader from "@/components/three/InfraSceneLoader";
import { AmbientOrbs } from "@/components/animations/MotionPrimitives";

interface HeroProps {
  fullName: string;
  title: string;
  tagline: string;
  shortBio: string;
  location: string;
  availabilityText: string;
  cvUrl?: string | null;
  socials?: { id: string; platform: string; url: string; icon: string | null }[];
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  help: [
    "Available simulated commands:",
    "  whoami      - Display engineer profile summary",
    "  stack       - List core infrastructure & DevOps stack",
    "  experience  - Show recent career timeline",
    "  focus       - Current engineering priorities",
    "  clear       - Clear terminal output",
  ],
  whoami: [
    "I Putu Riyan Pradana — DevOps Engineer",
    "Location: Bali, Indonesia",
    "Role: Infrastructure, Automation, CI/CD & DevSecOps",
    "Note: Simulated interactive console (not a live server shell).",
  ],
  stack: [
    "OS        : Linux, Ubuntu Server, Bash",
    "Infra     : Docker, Proxmox, Ansible, Terraform",
    "CI/CD     : GitLab Runner, GitHub Actions, Python",
    "Monitor   : Prometheus, Grafana",
    "Security  : Wazuh, SafeLine WAF, Teleport",
    "Data      : SFTPGo, CloudBeaver, MySQL, PostgreSQL",
    "App Dev   : Laravel, PHP, TypeScript, React, Next.js",
  ],
  experience: [
    "[2026-04 -> Present] DevOps Engineer @ WNG Group",
    "[2025-06 -> 2026-04] Internal Programmer @ WNG Group",
    "[2025-03 -> 2025-06] Frontend Developer @ PT Visioner Lima Solusindo",
  ],
  focus: [
    "→ Reliable Linux & virtualized server operations",
    "→ Automated CI/CD pipelines & reproducible builds",
    "→ Proactive observability & security monitoring",
  ],
};

export default function Hero({
  fullName,
  title,
  tagline,
  shortBio,
  location,
  availabilityText,
  cvUrl,
  socials = [],
}: HeroProps) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<{ type: "cmd" | "out"; text: string }[]>([
    { type: "out", text: "riyan.dev interactive terminal — simulated environment" },
    { type: "out", text: "Type 'help' to explore profile, stack, and experience." },
  ]);

  function runCommand(e: React.FormEvent) {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }
    const output = COMMAND_RESPONSES[cmd] ?? [
      `command not found: ${cmd}. Type 'help' for available commands.`,
    ];
    setLines((prev) => [
      ...prev.slice(-14),
      { type: "cmd", text: `riyan@infra:~$ ${cmd}` },
      ...output.map((t) => ({ type: "out" as const, text: t })),
    ]);
    setInput("");
  }

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden infra-grid">
      <AmbientOrbs />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Identity Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 text-xs font-medium text-[#10B981]"
          >
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            {availabilityText}
          </motion.div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00C9FF] mb-3">
              {fullName} · {title}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] text-white">
              {tagline}
            </h1>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            {shortBio}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#101A2B]/90 border border-slate-800">
              <MapPin size={13} className="text-[#00C9FF]" />
              {location}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#101A2B]/90 border border-slate-800">
              <Terminal size={13} className="text-[#10B981]" />
              DEVOPS · INFRA · DEVSECOPS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#2563EB] text-[#080D1A] text-sm font-semibold hover:scale-[1.02] transition-transform shadow-lg shadow-[#00C9FF]/20"
            >
              Explore My Work <ArrowRight size={16} />
            </Link>
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101A2B] border border-slate-700 text-slate-100 text-sm font-semibold hover:border-[#00C9FF]/50 transition-colors"
              >
                <Download size={16} /> Download CV
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101A2B] border border-slate-700 text-slate-100 text-sm font-semibold hover:border-[#00C9FF]/50 transition-colors"
              >
                Contact Me
              </Link>
            )}
          </div>

          {socials.length > 0 && (
            <div className="flex items-center gap-2 pt-1">
              {socials.map((s) => {
                const iconName = s.icon?.toLowerCase();
                if (iconName !== "github" && iconName !== "linkedin" && iconName !== "instagram") {
                  return null;
                }
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform}
                    className="p-2.5 rounded-lg bg-[#101A2B]/80 border border-slate-800 text-slate-400 hover:text-[#00C9FF] hover:border-[#00C9FF]/40 transition-colors"
                  >
                    {iconName === "github" && <Github size={17} />}
                    {iconName === "linkedin" && <Linkedin size={17} />}
                    {iconName === "instagram" && <Instagram size={17} />}
                  </a>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Right Interactive 3D WebGL Server Rack + Floating Technical Panels */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          {/* Floating badge top-left */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex items-center gap-2 absolute top-4 left-2 z-20 glass-panel px-3 py-2 rounded-xl text-[11px] font-mono text-[#00C9FF] shadow-lg"
          >
            <Box size={14} /> Docker · Proxmox
          </motion.div>

          {/* Floating badge top-right */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex items-center gap-2 absolute top-14 right-2 z-20 glass-panel px-3 py-2 rounded-xl text-[11px] font-mono text-[#10B981] shadow-lg"
          >
            <ShieldCheck size={14} /> Wazuh · WAF
          </motion.div>

          {/* Real Three.js WebGL Canvas */}
          <div className="relative h-[340px] sm:h-[400px] w-full">
            <InfraSceneLoader />
          </div>

          {/* Interactive Simulated Terminal docked below 3D scene */}
          <div className="rounded-3xl bg-[#060A14]/90 backdrop-blur-xl border border-slate-700/50 shadow-2xl shadow-black/50 overflow-hidden -mt-4 relative z-20">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#101A2B] border-b border-slate-800">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[10px] text-slate-400">
                riyan@riyan.dev — simulated terminal
              </span>
              <Activity size={13} className="text-[#10B981]" />
            </div>

            <div className="p-3.5 font-mono text-[11px] h-[132px] overflow-y-auto space-y-1">
              {lines.map((line, i) => (
                <p
                  key={i}
                  className={
                    line.type === "cmd"
                      ? "text-[#00C9FF] whitespace-pre-wrap"
                      : "text-slate-300 whitespace-pre-wrap"
                  }
                >
                  {line.text}
                </p>
              ))}
            </div>

            <form
              onSubmit={runCommand}
              className="flex items-center gap-2 px-3.5 py-2.5 border-t border-slate-800 bg-[#0B1322]"
            >
              <span className="font-mono text-[11px] text-[#10B981] shrink-0">
                riyan@infra:~$
              </span>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent font-mono text-[11px] text-white outline-none placeholder:text-slate-600"
                placeholder="type 'help' and press Enter..."
                aria-label="Simulated terminal command"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
