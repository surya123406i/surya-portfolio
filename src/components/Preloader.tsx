"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";

export function Preloader() {
  const [visible, setVisible] = useState(false);

  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    if (reducedMotion) return;
    try {
      if (sessionStorage.getItem("hikaru-preloaded")) return;
      sessionStorage.setItem("hikaru-preloaded", "1");
    } catch {
      // ignore storage restriction
    }

    const startTimer = setTimeout(() => {
      setVisible(true);
    }, 0);
    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 480);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(hideTimer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center bg-white"
        >
          <span className="font-display text-lg font-bold tracking-tight text-[#111111]">
            Hikaru
          </span>
          <div className="mt-3 h-[1.5px] w-32 overflow-hidden rounded-full bg-[#DADADA]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-[#111111]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
