"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Stamp({
  text = "DO NOT DEPLOY",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <span
        className={`inline-block -rotate-6 rounded border-2 border-[var(--brick)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brick)] opacity-90 ${className}`}
      >
        {text}
      </span>
    );
  }

  return (
    <motion.span
      initial={{ scale: 1.4, rotate: -10, opacity: 0 }}
      whileInView={{ scale: 1, rotate: -6, opacity: 0.92 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block rounded border-2 border-dashed border-[var(--brick)] bg-[var(--brick)]/5 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brick)] ${className}`}
    >
      {text}
    </motion.span>
  );
}
