/** Plain wordmark: DrashtiJoshi. */
export function DJLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`text-xl tracking-tight text-[var(--ink)] ${className}`}
      style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
    >
      DrashtiJoshi
    </span>
  );
}
