"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("riyan_boot_done");
    if (seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => {
      sessionStorage.setItem("riyan_boot_done", "1");
      setVisible(false);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-[9999] bg-[#080D1A] flex items-center justify-center"
        >
          <div className="flex items-center gap-3 font-mono text-sm text-[#00C9FF]">
            <Terminal size={20} className="animate-pulse" />
            <span>Initializing RIYAN.DEV ...</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
