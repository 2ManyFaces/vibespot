import Link from 'next/link';

export default function EmptyState({ title, body, href, cta }: { title: string; body: string; href?: string; cta?: string }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-2xl border border-dashed px-5 py-10 sm:items-center sm:px-6 sm:py-14 sm:text-center" style={{ borderColor: 'var(--border)' }}>
      <p className="font-display text-xl sm:text-2xl font-semibold" style={{ color: 'var(--text-primary)' }}>{title}</p>
      <p className="max-w-sm text-sm sm:text-[15px]" style={{ color: 'var(--text-muted)' }}>{body}</p>
      {href && cta && (
        <Link href={href} className="mt-4 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-500 active:scale-[0.97]" style={{ transition: 'background-color 160ms var(--ease-out), transform 160ms var(--ease-out)' }}>
          {cta}
        </Link>
      )}
    </div>
  );
}
