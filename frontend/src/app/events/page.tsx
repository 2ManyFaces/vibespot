import { API_URL } from '@/lib/api';
import EventCard from '@/components/cards/EventCard';
import CompactFilters from '@/components/filters/CompactFilters';
import { Suspense } from 'react';
import PageHeader from '@/components/shared/PageHeader';
import EmptyState from '@/components/shared/EmptyState';

async function getEvents(searchParams: any) {
  try {
    const query = new URLSearchParams(searchParams).toString();
    const res = await fetch(`${API_URL}/events?${query}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  } catch {
    return { data: [] };
  }
}

export default async function EventsPage({ searchParams }: { searchParams: Promise<any> }) {
  const resolvedParams = await searchParams;
  const { data } = await getEvents(resolvedParams);
  const events = data || [];

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const ongoingEvents = events.filter((event: any) => {
    const startDate = new Date(event.event_date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = event.end_date ? new Date(event.end_date) : startDate;
    endDate.setHours(23, 59, 59, 999);
    return now >= startDate && now <= endDate;
  });

  const upcomingEvents = events.filter((event: any) => {
    const startDate = new Date(event.event_date);
    startDate.setHours(0, 0, 0, 0);
    return startDate > now;
  });

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 sm:gap-8 px-4 pb-16 sm:pb-20 pt-6 sm:px-6 sm:pt-10 lg:px-8 lg:pt-14">
      <PageHeader title="Explore events" sub="Festivals, concerts and meetups happening around the city." />

      <div className="w-full">
        <Suspense fallback={<div className="h-12 rounded-full bg-[var(--bg-elevated)]" />}>
          <CompactFilters type="events" />
        </Suspense>
      </div>

      {events.length === 0 ? (
        <EmptyState title="No events found" body="Try a different filter, or check back soon." href="/events" cta="Show all events" />
      ) : (
        <div className="flex flex-col gap-12 sm:gap-16">
          {/* Ongoing Section */}
          {ongoingEvents.length > 0 && (
            <section className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>Happening now</h2>
                <p className="mt-1 text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>Catch these before they're gone.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8 sm:gap-x-6 sm:gap-y-10">
                {ongoingEvents.map((event: any) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          )}

          {/* Upcoming Section */}
          {upcomingEvents.length > 0 && (
            <section className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>Upcoming</h2>
                <p className="mt-1 text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>Mark your calendars.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8 sm:gap-x-6 sm:gap-y-10">
                {upcomingEvents.map((event: any) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          )}

          {ongoingEvents.length === 0 && upcomingEvents.length === 0 && (
            <EmptyState title="Nothing coming up here" body="No current or future events in this category. Try another category or area." />
          )}
        </div>
      )}
    </div>
  );
}

