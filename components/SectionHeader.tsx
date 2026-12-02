export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--teal)]">
          {eyebrow}
        </p>
      )}
      <h1 className="text-[34px] font-normal leading-tight tracking-tight sm:text-[42px]">
        {title}
      </h1>
      {subtitle && (
        <p className="prose-width mt-3 text-base text-[var(--muted)] sm:text-[18px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
