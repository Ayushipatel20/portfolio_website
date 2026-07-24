import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let hasLoaded = false;
    try {
      hasLoaded = !!sessionStorage.getItem("portfolio_loaded");
    } catch (e) {
      // Ignore storage access errors in restricted iframe/browser environments
    }

    if (hasLoaded) {
      setLoading(false);
      return;
    }

    // Smooth count-up progression
    let start = 0;
    const duration = 1400; // 1.4s
    const intervalTime = 16;
    const totalSteps = Math.max(Math.floor(duration / intervalTime), 1);
    
    const timer = setInterval(() => {
      start += 1;
      const progressVal = Math.min(Math.round((start / totalSteps) * 100), 100);
      setProgress(progressVal);

      if (start >= totalSteps) {
        clearInterval(timer);
        setTimeout(() => {
          setLoading(false);
          try {
            sessionStorage.setItem("portfolio_loaded", "true");
          } catch (e) {
            // Ignore storage access errors
          }
        }, 250);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(8px)", y: -20 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709]"
        >
          {/* Decorative Glowing Backdrop */}
          <div className="absolute h-[350px] w-[350px] rounded-full bg-brand/10 blur-[80px] animate-pulse" />
          <div className="absolute h-[250px] w-[250px] rounded-full bg-brand-3/5 blur-[100px] animate-pulse delay-700" />

          <div className="relative flex flex-col items-center gap-8">
            {/* Spinning Aura Frame */}
            <div className="relative h-28 w-28 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-white/5 border-t-brand"
                style={{ padding: 2 }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-dashed border-white/5 border-r-brand-2"
              />

              {/* Logo Initials */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-[0_0_40px_rgba(139,92,246,0.1)]"
              >
                <span 
                  className="text-3xl font-bold tracking-tighter text-gradient"
                >
                  AP
                </span>
              </motion.div>
            </div>

            {/* Progress Percentage Counter */}
            <div className="flex flex-col items-center gap-1.5 z-10">
              <motion.span 
                className="text-4xl font-bold font-mono tracking-tight text-white/90"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {progress}%
              </motion.span>
              <div className="h-[2px] w-32 rounded-full bg-white/5 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-brand to-brand-3"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-2 font-medium">
                Initializing Environment
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
