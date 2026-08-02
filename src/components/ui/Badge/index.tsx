interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'accent';
}

const badgeStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'border border-[color:var(--color-border)] bg-white/80 text-[color:var(--color-text-muted)]',
  success: 'border border-emerald-200 bg-emerald-100 text-emerald-900',
  warning: 'border border-amber-200 bg-amber-100 text-amber-900',
  danger: 'border border-rose-200 bg-rose-100 text-rose-900',
  accent: 'border border-[color:var(--color-accent-strong)] bg-[color:var(--color-accent)] text-stone-900',
};

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] ${badgeStyles[variant]}`}>{children}</span>;
}
