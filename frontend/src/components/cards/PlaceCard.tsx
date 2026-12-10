'use client';

import { Star } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import WishlistButton from '../shared/WishlistButton';

interface PlaceProps {
  place: {
    id: number;
    name: string;
    category: string;
    area_name: string;
    cover_image_url: string;
    average_rating: number | string;
    budget_tier: string;
    budget_label?: string;
    budget_range?: string;
    total_reviews: number;
    is_wishlisted?: boolean;
  };
}

export default function PlaceCard({ place }: PlaceProps) {
  const rating = parseFloat(String(place.average_rating));
  const hasRating = !isNaN(rating) && rating > 0;
  const [failed, setFailed] = useState(!place.cover_image_url);
  const meta = [place.area_name, place.category, place.budget_tier].filter(Boolean).join(', ');

  return (
    <Link href={`/places/${place.id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl" style={{ backgroundColor: 'var(--bg-elevated)' }}>
        {!failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={place.cover_image_url}
            alt={place.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute right-3 top-3 z-20">
          <WishlistButton placeId={place.id} initialIsWishlisted={place.is_wishlisted} />
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            className="line-clamp-1 font-display text-lg font-semibold leading-snug group-hover:text-[var(--accent-brand)]"
            style={{ color: 'var(--text-primary)', transition: 'color 160ms var(--ease-out)' }}
          >
            {place.name}
          </h3>
          <p className="mt-0.5 truncate text-sm" style={{ color: 'var(--text-muted)' }}>{meta}</p>
        </div>
        <p className="flex shrink-0 items-center gap-1 pt-0.5 text-sm font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
          {hasRating ? (
            <>
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden />
              {rating.toFixed(1)}
              <span className="font-normal" style={{ color: 'var(--text-muted)' }}>({place.total_reviews})</span>
            </>
          ) : (
            <span className="font-normal" style={{ color: 'var(--text-muted)' }}>New</span>
          )}
        </p>
      </div>
    </Link>
  );
}
