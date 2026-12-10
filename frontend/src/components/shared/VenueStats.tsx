"use client";

import { API_URL } from '@/lib/api';
import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

interface VenueStatsProps {
  placeId?: number;
  eventId?: number;
  initialRating: number;
  initialTotalReviews: number;
}

export default function VenueStats({ placeId, eventId, initialRating, initialTotalReviews }: VenueStatsProps) {
  const [rating, setRating] = useState(initialRating);
  const [totalReviews, setTotalReviews] = useState(initialTotalReviews);

  const fetchStats = async () => {
    try {
      const type = placeId ? 'places' : 'events';
      const id = placeId || eventId;
      const res = await fetch(`${API_URL}/${type}/${id}`, { cache: 'no-store' });
      if (res.ok) {
        const result = await res.json();
        setRating(parseFloat(result.data.average_rating));
        setTotalReviews(result.data.total_reviews);
      }
    } catch (error) {
      console.error("Failed to fetch venue stats", error);
    }
  };

  useEffect(() => {
    const handleRefresh = () => {
      fetchStats();
    };

    window.addEventListener('refresh-venue-stats', handleRefresh);
    return () => window.removeEventListener('refresh-venue-stats', handleRefresh);
  }, [placeId, eventId]);

  return (
    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl backdrop-blur-md whitespace-nowrap" style={{ backgroundColor: 'var(--bg-elevated)' }}>
      <Star className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400 fill-amber-400 shrink-0" />
      <span className="text-base sm:text-xl font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
        {isNaN(rating) || rating === 0 ? '—' : rating.toFixed(1)}
      </span>
      <span className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
        ({totalReviews} reviews)
      </span>
    </div>
  );
}

