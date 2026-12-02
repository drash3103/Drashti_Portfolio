"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const milestones = [
  { year: "2021", label: "B.Tech, Vadodara" },
  { year: "2023", label: "SIH Winner" },
  { year: "2024", label: "NTRO, New Delhi" },
  { year: "2025", label: "ISRO SAC" },
  { year: "2026", label: "Magdeburg, DE" },
];

export function JourneyLine() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <div ref={containerRef} className="paper-card p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--teal)]">
        fig. 01 — journey
      </p>
      <p className="mt-1 text-sm font-medium text-[var(--ink)]">
        Vadodara, IN → Magdeburg, DE
      </p>

      {/* Desktop vertical path */}
      <div className="mt-4 hidden lg:block">
        <div className="relative flex gap-4">
          <svg
            width="28"
            height="270"
            viewBox="0 0 28 220"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M 14 10 C 6 60, 22 110, 14 160 C 10 185, 14 200, 14 210"
              stroke="var(--line)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {shouldReduceMotion ? (
              <path
                d="M 14 10 C 6 60, 22 110, 14 160 C 10 185, 14 200, 14 210"
                stroke="var(--marigold)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <motion.path
                d="M 14 10 C 6 60, 22 110, 14 160 C 10 185, 14 200, 14 210"
                stroke="var(--marigold)"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            )}
            <circle cx="14" cy="10" r="4.5" fill="var(--teal)" />
            <circle cx="14" cy="210" r="4.5" fill="var(--marigold)" />
          </svg>

          <div className="flex flex-col justify-between py-1">
            {milestones.map((m) => (
              <div key={m.year}>
                <span className="font-mono text-[11px] text-[var(--marigold)]">
                  {m.year}
                </span>
                <p className="text-sm text-[var(--ink)]">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet horizontal path */}
      <div className="mt-4 lg:hidden">
        <svg
          width="100%"
          height="24"
          viewBox="0 0 300 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 8 12 Q 80 4, 150 12 T 292 12"
            stroke="var(--marigold)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <circle cx="8" cy="12" r="4" fill="var(--teal)" />
          <circle cx="292" cy="12" r="4" fill="var(--marigold)" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {milestones.map((m) => (
            <div key={m.year}>
              <span className="font-mono text-[11px] text-[var(--marigold)]">
                {m.year}
              </span>
              <p className="text-xs text-[var(--ink)]">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
