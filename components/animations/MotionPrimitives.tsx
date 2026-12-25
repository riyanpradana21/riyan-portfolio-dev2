"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function ScrollReveal({
  children,
  delay = 0,
  y = 26,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.97 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      whileHover={{ y: -5, transition: { duration: 0.25 } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedPipeline({ steps }: { steps: string[] }) {
  return (
    <div className="relative">
      {/* Animated horizontal pulse line on desktop */}
      <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-[2px] -translate-y-1/2 bg-slate-800 overflow-hidden rounded-full">
        <motion.div
          className="h-full w-40 bg-gradient-to-r from-transparent via-[#00C9FF] to-[#10B981]"
          animate={{ x: ["-20%", "780%"] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {steps.map((step, idx) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.07, duration: 0.45 }}
            whileHover={{ y: -4, borderColor: "rgba(0,201,255,0.6)" }}
            className="rounded-xl bg-[#101A2B]/95 backdrop-blur border border-slate-800 p-4 text-center relative shadow-lg shadow-black/20"
          >
            <span className="font-mono text-[10px] text-[#00C9FF] block mb-1">
              0{idx + 1}
            </span>
            <span className="font-display font-semibold text-sm text-white">
              {step}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function AmbientOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
      <motion.div
        animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#00C9FF]/12 blur-[130px]"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-36 -right-24 w-[520px] h-[520px] rounded-full bg-[#2563EB]/14 blur-[150px]"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full bg-[#10B981]/20 blur-[140px]"
      />
    </div>
  );
}
