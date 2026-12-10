import { API_URL } from '@/lib/api';
import { Heart, MapPin, Calendar, ArrowRight, Bookmark } from 'lucide-react';
import Link from 'next/link';
import { cookies } from 'next/headers';

async function getWishlist() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (!token) return null;

    const res = await fetch(`${API_URL}/wishlist`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });

    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function WishlistPage() {
  const response = await getWishlist();
  
  if (!response || !response.data) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8">
        <div className="w-20 h-20 bg-brand-500/10 rounded-full flex items-center justify-center mb-6">
          <Bookmark className="h-10 w-10 text-brand-500" />
        </div>
        <h1 className="text-3xl font-extrabold mb-3" style={{ color: 'var(--text-primary)' }}>Your Wishlist</h1>
        <p className="text-[var(--text-muted)] text-center max-w-md mb-8">
          Save more places and events to see them here. You must be signed in to see your wishlist.
        </p>
        <Link href="/login" className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-xl font-bold transition-all">
          Sign In
        </Link>
      </div>
    );
  }

  const { places, events } = response.data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="flex items-center gap-3.5 sm:gap-4 mb-8 sm:mb-12">
        <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 bg-rose-500/10 rounded-2xl flex items-center justify-center">
          <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-rose-500 fill-rose-500" />
        </div>
        <div className="min-w-0">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>Saved Items</h1>
          <p className="text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>Everything you're planning to experience.</p>
        </div>
      </div>

      <div className="space-y-14 sm:space-y-20">
        {/* --- PLACES SECTION --- */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 pb-3 sm:pb-4">
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2.5 sm:gap-3" style={{ color: 'var(--text-primary)' }}>
              <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-brand-500 shrink-0" />
              Places
              <span className="text-xs sm:text-sm font-medium px-2.5 py-0.5 rounded-lg bg-[var(--bg-elevated)] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {places.length}
              </span>
            </h2>
            <Link href="/places" className="text-sm font-bold text-brand-500 hover:text-brand-400 flex items-center gap-1 transition-colors shrink-0">
              Explore more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {places.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
              {places.map((place: any) => (
                <Link key={place.id} href={`/places/${place.id}`} className="group relative block rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[4/3] w-full relative">
                    <img src={place.cover_image_url} alt={place.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                      <span className="text-xs font-bold text-brand-400 mb-1 block">
                        {place.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-1 line-clamp-1">{place.name}</h3>
                      <div className="flex items-center gap-1 text-white/70 text-xs">
                        <MapPin className="h-3 w-3 shrink-0" /> <span className="truncate">{place.area_name}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 rounded-2xl border-2 border-dashed border-[var(--border)] text-center">
              <p style={{ color: 'var(--text-muted)' }}>No places saved yet.</p>
            </div>
          )}
        </section>

        {/* --- EVENTS SECTION --- */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 pb-3 sm:pb-4">
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2.5 sm:gap-3" style={{ color: 'var(--text-primary)' }}>
              <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-brand-500 shrink-0" />
              Events
              <span className="text-xs sm:text-sm font-medium px-2.5 py-0.5 rounded-lg bg-[var(--bg-elevated)] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {events.length}
              </span>
            </h2>
            <Link href="/events" className="text-sm font-bold text-brand-500 hover:text-brand-400 flex items-center gap-1 transition-colors shrink-0">
              Find events <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {events.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
              {events.map((event: any) => (
                <Link key={event.id} href={`/events/${event.id}`} className="group relative block rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[4/3] w-full relative">
                    <img src={event.cover_image_url} alt={event.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                      <span className="text-xs font-bold text-brand-400 mb-1 block">
                        {event.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-1 line-clamp-1">{event.title}</h3>
                      <div className="flex items-center gap-1 text-white/70 text-xs">
                        <Calendar className="h-3 w-3 shrink-0" /> 
                        <span className="truncate">
                          {new Date(event.event_date).toLocaleDateString()}
                          {event.end_date && ` - ${new Date(event.end_date).toLocaleDateString()}`}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 rounded-2xl border-2 border-dashed border-[var(--border)] text-center">
              <p style={{ color: 'var(--text-muted)' }}>No events saved yet.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

