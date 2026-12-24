"use client";

import { User, Calendar, GraduationCap, Briefcase } from "lucide-react";
import GradientBlur from "./GradientBlur";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-white py-24 md:py-32 overflow-hidden"
    >
      <GradientBlur />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER - Konsisten dengan Section Lain */}
        <div className="mb-20 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-4 uppercase">
              About Me<span className="text-blue-600">.</span>
            </h2>
            <div className="w-16 h-1 bg-black rounded-full mb-8"></div>
            <p className="text-gray-500 text-lg font-medium leading-relaxed">
              Saya adalah seorang{" "}
              <span className="text-black font-bold">Software Engineer</span>{" "}
              yang berfokus pada pengembangan aplikasi web modern. Dengan latar
              belakang Sistem Informasi, saya menggabungkan logika pemrograman
              yang kuat dengan desain antarmuka yang intuitif.
            </p>
          </motion.div>
        </div>

        {/* GRID LAYOUT */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* INFORMASI PRIBADI */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)] transition-all"
          >
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10">
              Personal Info
            </h3>

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-2xl border border-gray-100">
                  <User className="text-black" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Nama Lengkap
                  </p>
                  <p className="font-bold text-gray-900">
                    I Putu Riyan Pradana
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-2xl border border-gray-100">
                  <Calendar className="text-black" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Tanggal Lahir
                  </p>
                  <p className="font-bold text-gray-900">10 Juli 2003</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* PENDIDIKAN */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)] transition-all"
          >
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10">
              Education
            </h3>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-2xl border border-gray-100 shrink-0">
                  <GraduationCap className="text-black" size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg leading-tight">
                    ITB STIKOM Bali
                  </p>
                  <p className="text-gray-500 font-medium">
                    S1 Sistem Informasi
                  </p>
                  <span className="inline-block mt-2 text-[9px] font-black bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase tracking-tighter">
                    Active Student
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* PENGALAMAN - Full Width di Tablet agar Rapi */}
          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-2 lg:col-span-1 bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)] transition-all"
          >
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10">
              Experience
            </h3>

            <div className="space-y-10 relative before:absolute before:left-[23px] before:top-2 before:bottom-2 before:w-[1px] before:bg-gray-100">
              {/* Exp 1 */}
              <div className="relative flex items-start gap-5 pl-1">
                <div className="w-12 h-12 flex items-center justify-center bg-black rounded-2xl border border-black shrink-0 z-10">
                  <Briefcase className="text-white" size={18} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 leading-tight">
                    Internal Programmer
                  </p>
                  <p className="text-gray-500 font-medium">WNG Group</p>
                  <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">
                    Jun 2025 - Present
                  </p>
                </div>
              </div>

              <div className="relative flex items-start gap-5 pl-1">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-2xl border border-gray-100 shrink-0 z-10">
                  <Briefcase className="text-gray-400" size={18} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 leading-tight">
                    DevOps Engineer
                  </p>
                  <p className="text-gray-500 font-medium">
                    WNG Group
                  </p>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                    Jun 2025 - Present
                  </p>
                </div>
              </div>

              {/* Exp 2 */}
              <div className="relative flex items-start gap-5 pl-1">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-2xl border border-gray-100 shrink-0 z-10">
                  <Briefcase className="text-gray-400" size={18} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 leading-tight">
                    Frontend Developer
                  </p>
                  <p className="text-gray-500 font-medium">
                    PT Visioner Lima Solusindo
                  </p>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                    Mar 2025 - Jun 2025
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
