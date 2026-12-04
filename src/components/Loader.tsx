import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("portfolio_loaded");
    if (hasLoaded) {
      setLoading(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 4);
      });
    }, 35);

    const timer = setTimeout(() => {
      setProgress(100);
      setLoading(false);
      sessionStorage.setItem("portfolio_loaded", "true");
    }, 1100);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[#02030a]/95 backdrop-blur-xl px-4"
        >
          <div className="relative flex flex-col items-center gap-5">
            {/* Glowing background aura */}
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 opacity-70 blur-3xl animate-pulse" />

            {/* AP Badge Logo (always visible immediately, no opacity:0 on SSR) */}
            <div className="relative grid h-20 w-20 place-items-center rounded-2xl border border-blue-400/30 bg-gray-900/85 backdrop-blur-md shadow-[0_0_40px_rgba(59,130,246,0.28)]">
              <span className="text-3xl font-extrabold tracking-tighter bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                AP
              </span>
            </div>

            {/* Text branding */}
            <div className="text-center">
              <h2 className="text-lg font-semibold tracking-wide text-white">Ayushi Patel</h2>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-widest text-blue-400">
                AI Engineer Portfolio
              </p>
            </div>

            {/* Progress bar container */}
            <div className="relative h-1.5 w-44 overflow-hidden rounded-full bg-gray-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Loading status */}
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <span>Initializing Neural UI</span>
              <span className="font-semibold text-blue-400">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
