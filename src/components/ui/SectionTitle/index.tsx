interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-10 flex items-start justify-between gap-4">
      <div>
        {subtitle ? <p className="text-[11px] uppercase tracking-[0.36em] text-[color:var(--color-text-muted)]">{subtitle}</p> : null}
        <h2 className="mt-3 font-serif text-3xl font-semibold leading-none text-[color:var(--color-text)] sm:text-4xl">{title}</h2>
      </div>
      <div className="hidden h-px w-20 bg-[color:var(--color-accent)] sm:block" />
    </div>
  );
}
