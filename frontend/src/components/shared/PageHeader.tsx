export default function PageHeader({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl space-y-1.5 sm:space-y-2">
        <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl" style={{ color: 'var(--text-primary)' }}>{title}</h1>
        {sub && <p className="text-base sm:text-lg" style={{ color: 'var(--text-muted)' }}>{sub}</p>}
      </div>
      {children}
    </header>
  );
}
