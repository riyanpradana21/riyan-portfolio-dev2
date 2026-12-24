"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isScrolled
          ? "py-4 bg-white/80 backdrop-blur-xl border-b border-gray-100"
          : "py-8 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <span className="text-xl font-black tracking-tighter text-black">
          Riyan.Dev
        </span>
        <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
          <a href="#about" className="hover:text-black transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-black transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-black transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-black transition-colors">
            Contact
          </a>
        </div>
        <a href="#contact" className="bg-black text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-transform">
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
}
