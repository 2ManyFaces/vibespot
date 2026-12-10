export function Facts({ children }: { children: React.ReactNode }) {
  return <dl className="divide-y divide-[var(--border)]">{children}</dl>;
}

export function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 text-sm sm:gap-6 sm:py-3.5 sm:text-[15px]" style={{ borderColor: 'var(--border)' }}>
      <dt className="shrink-0" style={{ color: 'var(--text-muted)' }}>{label}</dt>
      <dd className="min-w-0 break-words text-right font-medium" style={{ color: 'var(--text-primary)' }}>{children}</dd>
    </div>
  );
}
