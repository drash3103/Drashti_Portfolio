"use client";

export interface MetricReadoutProps {
  label: string;
  valueDisplay: string;
  /** 0..100 fill percentage on the track bar */
  fillPct?: number;
  /** 0..100 target tick position */
  targetPct?: number;
  targetLabel?: string;
  status?: "pass" | "fail" | "neutral";
}

export function MetricReadout({
  label,
  valueDisplay,
  fillPct,
  targetPct,
  targetLabel,
  status = "neutral",
}: MetricReadoutProps) {
  const barColor =
    status === "pass"
      ? "var(--teal)"
      : status === "fail"
      ? "var(--brick)"
      : "var(--marigold)";

  const valueColor =
    status === "pass"
      ? "text-[var(--teal)]"
      : status === "fail"
      ? "text-[var(--brick)]"
      : "text-[var(--ink)]";

  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-3">
      <div className="flex flex-col gap-0.5">
        <span className="font-mono text-[11px] uppercase leading-snug tracking-[0.06em] text-[var(--muted)]">
          {label}
        </span>
        {targetLabel && (
          <span className="font-mono text-[10px] text-[var(--muted)]">
            target {targetLabel}
          </span>
        )}
      </div>

      <p className={`mt-1 font-mono text-base font-semibold ${valueColor}`}>
        {valueDisplay}
      </p>

      {typeof fillPct === "number" && (
        <div className="relative mt-2 h-1.5 w-full rounded-full bg-[var(--line)]/70">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.max(4, Math.min(100, fillPct))}%`,
              backgroundColor: barColor,
            }}
          />
          {typeof targetPct === "number" && (
            <span
              aria-hidden="true"
              className="absolute -top-1 h-3.5 w-[2px] rounded-full bg-[var(--ink)]/70"
              style={{ left: `${Math.max(0, Math.min(99, targetPct))}%` }}
            />
          )}
        </div>
      )}
    </div>
  );
}
