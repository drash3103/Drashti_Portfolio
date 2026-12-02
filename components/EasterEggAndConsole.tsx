"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function EasterEggAndConsole() {
  const [toast, setToast] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    console.log(
      `%c  ∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿
  Hi! Like what you see? joshidrashti65@gmail.com
  Hallo aus Magdeburg 👋  (psst: try typing "namaste" or "hallo")`,
      "color: #C77A12; font-family: monospace; font-size: 12px;"
    );

    let buffer = "";
    let timer: ReturnType<typeof setTimeout> | undefined;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-7);
        let message: string | null = null;
        if (buffer.endsWith("namaste")) message = "નમસ્તે! Thanks for visiting 🙏";
        else if (buffer.endsWith("hallo")) message = "Hallo aus Magdeburg! Schön, dass du da bist 👋";
        if (message) {
          setToast(message);
          buffer = "";
          if (timer) clearTimeout(timer);
          timer = setTimeout(() => setToast(null), 3500);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-full border border-[var(--marigold)]/40 bg-[var(--surface)] px-4 py-2 text-sm text-[var(--ink)] shadow-lg"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
