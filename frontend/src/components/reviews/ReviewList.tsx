"use client";

import { Star, User, Edit3, Trash2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface ReviewListProps {
  reviews: any[];
  onEdit?: (review: any) => void;
  onDelete?: (reviewId: number) => void;
}

export default function ReviewList({ reviews, onEdit, onDelete }: ReviewListProps) {
  const { user } = useAuth();
  
  if (!reviews || reviews.length === 0) {
    return (
      <div className="text-center py-10 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No reviews yet. Be the first to share your experience!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review: any) => (
        <div
          key={review.id}
          className="rounded-2xl p-4 sm:p-6 space-y-3"
          style={{ backgroundColor: 'var(--bg-card)' }}
        >
          <div className="flex items-start justify-between gap-2 sm:gap-3">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <User className="h-4 w-4 sm:h-5 sm:w-5 text-brand-400" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {review.user?.display_name || 'Anonymous'}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {new Date(review.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              {user && user.id === review.user_id && (
                <div className="flex items-center gap-0.5 sm:gap-1 mr-1 sm:mr-2">
                  <button 
                    onClick={() => onEdit?.(review)}
                    className="p-1.5 rounded-lg hover:bg-[var(--bg-default)] text-[var(--text-muted)] hover:text-brand-500 transition-colors"
                    title="Edit Review"
                    aria-label="Edit Review"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => onDelete?.(review.id)}
                    className="p-1.5 rounded-lg hover:bg-[var(--bg-default)] text-[var(--text-muted)] hover:text-red-500 transition-colors"
                    title="Delete Review"
                    aria-label="Delete Review"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}
              <div className="flex items-center gap-1 shrink-0 px-2 py-1 sm:px-2.5 rounded-lg" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs sm:text-sm font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>{review.rating}.0</span>
              </div>
            </div>
          </div>
          {review.body && (
            <p className="text-sm leading-relaxed break-words" style={{ color: 'var(--text-muted)' }}>{review.body}</p>
          )}
        </div>
      ))}
    </div>
  );
}

