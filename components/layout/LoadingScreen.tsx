"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("intro-played")) {
      setDone(true);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 18 + 6;
        if (next >= 100) {
          clearInterval(interval);
          window.setTimeout(() => {
            setDone(true);
            sessionStorage.setItem("intro-played", "1");
          }, 350);
          return 100;
        }
        return next;
      });
    }, 140);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: -40, transition: { duration: 0.5 } }}
            className="flex flex-col items-center gap-6"
          >
            <span className="font-display text-sm tracking-[0.3em] text-muted uppercase">
              Portfolio
            </span>
            <div className="text-6xl font-display font-semibold tabular-nums tracking-tight">
              {Math.min(100, Math.floor(progress))}
              <span className="text-2xl text-accent">%</span>
            </div>
            <div className="h-[2px] w-56 bg-white/10 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-accent to-secondary"
                style={{ width: `${Math.min(100, progress)}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
