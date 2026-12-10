'use client';

import { Star } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import WishlistButton from '../shared/WishlistButton';

interface EventProps {
  event: {
    id: number;
    title: string;
    category: string;
    area_name: string;
    cover_image_url: string;
    event_date: string;
    end_date?: string;
    start_time: string;
    is_wishlisted?: boolean;
    average_rating: number | string;
    total_reviews: number;
  };
}

export default function EventCard({ event }: EventProps) {
  const [failed, setFailed] = useState(!event.cover_image_url);
  const start = new Date(event.event_date);
  const isOneDay = !event.end_date || event.event_date === event.end_date;
  const short = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const when = isOneDay ? short(start) : `${short(start)} to ${short(new Date(event.end_date!))}`;
  const time = event.start_time?.slice(0, 5);
  const rating = Number(event.average_rating);

  return (
    <Link href={`/events/${event.id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
        {!failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.cover_image_url}
            alt={event.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}

        {/* Date chip */}
        <div className="absolute left-3 top-3 rounded-xl px-3 py-1.5 text-center leading-none" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)' }}>
          <span className="block font-display text-xl font-bold tabular-nums">{start.getUTCDate()}</span>
          <span className="mt-0.5 block text-xs" style={{ color: 'var(--text-muted)' }}>
            {start.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })}
          </span>
        </div>

        <div className="absolute right-3 top-3 z-20">
          <WishlistButton eventId={event.id} initialIsWishlisted={event.is_wishlisted} />
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            className="line-clamp-1 font-display text-lg font-semibold leading-snug group-hover:text-[var(--accent-brand)]"
            style={{ color: 'var(--text-primary)', transition: 'color 160ms var(--ease-out)' }}
          >
            {event.title}
          </h3>
          <p className="mt-0.5 truncate text-sm tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {[when, time, event.area_name].filter(Boolean).join(', ')}
          </p>
        </div>
        {rating > 0 && (
          <p className="flex shrink-0 items-center gap-1 pt-0.5 text-sm font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden />
            {rating.toFixed(1)}
          </p>
        )}
      </div>
    </Link>
  );
}
