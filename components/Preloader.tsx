"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Terminal, ShieldCheck } from "lucide-react";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [currentTask, setCurrentTask] = useState("Initializing Core...");

  const tasks = [
    "Fetching Components...",
    "Optimizing Assets...",
    "Injecting UI Layers...",
    "Node Connection...",
    "Environment Ready",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Memberi sedikit jeda di 100% agar user bisa melihat status "Ready"
          setTimeout(() => setIsActive(false), 600);
          return 100;
        }
        const taskIndex = Math.floor((prev / 100) * tasks.length);
        if (tasks[taskIndex]) setCurrentTask(tasks[taskIndex]);
        return prev + 1;
      });
    }, 30); // Sedikit lebih cepat untuk UX yang lebih baik

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: "-100%", // Animasi Swipe ke atas
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] bg-white flex items-center justify-center overflow-hidden"
        >
          {/* 1. Static Glow Background (Tanpa pergerakan agar fokus) */}
          <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-blue-50 blur-[150px] opacity-60"></div>
          <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-purple-50 blur-[150px] opacity-60"></div>

          {/* 2. Main Console Window */}
          <div className="relative w-full max-w-[460px] px-6">
            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-[#121418] rounded-2xl shadow-[0_40px_100px_rgba(0,0,0,0.15)] overflow-hidden border border-gray-800"
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#1c1f24] border-b border-white/5">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></span>
                </div>
                <div className="flex items-center gap-2 text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  <Terminal size={10} className="text-blue-500" />{" "}
                  boot_sequence.log
                </div>
              </div>

              {/* Console Body */}
              <div className="p-7 font-mono">
                {/* Brand Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                    <Code2 size={20} />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-white text-[13px] font-bold tracking-tight">
                      RIYAN PRADANA PORTFOLIO
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">
                        Production Build v1.0
                      </span>
                    </div>
                  </div>
                </div>

                {/* Loading Status Section */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] text-gray-500 uppercase font-bold tracking-widest">
                        Process Status
                      </span>
                      <span className="text-[11px] text-emerald-400 font-bold min-w-[150px]">
                        {currentTask}
                      </span>
                    </div>
                    <span className="text-xl text-white font-black">
                      {progress}%
                    </span>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Verification Footer */}
                <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={12} className="text-emerald-500/60" />
                    <span className="text-[8px] text-gray-500 uppercase font-black tracking-widest">
                      Node: Denpasar, ID
                    </span>
                  </div>
                  <span className="text-[8px] text-gray-600 font-bold uppercase tracking-tighter">
                    Status: Running_Stable
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Hint Text di bawah Window */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center mt-6 text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em]"
            >
              Building the future{" "}
              <span className="text-blue-500">one pixel</span> at a time
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
