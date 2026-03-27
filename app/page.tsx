"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Cards from "@/components/Cards";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import { useEffect } from "react";

export default function Portfolio() {
  useEffect(() => {
    // Logic Auto Dark Mode
    const theme = localStorage.getItem("theme");
    if (
      theme === "dark" ||
      (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <main className="bg-white dark:bg-[#0B0E14] selection:bg-emerald-500 selection:text-white transition-colors duration-500">
      <Preloader />
      <SmoothScroll>
        <Navbar />
        <Hero />
        <Skills />
        <Cards />
        <Projects />
        <ContactSection />
        <Footer />
      </SmoothScroll>
    </main>
  );
}
