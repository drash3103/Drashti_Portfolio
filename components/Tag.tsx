import Link from "next/link";

export function Tag({
  label,
  href,
}: {
  label: string;
  href?: string;
}) {
  const classes =
    "inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--marigold)]/50 hover:bg-[var(--marigold)]/10 hover:text-[var(--ink)]";

  if (href) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  return <span className={classes}>{label}</span>;
}
