import { API_URL } from '@/lib/api';
import { MapPin, Calendar } from 'lucide-react';
import ReviewSection from '@/components/reviews/ReviewSection';
import WishlistButton from '@/components/shared/WishlistButton';
import CheckInButton from '@/components/shared/CheckInButton';
import VenueStats from '@/components/shared/VenueStats';
import DetailHeader from '@/components/shared/DetailHeader';
import { Facts, Fact } from '@/components/shared/Facts';
import EmptyState from '@/components/shared/EmptyState';

import { cookies } from 'next/headers';

async function getEvent(id: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    
    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}/events/${id}`, {
      cache: 'no-store',
      headers
    });
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
  } catch {
    return null;
  }
}

export default async function EventDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const response = await getEvent(resolvedParams.id);

  if (!response || !response.data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24">
        <EmptyState title="Event not found" body="It may have been removed, or the link is wrong." href="/events" cta="Back to events" />
      </div>
    );
  }

  const event = response.data;
  const reviews = response.reviews || [];
  const rating = parseFloat(String(event.average_rating));

  const formatDateFull = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const isOneDay = !event.end_date || event.event_date === event.end_date;
  
  const displayDate = isOneDay 
    ? formatDateFull(event.event_date)
    : `${new Date(event.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${new Date(event.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;

  return (
    <div className="pb-24">
      <DetailHeader
        backHref="/events"
        backLabel="All events"
        category={event.category}
        title={event.title}
        cover={event.cover_image_url}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden /> {displayDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden /> {event.area_name}
            </span>
            <VenueStats eventId={event.id} initialRating={rating} initialTotalReviews={event.total_reviews} />
          </>
        }
        actions={<WishlistButton eventId={event.id} initialIsWishlisted={event.is_wishlisted} showText={true} size="md" />}
      />

      <div className="mx-auto mt-8 sm:mt-12 grid max-w-7xl gap-8 sm:gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_22rem] lg:px-8">
        <div className="min-w-0 space-y-10 sm:space-y-14">
          <section className="space-y-3 sm:space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>About</h2>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed break-words" style={{ color: 'var(--text-muted)' }}>
              {event.description || 'No description yet.'}
            </p>
          </section>

          <section>
            <ReviewSection eventId={event.id} initialReviews={reviews} />
          </section>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-5 sm:space-y-6 rounded-2xl border p-5 sm:p-6" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}>
            <CheckInButton eventId={event.id} />

            <Facts>
              <Fact label="Date">{displayDate}</Fact>
              {event.start_time && (
                <Fact label="Time">
                  <span className="tabular-nums">{event.start_time}{event.end_time && ` to ${event.end_time}`}</span>
                </Fact>
              )}
              <Fact label="Location">{event.area_name}</Fact>
              {event.organiser_name && <Fact label="Organiser">{event.organiser_name}</Fact>}
              <Fact label="Rating">
                <VenueStats eventId={event.id} initialRating={rating} initialTotalReviews={event.total_reviews || 0} />
              </Fact>
            </Facts>
          </div>
        </aside>
      </div>
    </div>
  );
}
