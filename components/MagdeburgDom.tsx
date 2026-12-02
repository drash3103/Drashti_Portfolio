"use client";

import { useEffect, useRef, useState } from "react";

/** Line drawing of the Magdeburger Dom above the Elbe, sketched in on scroll. */

const ink: string[] = [
  // Ground
  "M 380 130 H 660",
  // West towers
  "M 418 130 V 50 H 442 V 130",
  "M 418 50 L 430 12 L 442 50",
  "M 430 12 V 3 M 427 6.5 H 433",
  "M 458 130 V 50 H 482 V 130",
  "M 458 50 L 470 12 L 482 50",
  "M 470 12 V 3 M 467 6.5 H 473",
  "M 418 95 H 442 M 458 95 H 482",
  "M 426 82 V 72 Q 430 65 434 72 V 82",
  "M 466 82 V 72 Q 470 65 474 72 V 82",
  "M 426 118 V 108 Q 430 101 434 108 V 118",
  "M 466 118 V 108 Q 470 101 474 108 V 118",
  // Façade between towers
  "M 442 72 L 450 62 L 458 72",
  "M 445 130 V 114 Q 450 105 455 114 V 130",
  // Nave
  "M 482 92 L 488 80 H 594 L 600 92",
  "M 482 92 H 600 V 130",
  "M 500 92 V 130 M 520 92 V 130 M 540 92 V 130 M 560 92 V 130 M 580 92 V 130",
  "M 507 122 V 106 Q 510 99 513 106 V 122",
  "M 527 122 V 106 Q 530 99 533 106 V 122",
  "M 547 122 V 106 Q 550 99 553 106 V 122",
  "M 567 122 V 106 Q 570 99 573 106 V 122",
  "M 587 122 V 106 Q 590 99 593 106 V 122",
  // Apse
  "M 600 98 Q 622 98 622 118 V 130",
  // Tree trunks
  "M 396 130 V 121 M 640 130 V 122",
];

const trees = [
  { cx: 396, cy: 113, r: 8 },
  { cx: 640, cy: 115, r: 7 },
];

// Seamless periodic wave (period 40) wider than the drawing so it can scroll.
function riverPath(y: number, amp: number, offset = 0) {
  const parts: string[] = [`M ${340 + offset} ${y}`];
  for (let x = 340 + offset; x < 720; x += 40) parts.push(`q 10 ${-amp} 20 0 t 20 0`);
  return parts.join(" ");
}

export function MagdeburgDom({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="380 -6 280 162"
      role="img"
      aria-label="Line drawing of Magdeburg Cathedral above the river Elbe"
      className={`sketch block h-auto w-full text-[var(--ink)] ${visible ? "is-visible" : ""} ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <clipPath id="dom-elbe-clip">
          <rect x="380" y="132" width="280" height="24" />
        </clipPath>
      </defs>

      <g stroke="currentColor" strokeWidth="1.4" opacity="0.75">
        {ink.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength={1}
            className="sk-draw"
            style={{ animationDelay: `${(i * 0.04).toFixed(2)}s` }}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>

      <g stroke="var(--teal)" strokeWidth="1.4">
        {trees.map((t, i) => (
          <circle
            key={i}
            {...t}
            pathLength={1}
            className="sk-draw"
            style={{ animationDelay: `${0.6 + i * 0.1}s` }}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>

      {/* Rose window */}
      <circle
        cx="450"
        cy="79"
        r="5"
        stroke="var(--marigold)"
        strokeWidth="1.4"
        className="sk-fade"
        style={{ animationDelay: "1.1s" }}
        vectorEffect="non-scaling-stroke"
      />

      {/* The Elbe */}
      <g clipPath="url(#dom-elbe-clip)">
        <path
          d={riverPath(140, 3)}
          stroke="var(--teal)"
          strokeWidth="1.5"
          opacity="0.8"
          vectorEffect="non-scaling-stroke"
          className="elbe-flow"
        />
        <path
          d={riverPath(149, 2.2, 20)}
          stroke="var(--teal)"
          strokeWidth="1.2"
          opacity="0.4"
          vectorEffect="non-scaling-stroke"
          className="elbe-flow elbe-flow-slow"
        />
      </g>
    </svg>
  );
}
