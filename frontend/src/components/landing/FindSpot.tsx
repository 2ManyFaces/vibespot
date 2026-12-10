'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function FindSpot() {
  const router = useRouter();
  const [q, setQ] = useState('');

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(q.trim() ? `/places?search=${encodeURIComponent(q.trim())}` : '/places');
      }}
      className="flex flex-col gap-2 rounded-2xl border p-2 focus-within:border-[var(--accent-brand)] sm:flex-row sm:items-center sm:rounded-full sm:pl-5"
      style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', transition: 'border-color 200ms var(--ease-out)' }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 pl-2.5 sm:pl-0">
        <Search className="h-5 w-5 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden />
        <label htmlFor="hero-search" className="sr-only">Search places in Dhaka</label>
        <input
          id="hero-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Café, rooftop, something old…"
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none"
          style={{ color: 'var(--text-primary)' }}
        />
      </div>
      <button
        type="submit"
        className="w-full shrink-0 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500 active:scale-[0.97] sm:w-auto sm:rounded-full"
        style={{ transition: 'background-color 160ms var(--ease-out), transform 160ms var(--ease-out)' }}
      >
        Find a spot
      </button>
    </form>
  );
}
