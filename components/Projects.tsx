"use client";

import { useState } from "react";
import Image from "next/image";
import GradientBlur from "@/components/GradientBlur";
import { Github, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  // State untuk pagination
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  const projects = [
    {
      title: "Tourism Destination Platform",
      description:
        "Platform eksplorasi destinasi wisata Bali yang dilengkapi fitur filtering kategori, sistem rating pengguna, dan integrasi pemesanan tiket secara real-time.",
      image: "/projects/tourism.jpg",
      tech: ["Next.js", "Tailwind", "TypeScript"],
      github: "#",
      demo: "#",
    },
    {
      title: "EasyPOS Systems",
      description:
        "Sistem Point of Sales modern untuk manajemen inventaris toko, laporan penjualan otomatis, dan dashboard analitik performa bisnis yang responsif.",
      image: "/projects/pos.jpg",
      tech: ["Laravel", "MySQL", "Bootstrap"],
      github: "#",
      demo: "#",
    },
    {
      title: "SobatSehatAI Chatbot",
      description:
        "Asisten kesehatan berbasis AI (SaaS) yang membantu pengguna melakukan diagnosa awal gejala penyakit menggunakan teknologi Natural Language Processing.",
      image: "/projects/internet.jpg",
      tech: ["Python", "Flask", "OpenAI"],
      github: "#",
      demo: "#",
    },
    {
      title: "BaliVibe Weather App",
      description:
        "Aplikasi prakiraan cuaca khusus wilayah Bali dengan akurasi tinggi, visualisasi data interaktif, dan notifikasi perubahan cuaca ekstrim bagi wisatawan.",
      image: "/projects/internet.jpg",
      tech: ["Next.js", "Tailwind CSS", "OpenWeatherAPI"],
      github: "#",
      demo: "#",
    },
    {
      title: "WNG Net Landing Page",
      description:
        "Website profil perusahaan untuk penyedia layanan internet (ISP) dengan fitur pengecekan coverage area dan formulir berlangganan yang terintegrasi.",
      image: "/projects/wng-net.png",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      github: "#",
      demo: "wng.co.id",
    },
    {
      title: "Bali Digital Invitation",
      description:
        "Platform undangan pernikahan digital interaktif dengan fitur manajemen RSVP, integrasi Google Maps, dan galeri foto transisi halus.",
      image: "/projects/internet.jpg",
      tech: ["Next.js", "Tailwind CSS", "Lucide React"],
      github: "#",
      demo: "#",
    },
    {
      title: "Generator Password Python",
      description:
        "Tool keamanan untuk menghasilkan kata sandi kustom yang kuat secara instan menggunakan algoritma enkripsi sederhana berbasis Python.",
      image: "/projects/tourism.jpg",
      tech: ["Python", "Security"],
      github: "#",
      demo: "#",
    },
    {
      title: "VIGO Net Corporate Site",
      description:
        "Landing page eksklusif untuk brand VIGO Net yang fokus pada konversi penjualan layanan internet dedicated dengan UI yang bersih dan modern.",
      image: "/projects/internet.jpg",
      tech: ["Next.js", "Tailwind CSS"],
      github: "#",
      demo: "#",
    },
  ];

  // Logic Pagination
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(
    indexOfFirstProject,
    indexOfLastProject,
  );
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Auto scroll ke atas section projects saat ganti halaman
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="relative bg-white py-32 overflow-hidden">
      <GradientBlur />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* HEADER */}
        <div className="mb-20 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-4 uppercase">
            Projects<span className="text-emerald-500">.</span>
          </h2>
          <div className="w-16 h-1 bg-black rounded-full mb-8"></div>
          <p className="text-gray-500 text-lg font-medium leading-relaxed">
            Pilihan proyek terbaik yang saya kembangkan, mulai dari sistem
            manajemen POS hingga platform berbasis AI.
          </p>
        </div>

        {/* GRID DENGAN ANIMASI */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {currentProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white border border-gray-100 rounded-[2rem] overflow-hidden hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-all duration-500 flex flex-col h-full"
              >
                {/* IMAGE */}
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* CONTENT */}
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="font-bold text-xl text-gray-900 mb-3 tracking-tight group-hover:text-emerald-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-6 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    {/* TECH STACK */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, index) => (
                        <span
                          key={index}
                          className="text-[10px] font-black uppercase tracking-widest bg-gray-50 text-gray-400 px-3 py-1 rounded-md border border-gray-100"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* BUTTONS */}
                    <div className="flex gap-6 pt-4 border-t border-gray-50">
                      <a
                        href={project.github}
                        className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                      >
                        <Github size={14} />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                      >
                        <ExternalLink size={14} />
                        Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* PAGINATION CONTROLS */}
        {totalPages > 1 && (
          <div className="mt-20 flex justify-center items-center gap-4">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`p-3 rounded-full border transition-all ${
                currentPage === 1
                  ? "border-gray-100 text-gray-200 cursor-not-allowed"
                  : "border-gray-200 text-black hover:bg-black hover:text-white"
              }`}
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`w-10 h-10 rounded-full font-bold text-xs transition-all ${
                    currentPage === i + 1
                      ? "bg-black text-white"
                      : "text-gray-400 hover:text-black"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`p-3 rounded-full border transition-all ${
                currentPage === totalPages
                  ? "border-gray-100 text-gray-200 cursor-not-allowed"
                  : "border-gray-200 text-black hover:bg-black hover:text-white"
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
