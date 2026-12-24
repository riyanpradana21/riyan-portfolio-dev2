"use client";

import { motion } from "framer-motion";
import TypingCode from "@/components/TypingCode";
import useTyping from "@/hooks/useTyping";
import { Bug, Code2, Cpu, Database, Cloud } from "lucide-react";
import GradientBlur from "./GradientBlur";

const icons = [
  { icon: Bug, color: "text-red-500", pos: "-top-6 left-6 md:left-10" },
  { icon: Code2, color: "text-blue-500", pos: "top-10 -right-4 md:-right-6" },
  {
    icon: Database,
    color: "text-purple-500",
    pos: "bottom-10 -left-4 md:-left-6",
  },
  { icon: Cpu, color: "text-green-500", pos: "-bottom-6 right-10 md:right-14" },
  { icon: Cloud, color: "text-cyan-500", pos: "top-24 -left-6 md:-left-10" },
];

export default function Hero() {
  const typing = useTyping([
    "Junior Software Engineer",
    "Next.js Developer",
    "UI/UX Designer",
    "Junior System Tester",
    "Junior DevOps Engineer",
  ]);

  return (
    // bg-white sesuai permintaan awal.
    // pt-32 memastikan konten berada di bawah Navbar fixed (Logic anti-tabrakan).
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden pt-32 pb-20 lg:pt-0 lg:pb-0">
      <GradientBlur />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left z-10"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-900 leading-tight">
            Hi 👋 <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold">
              I&apos;m Riyan Pradana
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mt-6 h-[32px] font-medium">
            {typing}
            <span className="animate-pulse">|</span>
          </p>

          {/* Tombol responsif: Stacked di mobile, Row di desktop */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition">
              Explore Portfolio
            </button>

            <button className="px-8 py-3 rounded-full text-black font-bold border border-gray-300 hover:bg-gray-100 transition">
              Contact Me
            </button>
          </div>
        </motion.div>

        {/* RIGHT SIDE - VS CODE LAPTOP */}
        <div className="flex justify-center w-full px-2 md:px-0">
          <div className="relative w-full max-w-[340px] sm:max-w-[450px] md:max-w-[560px] aspect-[4/3] md:h-[400px]">
            {/* Glow */}
            <div className="absolute inset-0 bg-blue-300 blur-[80px] md:blur-[160px] opacity-30 rounded-full"></div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative h-full bg-[#1e1e1e] rounded-2xl shadow-2xl overflow-hidden border border-gray-800 flex flex-col"
            >
              {/* MacOS Window Buttons */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#2d2d2d] shrink-0">
                <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-500"></span>
                <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-yellow-400"></span>
                <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500"></span>
              </div>

              <div className="flex flex-1 min-h-0 overflow-hidden">
                {/* VS Code Sidebar - Rampingkan di mobile agar teks punya ruang */}
                <div className="w-8 md:w-12 bg-[#252526] flex flex-col items-center py-4 gap-6 text-gray-500 shrink-0">
                  <Code2 size={14} className="md:w-[18px]" />
                  <Database size={14} className="md:w-[18px]" />
                  <Cloud size={14} className="md:w-[18px]" />
                </div>

                {/* Editor Area */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                  {/* File Tab */}
                  <div className="bg-[#2d2d2d] px-4 py-2 text-[10px] md:text-sm text-gray-300 border-b border-gray-700 truncate">
                    developer.tsx
                  </div>

                  {/* Code Content - Kunci Perbaikan Ada di Sini */}
                  <div className="p-3 md:p-6 font-mono text-[9px] xs:text-[11px] md:text-sm leading-relaxed text-gray-200 overflow-y-auto overflow-x-hidden break-words whitespace-pre-wrap">
                    <TypingCode />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Tech Icons */}
            {icons.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  animate={{ y: [-10, 10, -10] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4 + i,
                    ease: "easeInOut",
                  }}
                  className={`absolute ${item.pos} bg-white p-1.5 md:p-2 rounded-full shadow-md z-20 border border-gray-100 transition-all`}
                >
                  <Icon className={`${item.color} w-3.5 h-3.5 md:w-5 md:h-5`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
