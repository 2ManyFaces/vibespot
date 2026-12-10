"use client";

import { useState, useEffect } from 'react';
import { Search, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DHAKA_THANAS } from '@/constants/areas';

interface FilterProps {
  type: 'places' | 'events';
}

const SORTS = [
  { id: 'default', label: 'Default' },
  { id: 'rating_desc', label: 'Top rated first' },
  { id: 'rating_asc', label: 'Lowest rated first' },
];

const chip = (active: boolean) =>
  `shrink-0 rounded-full border px-4 py-2 text-sm font-medium active:scale-[0.97] ${
    active
      ? 'border-transparent bg-brand-600 text-white'
      : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-brand)] hover:text-[var(--text-primary)]'
  }`;
const chipMotion = { transition: 'background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), color 160ms var(--ease-out), transform 160ms var(--ease-out)' };

export default function CompactFilters({ type }: FilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [area, setArea] = useState(searchParams.get('area') || 'All');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'default');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (search) params.set('search', search); else params.delete('search');
      if (category !== 'All') params.set('category', category); else params.delete('category');
      if (area !== 'All') params.set('area', area); else params.delete('area');
      if (sortBy !== 'default') params.set('sort', sortBy); else params.delete('sort');

      router.push(`/${type}?${params.toString()}`, { scroll: false });
    }, 500);
    return () => clearTimeout(timeout);
  }, [search, category, area, sortBy, router, type, searchParams]);

  const categories = type === 'places'
    ? ['All', 'Food & Drinks', 'Entertainment', 'Culture', 'Landmarks & Heritage', 'Outdoors', 'Cinema & Screenings', 'Shopping']
    : ['All', 'Culture', 'Food & Drinks', 'Entertainment', 'Festivals', 'Music'];

  const areas = ['All', ...DHAKA_THANAS];
  const activeCount = (area !== 'All' ? 1 : 0) + (sortBy !== 'default' ? 1 : 0);
  const anyActive = activeCount > 0 || category !== 'All' || search !== '';

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div
          className="flex flex-1 items-center gap-3 rounded-full border px-5 focus-within:border-[var(--accent-brand)]"
          style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--border)', transition: 'border-color 200ms var(--ease-out)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden />
          <label htmlFor={`${type}-search`} className="sr-only">Search {type}</label>
          <input
            id={`${type}-search`}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent py-3 text-[15px] outline-none"
            style={{ color: 'var(--text-primary)' }}
            placeholder={`Search ${type}`}
          />
          {search && (
            <button onClick={() => setSearch('')} aria-label="Clear search" className="shrink-0" style={{ color: 'var(--text-muted)' }}>
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-[15px] font-medium hover:border-[var(--accent-brand)] active:scale-[0.97]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-primary)', backgroundColor: 'var(--bg-card)', ...chipMotion }}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          Filters
          {activeCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-xs font-semibold tabular-nums text-white">{activeCount}</span>
          )}
          <ChevronDown className={`h-4 w-4 ${isOpen ? 'rotate-180' : ''}`} style={{ transition: 'transform 200ms var(--ease-out)' }} aria-hidden />
        </button>
      </div>

      {/* Categories: the most-used filter stays in view */}
      <div className="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Category">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={chip(category === c)} style={chipMotion}>
            {c}
          </button>
        ))}
      </div>

      {isOpen && (
        <div className="grid gap-6 sm:gap-8 rounded-2xl border p-4 sm:p-6 md:grid-cols-[2fr_1fr]" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}>
          <fieldset className="min-w-0">
            <legend className="mb-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Area</legend>
            <div className="custom-scrollbar flex max-h-44 flex-wrap gap-2 overflow-y-auto pr-1 sm:pr-2">
              {areas.map((a) => (
                <button key={a} onClick={() => setArea(a)} aria-pressed={area === a} className={chip(area === a)} style={chipMotion}>
                  {a}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="mb-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Sort by</legend>
            <div className="flex flex-col gap-1.5">
              {SORTS.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setSortBy(o.id)}
                  aria-pressed={sortBy === o.id}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm hover:bg-[var(--bg-elevated)]"
                  style={{ color: sortBy === o.id ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: sortBy === o.id ? 600 : 400, transition: 'background-color 160ms var(--ease-out)' }}
                >
                  {o.label}
                  {sortBy === o.id && <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--accent-brand)' }} />}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-wrap justify-end gap-2 md:col-span-2">
            {anyActive && (
              <button
                onClick={() => { setCategory('All'); setArea('All'); setSearch(''); setSortBy('default'); }}
                className="rounded-full px-5 py-2 text-sm font-medium hover:text-[var(--text-primary)]"
                style={{ color: 'var(--text-muted)' }}
              >
                Reset all
              </button>
            )}
            <button onClick={() => setIsOpen(false)} className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-500 active:scale-[0.97]" style={chipMotion}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
