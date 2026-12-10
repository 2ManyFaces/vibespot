import { API_URL } from '@/lib/api';
import { Star, MapPin, Navigation } from 'lucide-react';
import ReviewSection from '@/components/reviews/ReviewSection';
import WishlistButton from '@/components/shared/WishlistButton';
import CheckInButton from '@/components/shared/CheckInButton';
import DetailHeader from '@/components/shared/DetailHeader';
import { Facts, Fact } from '@/components/shared/Facts';
import EmptyState from '@/components/shared/EmptyState';
import PlaceCard from '@/components/cards/PlaceCard';

import { cookies } from 'next/headers';

async function getSimilar(category: string, id: number) {
  try {
    const res = await fetch(`${API_URL}/places?category=${encodeURIComponent(category)}`, { cache: 'no-store' });
    if (!res.ok) return [];
    const json = await res.json();
    return (json.data || []).filter((p: any) => p.id !== id).slice(0, 3);
  } catch {
    return [];
  }
}

async function getPlace(id: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}/places/${id}`, {
      cache: 'no-store',
      headers
    });
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
  } catch {
    return null;
  }
}

export default async function PlaceDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const response = await getPlace(resolvedParams.id);

  if (!response || !response.data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24">
        <EmptyState title="Place not found" body="It may have been removed, or the link is wrong." href="/places" cta="Back to places" />
      </div>
    );
  }

  const place = response.data;
  const reviews = response.reviews || [];
  const rating = parseFloat(String(place.average_rating));

  // Parse tags safely — might be a JSON string or already an array
  let tags: string[] = [];
  try {
    if (Array.isArray(place.tags)) {
      tags = place.tags;
    } else if (typeof place.tags === 'string') {
      tags = JSON.parse(place.tags);
    }
  } catch {
    tags = [];
  }

  // Parse operating hours safely
  let operatingHours: Record<string, string> = {};
  try {
    if (typeof place.operating_hours === 'object' && place.operating_hours !== null) {
      operatingHours = place.operating_hours;
    } else if (typeof place.operating_hours === 'string') {
      operatingHours = JSON.parse(place.operating_hours);
    }
  } catch {
    operatingHours = {};
  }

  const similar = await getSimilar(place.category, place.id);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Asia/Dhaka' });
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address || place.area_name}`)}`;
  const ratingText = isNaN(rating) || rating === 0 ? null : rating.toFixed(1);
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="pb-24">
      <DetailHeader
        backHref="/places"
        backLabel="All places"
        category={place.category}
        title={place.name}
        cover={place.cover_image_url}
        meta={
          <>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
              <strong style={{ color: 'var(--text-primary)' }}>{ratingText ?? 'New'}</strong>
              {ratingText && <span>({place.total_reviews} reviews)</span>}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden /> {place.area_name}, {place.area_zone}
            </span>
          </>
        }
        actions={<WishlistButton placeId={place.id} initialIsWishlisted={place.is_wishlisted} showText={true} size="md" />}
      />

      <div className="mx-auto mt-8 sm:mt-12 grid max-w-7xl gap-8 sm:gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_22rem] lg:px-8">
        <div className="min-w-0 space-y-10 sm:space-y-14">
          <section className="space-y-3 sm:space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>About</h2>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed break-words" style={{ color: 'var(--text-muted)' }}>
              {place.description || 'No description yet.'}
            </p>
            {tags.length > 0 && (
              <ul className="flex flex-wrap gap-2 pt-2">
                {tags.map((tag: string) => (
                  <li key={tag} className="rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs sm:text-sm" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {Object.keys(operatingHours).length > 0 && (
            <section className="space-y-4 sm:space-y-5">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>Opening hours</h2>
              <dl className="grid max-w-2xl gap-x-8 gap-y-1 sm:grid-cols-2">
                {days.map((day) => {
                  const isToday = day === today;
                  const closed = operatingHours[day]?.includes('Closed');
                  return (
                    <div
                      key={day}
                      className="flex items-baseline justify-between gap-3 rounded-xl px-3 sm:px-4 py-2.5 text-sm sm:text-[15px]"
                      style={{ backgroundColor: isToday ? 'var(--bg-card)' : 'transparent' }}
                    >
                      <dt className="shrink-0" style={{ color: isToday ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: isToday ? 600 : 400 }}>
                        {day}{isToday && ' (today)'}
                      </dt>
                      <dd className="text-right tabular-nums" style={{ color: closed ? 'var(--color-accent)' : 'var(--text-primary)' }}>
                        {operatingHours[day] || 'Not listed'}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          )}

          <section>
            <ReviewSection placeId={place.id} initialReviews={reviews} />
          </section>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-5 rounded-2xl sm:rounded-3xl p-5 sm:p-6" style={{ backgroundColor: 'var(--bg-card)' }}>
            <CheckInButton placeId={place.id} />

            <Facts>
              <Fact label="Price">
                <span className="tabular-nums">{place.budget_tier || 'Not listed'}</span>
                {place.budget_label && (
                  <span className="block text-xs sm:text-sm font-normal" style={{ color: 'var(--text-muted)' }}>
                    {place.budget_label}{place.budget_range && place.budget_range !== '0-0' && `, ৳${place.budget_range}`}
                  </span>
                )}
              </Fact>
              <Fact label="Rating">
                <span className="tabular-nums">{ratingText ?? 'No ratings yet'}</span>
              </Fact>
              <Fact label="Address">
                <span className="font-normal leading-relaxed">{place.address}</span>
              </Fact>
            </Facts>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full gap-2"
            >
              <Navigation className="h-4 w-4" aria-hidden /> Get directions
            </a>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mx-auto mt-16 sm:mt-24 max-w-7xl space-y-5 sm:space-y-6 px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>More like this</h2>
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
            {similar.map((p: any) => <PlaceCard key={p.id} place={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
