import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Photo from '@/components/landing/Photo';

/** Title block + wide rounded cover. Text sits on the page, never over the photo. */
export default function DetailHeader({
  backHref, backLabel, category, title, cover, meta, actions,
}: {
  backHref: string; backLabel: string; category?: string; title: string; cover?: string | null;
  meta?: React.ReactNode; actions?: React.ReactNode;
}) {
  return (
    <header className="mx-auto max-w-7xl space-y-5 sm:space-y-6 px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pt-10">
      <Link href={backHref} className="inline-flex items-center gap-2 text-sm hover:text-[var(--text-primary)]" style={{ color: 'var(--text-muted)', transition: 'color 160ms var(--ease-out)' }}>
        <ArrowLeft className="h-4 w-4" aria-hidden /> {backLabel}
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
        <div className="min-w-0 max-w-3xl space-y-2.5 sm:space-y-3">
          {category && <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--accent-brand)' }}>{category}</p>}
          <h1 className="text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl break-words" style={{ color: 'var(--text-primary)' }}>{title}</h1>
          {meta && <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 pt-1 text-sm sm:text-[15px]" style={{ color: 'var(--text-muted)' }}>{meta}</div>}
        </div>
        {actions && <div className="w-full sm:w-auto shrink-0">{actions}</div>}
      </div>

      <Photo src={cover} alt={title} className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] w-full rounded-2xl sm:rounded-3xl" />
    </header>
  );
}
