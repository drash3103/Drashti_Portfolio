"use client";

import { useEffect, useState } from "react";
import { MapPin, Moon, Sun } from "lucide-react";

const TZ = "Europe/Berlin";

function readTime() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
  const zone =
    new Intl.DateTimeFormat("en-GB", { timeZone: TZ, timeZoneName: "short" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value ?? "CET";
  const hour = Number(time.slice(0, 2));
  return { time, zone, isDay: hour >= 7 && hour < 19 };
}

/** Live local time in Magdeburg, with coordinates. */
export function MagdeburgClock({ className = "" }: { className?: string }) {
  const [state, setState] = useState<ReturnType<typeof readTime> | null>(null);

  useEffect(() => {
    setState(readTime());
    const id = setInterval(() => setState(readTime()), 15_000);
    return () => clearInterval(id);
  }, []);

  const Icon = state && !state.isDay ? Moon : Sun;

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] ${className}`}
    >
      <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
        <MapPin className="h-3.5 w-3.5 text-[var(--marigold)]" />
        Magdeburg, DE
      </span>
      <span aria-hidden="true" className="text-[var(--line)]">
        /
      </span>
      <span>52.12° N · 11.63° E</span>
      <span aria-hidden="true" className="text-[var(--line)]">
        /
      </span>
      <span className="inline-flex items-center gap-1.5" aria-live="off">
        <Icon className="h-3.5 w-3.5 text-[var(--teal)]" />
        <span className="tabular-nums text-[var(--ink)]">
          {state ? state.time : "--:--"}
        </span>
        <span>{state ? state.zone : "CET"} local</span>
      </span>
    </div>
  );
}
