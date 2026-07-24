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
        return prev + 5;
      });
    }, 60);

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("portfolio_loaded", "true");
    }, 1500);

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
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] grid place-items-center bg-background/95 backdrop-blur-xl"
        >
          <div className="relative flex flex-col items-center gap-6 px-4">
            {/* Glowing background aura */}
            <div className="absolute -inset-10 bg-gradient-to-r from-violet-600/20 via-indigo-600/20 to-pink-600/20 blur-3xl rounded-full opacity-60 animate-pulse pointer-events-none" />

            {/* AP Badge Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative grid h-20 w-20 place-items-center rounded-2xl border border-white/15 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-md shadow-[0_0_40px_rgba(99,102,241,0.2)]"
            >
              <span className="text-3xl font-extrabold tracking-tighter bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                AP
              </span>
            </motion.div>

            {/* Text branding */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-center"
            >
              <h2 className="text-lg font-semibold tracking-wide text-foreground">
                Ayushi Patel
              </h2>
              <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase mt-0.5">
                Portfolio
              </p>
            </motion.div>

            {/* Progress bar container */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "160px" }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="h-1.5 rounded-full bg-white/10 overflow-hidden relative"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </motion.div>

            {/* Loading status dot animation */}
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground/80">
              <span>Initializing</span>
              <span className="text-indigo-400 font-semibold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

