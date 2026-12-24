"use client";

import { useState } from "react";
import Image from "next/image";
import GradientBlur from "@/components/GradientBlur"; // Sesuaikan nama file blur kamu
import { motion, AnimatePresence } from "framer-motion";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"skills" | "tools">("skills");

  const skills = [
    {
      name: "HTML",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",

      level: "Advanced",
    },

    {
      name: "CSS",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",

      level: "Advanced",
    },

    {
      name: "JavaScript",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",

      level: "Advanced",
    },

    {
      name: "TypeScript",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",

      level: "Intermediate",
    },

    {
      name: "React",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",

      level: "Intermediate",
    },

    {
      name: "Next.js",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",

      level: "Intermediate",
    },

    {
      name: "Tailwind CSS",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",

      level: "Intermediate",
    },

    {
      name: "Laravel",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",

      level: "Intermediate",
    },

    {
      name: "PHP",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",

      level: "Intermediate",
    },

    {
      name: "MySQL",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",

      level: "Intermediate",
    },

    {
      name: "Python",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",

      level: "Intermediate",
    },

    {
      name: "Flask",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",

      level: "Intermediate",
    },

    {
      name: "Java",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",

      level: "Basic",
    },

    {
      name: "Kotlin",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",

      level: "Basic",
    },

    {
      name: "Bootstrap",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",

      level: "Advanced",
    },

    {
      name: "Node.js",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",

      level: "Basic",
    },

    {
      name: "Flutter",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",

      level: "Basic",
    },

    {
      name: "Dart",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",

      level: "Basic",
    },
  ];

  const tools = [
    {
      name: "VS Code",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",

      level: "Advanced",
    },

    {
      name: "Git",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",

      level: "Advanced",
    },

    {
      name: "GitHub",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",

      level: "Advanced",
    },

    {
      name: "Linux",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",

      level: "Intermediate",
    },

    {
      name: "Proxmox",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/proxmox/proxmox-original.svg",

      level: "Basic",
    },

    {
      name: "Apache",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg",

      level: "Intermediate",
    },

    {
      name: "Figma",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",

      level: "Intermediate",
    },

    {
      name: "Android Studio",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",

      level: "Basic",
    },

    {
      name: "XAMPP",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg",

      level: "Intermediate",
    },

    {
      name: "Postman",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",

      level: "Basic",
    },

    {
      name: "Docker",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",

      level: "Intermediate",
    },

    {
      name: "Grafana",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg",

      level: "Basic",
    },

    {
      name: "Firebase",

      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",

      level: "Basic",
    },
  ];
  const data = activeTab === "skills" ? skills : tools;

  return (
    <section
      id="skills"
      className="relative bg-white py-24 md:py-32 overflow-hidden"
    >
      <GradientBlur />
      {/* Background Glow Halus */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-50 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-50 blur-[120px] rounded-full"></div>
      </div>

      {/* Container Selaras dengan Navbar (max-w-7xl) */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER - Minimalis & Clean */}
        <div className="mb-20 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter mb-4 uppercase">
              Skills & Tools<span className="text-emerald-500">.</span>
            </h2>
            <div className="w-16 h-1 bg-black rounded-full mb-8"></div>
            <p className="text-gray-500 leading-relaxed max-w-2xl text-lg font-medium">
              Kombinasi teknologi dan perangkat yang saya gunakan untuk
              membangun arsitektur web yang modern, skalabel, dan berorientasi
              pada performa.
            </p>
          </motion.div>
        </div>

        {/* CONTAINER UTAMA - Putih Bersih dengan Border Halus */}
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
          {/* TABS - SaaS Minimalist Style */}
          <div className="flex gap-10 mb-16 border-b border-gray-100">
            {["skills", "tools"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`relative pb-5 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${
                  activeTab === tab
                    ? "text-black"
                    : "text-gray-300 hover:text-gray-500"
                }`}
              >
                {tab === "skills" ? "Tech Stack" : "Power Tools"}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute left-0 right-0 bottom-[-1px] h-[2px] bg-black"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* GRID - Layout Rapi & Dinamis */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-8 gap-y-12"
            >
              {data.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon Wrapper dengan Soft Shadow */}
                  <div className="relative w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)] group-hover:-translate-y-2">
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={32}
                      height={32}
                      className="z-10 transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <p className="mt-5 text-[11px] font-bold text-gray-800 uppercase tracking-widest">
                    {item.name}
                  </p>
                  <span className="mt-1 text-[9px] font-black text-gray-400 uppercase tracking-tighter">
                    {item.level}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
