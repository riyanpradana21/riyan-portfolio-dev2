"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download, Terminal } from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
}

const defaultNav: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "skills", label: "Expertise", href: "/skills" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export default function Navbar({
  items,
  logoText = "RIYAN.DEV",
  cvUrl,
}: {
  items?: NavItem[];
  logoText?: string;
  cvUrl?: string | null;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = items && items.length > 0 ? items : defaultNav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#080D1A]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#00C9FF]/12 border border-[#00C9FF]/30 flex items-center justify-center group-hover:border-[#00C9FF] transition-colors">
            <Terminal size={16} className="text-[#00C9FF]" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-white">
            {logoText.split(".")[0]}
            <span className="text-[#00C9FF]">.{logoText.split(".")[1] || "DEV"}</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                className={`relative px-3.5 py-2 text-xs font-medium tracking-wide rounded-lg transition-colors ${
                  active ? "text-[#00C9FF]" : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-lg bg-[#00C9FF]/10 border border-[#00C9FF]/25 -z-10"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {cvUrl ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00C9FF]/12 border border-[#00C9FF]/35 text-[#00C9FF] text-xs font-semibold hover:bg-[#00C9FF] hover:text-[#080D1A] transition-all"
            >
              <Download size={14} /> Download CV
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#00C9FF] to-[#2563EB] text-[#080D1A] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </Link>
          )}
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-slate-800/70"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#0D1526]/95 backdrop-blur-xl border-b border-slate-800"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                      active ? "bg-[#00C9FF]/12 text-[#00C9FF]" : "text-slate-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              {cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-xs font-semibold"
                >
                  <Download size={14} /> Download CV
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
