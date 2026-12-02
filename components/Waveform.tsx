"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface WaveformProps {
  variant?: "hero" | "divider" | "footer";
  className?: string;
}

function buildOrganicWavePath(width: number, height: number, phase = 0, ampBoost = 0) {
  const mid = height / 2;
  const pts: string[] = [];
  const step = 4;
  for (let x = 0; x <= width; x += step) {
    const t = x / width;
    // Envelope tapers smoothly at both ends
    const env = Math.sin(t * Math.PI);
    const y =
      mid +
      env *
        (1 + ampBoost) *
        (Math.sin(t * 22 + phase) * 5.2 +
          Math.sin(t * 37 - phase * 0.7) * 2.1 +
          Math.cos(t * 13 + phase * 1.3) * 1.8);
    pts.push(`${x === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  return pts.join(" ");
}

export function Waveform({ variant = "divider", className = "" }: WaveformProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const [boost, setBoost] = useState(0);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const width = variant === "hero" ? 320 : variant === "footer" ? 260 : 180;
  const height = variant === "hero" ? 34 : 24;

  useEffect(() => {
    if (shouldReduceMotion || variant !== "hero") return;

    let rafId = 0;
    let lastTime = performance.now();
    let hidden = document.hidden;

    const onVisibility = () => {
      hidden = document.hidden;
      lastTime = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tick = (now: number) => {
      if (!hidden) {
        const dt = (now - lastTime) / 1000;
        lastTime = now;
        // 8s loop: 2*PI / 8 rad/s
        setPhase((p) => (p + dt * ((Math.PI * 2) / 8)) % (Math.PI * 2));
      } else {
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [shouldReduceMotion, variant]);

  useEffect(() => {
    if (shouldReduceMotion || variant !== "hero") return;
    const onMove = (e: MouseEvent) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const nextBoost = dist < 180 ? ((180 - dist) / 180) * 0.45 : 0;
      setBoost(nextBoost);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [shouldReduceMotion, variant]);

  const d = buildOrganicWavePath(width, height, phase, boost);

  if (variant === "divider") {
    return (
      <div className={`my-10 flex items-center gap-3 ${className}`} aria-hidden="true">
        <div className="h-px flex-1 bg-[var(--line)]" />
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
          {shouldReduceMotion ? (
            <path
              d={buildOrganicWavePath(width, height, 0.6, -0.25)}
              stroke="var(--marigold)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <motion.path
              d={buildOrganicWavePath(width, height, 0.6, -0.25)}
              stroke="var(--marigold)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 0.9 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </svg>
        <div className="h-px flex-1 bg-[var(--line)]" />
      </div>
    );
  }

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
    >
      {shouldReduceMotion ? (
        <path
          d={buildOrganicWavePath(width, height, 0, 0)}
          stroke="var(--marigold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <motion.path
          d={d}
          stroke="var(--marigold)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: 0.95 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </svg>
  );
}
