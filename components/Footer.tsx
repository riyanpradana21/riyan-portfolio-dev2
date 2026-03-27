"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* LEFT SIDE - BRANDING & COPYRIGHT */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg font-black tracking-tighter uppercase">
                Riyan<span className="text-blue-600">.</span>Dev
              </span>
            </div>
            <div className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 text-center md:text-left">
              © {currentYear}{" "}
              <span className="text-gray-900">I Putu Riyan Pradana</span> —
              Software Engineer • Bali
            </div>
          </div>

          {/* RIGHT SIDE - SOCIAL LINKS */}
          <div className="flex items-center gap-8">
            <a
              href="https://github.com/riyanpradana21"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-gray-400 hover:text-black transition-all duration-300"
            >
              <Github
                size={18}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="hidden md:inline text-[10px] font-black uppercase tracking-widest">
                Github
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/i-putu-riyan-pradana-65886125b/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-gray-400 hover:text-[#0077B5] transition-all duration-300"
            >
              <Linkedin
                size={18}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="hidden md:inline text-[10px] font-black uppercase tracking-widest">
                LinkedIn
              </span>
            </a>

            <a
              href="mailto:riyanpradana21@gmail.com"
              className="group flex items-center gap-3 text-gray-400 hover:text-[#EA4335] transition-all duration-300"
            >
              <Mail
                size={18}
                className="group-hover:scale-110 transition-transform"
              />
              <span className="hidden md:inline text-[10px] font-black uppercase tracking-widest">
                Email
              </span>
            </a>
          </div>
        </div>

        {/* BOTTOM ACCENT */}
        <div className="mt-12 h-[1px] w-full bg-gradient-to-r from-transparent via-gray-100 to-transparent opacity-50"></div>
      </div>
    </footer>
  );
}
