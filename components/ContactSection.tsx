"use client";

import { motion } from "framer-motion";
import {
  Mail,
  MessageSquare,
  Instagram,
  Linkedin,
  Github,
  MapPin,
  Send,
} from "lucide-react";

const floatingIcons = [
  { icon: Mail, color: "text-blue-500", pos: "-top-6 left-10" },
  { icon: MessageSquare, color: "text-emerald-500", pos: "top-10 -right-6" },
  { icon: Instagram, color: "text-pink-500", pos: "bottom-10 -left-6" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 bg-white overflow-hidden">
      {/* Glow Background (Sama dengan gaya Hero) */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-emerald-100 blur-[180px] opacity-40"></div>
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-blue-100 blur-[180px] opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
        {/* LEFT CONTENT - INFORMASI KONTAK */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-5xl font-bold text-gray-900 leading-tight">
            Mari Bicara ✨ <br />
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Bangun Sesuatu Yang Luar Biasa
            </span>
          </h2>

          <p className="text-lg text-gray-600 mt-8 max-w-lg leading-relaxed">
            Apakah Anda memiliki proyek menarik atau sekadar ingin menyapa?
            Pintu saya selalu terbuka untuk kolaborasi digital.
          </p>

          <div className="mt-12 space-y-6">
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/riyanpradana21/"
                className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:scale-110 transition-all text-pink-600"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/i-putu-riyan-pradana-65886125b/"
                className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:scale-110 transition-all text-blue-700"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/riyanpradana21"
                className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:scale-110 transition-all text-gray-900"
              >
                <Github size={24} />
              </a>
            </div>

            <a
              href="https://wa.me/6289685941997"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-5 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition group"
            >
              Chat via WhatsApp
              <Send
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE - MAPS DENGAN FRAME VS CODE STYLE */}
        <div className="flex justify-center">
          <div className="relative w-full max-w-[560px] h-[450px]">
            {/* Glow di belakang Maps */}
            <div className="absolute inset-0 bg-emerald-200 blur-[120px] opacity-30 rounded-full"></div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
            >
              {/* Header ala Window Manager */}
              <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                  <span className="w-3 h-3 rounded-full bg-green-400"></span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  <MapPin size={12} className="text-emerald-500" /> Denpasar,
                  Bali
                </div>
              </div>

              {/* Maps Section - Warna Normal/Terang */}
              <div className="w-full h-full relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.577189154747!2d115.20366117497217!3d-8.65757759138389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2408990176885%3A0x63345415758509c1!2sUna%20Pudding!5e0!3m2!1sid!2sid!4v1718873550302!5m2!1sid!2sid"
                  className="w-full h-full border-0 contrast-[1.1] saturate-[1.2]"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>

            {/* Floating Icons (Meniru gaya Hero) */}
            {floatingIcons.map((item, i) => {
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
                  className={`absolute ${item.pos} bg-white p-3 rounded-2xl shadow-xl border border-gray-50 z-30`}
                >
                  <Icon className={`${item.color} w-6 h-6`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
