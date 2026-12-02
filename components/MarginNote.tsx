export function MarginNote({
  children,
  arrowDirection = "left",
  className = "",
}: {
  children: React.ReactNode;
  arrowDirection?: "left" | "down-left";
  className?: string;
}) {
  return (
    <aside
      className={`font-mono text-xs uppercase tracking-[0.06em] text-[var(--muted)] ${className}`}
    >
      <div className="inline-flex items-start gap-2">
        {arrowDirection === "down-left" ? (
          <svg
            width="22"
            height="18"
            viewBox="0 0 22 18"
            fill="none"
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[var(--marigold)]"
          >
            <path
              d="M 20 2 Q 12 2, 6 14 M 6 14 L 5 8 M 6 14 L 11 12"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            width="20"
            height="12"
            viewBox="0 0 20 12"
            fill="none"
            aria-hidden="true"
            className="mt-1 shrink-0 text-[var(--marigold)]"
          >
            <path
              d="M 19 6 Q 11 4, 2 6 M 2 6 L 6 2.5 M 2 6 L 6 9.5"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        <span className="normal-case tracking-normal text-[12px] leading-snug">
          {children}
        </span>
      </div>
    </aside>
  );
}
