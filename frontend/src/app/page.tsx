import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { API_URL } from '@/lib/api';
import FindSpot from '@/components/landing/FindSpot';
import HeroHeadline from '@/components/landing/HeroHeadline';
import Photo from '@/components/landing/Photo';
import Reveal from '@/components/landing/Reveal';

/* ─── Data ─── */

async function get(path: string) {
  try {
    const res = await fetch(`${API_URL}${path}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('bad response');
    return (await res.json()).data;
  } catch {
    return null;
  }
}

type Place = {
  id: number;
  name: string;
  category: string;
  area_name: string;
  cover_image_url?: string | null;
  average_rating: number | string;
  total_reviews: number;
};

const rating = (p: Place) => {
  const n = parseFloat(String(p.average_rating));
  return isNaN(n) || n === 0 ? null : n.toFixed(1);
};

const MOODS = ['Rooftop', 'Coffee', 'Heritage', 'Live music'];

/* ─── Page ─── */

export default async function Home() {
  const [places, events, reviews, stats] = await Promise.all([
    get('/places?sort=rating_desc'),
    get('/events'),
    get('/reviews'),
    get('/discovery/stats'),
  ]);

  const all: Place[] = places ?? [];
  const top = all.slice(0, 4);
  const collage = all.filter((p) => p.cover_image_url).slice(0, 3);
  const upcoming: any[] = (events ?? []).slice(0, 4);
  const categories: Record<string, number> = stats?.categories ?? {};
  const byId = new Map(all.map((p) => [p.id, p]));
  const quotes = ((reviews ?? []) as any[])
    .filter((r) => r.body && r.place_id && byId.has(r.place_id) && r.rating >= 4)
    .slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* ─── HERO ─── */}
      <section className="mx-auto flex min-h-[calc(100svh-8.2rem)] w-full max-w-7xl items-center px-4 py-6 sm:px-6 sm:py-10 md:min-h-[calc(100svh-5.5rem)] lg:px-8">
        <div className="grid w-full items-center gap-8 sm:gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="min-w-0 space-y-6 sm:space-y-8">
            <HeroHeadline />
            <p
              className="rise max-w-lg text-base leading-relaxed sm:text-xl"
              style={{ color: 'var(--text-muted)', ['--i' as string]: 1 }}
            >
              Cafés, rooftops, old lanes and live nights, picked by locals.
            </p>
            <div className="rise max-w-xl space-y-3 sm:space-y-4" style={{ ['--i' as string]: 2 }}>
              <FindSpot />
              <ul className="flex flex-wrap items-center gap-2 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                <li className="mr-1">Or try</li>
                {MOODS.map((m) => (
                  <li key={m}>
                    <Link
                      href={`/places?search=${encodeURIComponent(m)}`}
                      className="inline-block rounded-full border px-3 py-1 sm:px-3.5 sm:py-1.5 hover:border-[var(--accent-brand)] hover:text-[var(--text-primary)]"
                      style={{ borderColor: 'var(--border)', transition: 'border-color 160ms var(--ease-out), color 160ms var(--ease-out)' }}
                    >
                      {m}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Collage of real places */}
          {collage.length > 0 && (
            <div className="rise grid h-[21rem] grid-cols-2 grid-rows-[1.25fr_1fr] gap-3 sm:h-[28rem] sm:grid-cols-5 sm:grid-rows-2 sm:gap-4 lg:h-[min(30rem,62svh)]" style={{ ['--i' as string]: 2 }}>
              {collage.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/places/${p.id}`}
                  className={`group relative block overflow-hidden rounded-2xl ${
                    i === 0 ? 'col-span-2 sm:col-span-3 sm:row-span-2' : 'col-span-1 sm:col-span-2'
                  }`}
                >
                  <Photo src={p.cover_image_url} alt={p.name} className="absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 sm:p-4 sm:pt-14">
                    <p className="truncate text-sm font-semibold leading-tight text-white sm:text-base">{p.name}</p>
                    <p className="mt-0.5 truncate text-xs text-white/75 sm:text-sm">{p.area_name}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── EVENTS ─── */}
      {upcoming.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <Heading title="On the calendar" sub="Festivals, shows and markets across the city." href="/events" cta="All events" />
          </Reveal>
          <ul className="divide-y divide-[var(--border)]">
            {upcoming.map((e, i) => {
              const d = new Date(e.event_date);
              const free = e.price_type === 'free';
              return (
                <Reveal key={e.id} delay={i * 0.05}>
                  <li style={{ borderColor: 'var(--border)' }}>
                    <Link
                      href={`/events/${e.id}`}
                      className="group grid grid-cols-[3.75rem_1fr] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[6rem_1fr_auto] sm:gap-8 sm:py-5"
                    >
                      <div className="row-span-2 sm:row-span-1 font-display leading-none">
                        <span className="block text-3xl font-bold tabular-nums sm:text-5xl" style={{ color: 'var(--text-primary)' }}>
                          {d.getUTCDate()}
                        </span>
                        <span className="mt-1 block text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                          {d.toLocaleString('en', { month: 'short', timeZone: 'UTC' })} {d.getUTCFullYear()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-[var(--accent-brand)] sm:text-2xl" style={{ transition: 'color 160ms var(--ease-out)' }}>
                          {e.title}
                        </h3>
                        <p className="mt-1 truncate text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
                          {e.area_name}, {e.category}
                        </p>
                      </div>
                      <span
                        className="col-start-2 justify-self-start rounded-full border px-3 py-1 text-xs sm:col-start-auto sm:justify-self-end sm:text-sm tabular-nums whitespace-nowrap"
                        style={{ borderColor: 'var(--border)', color: free ? 'var(--accent-brand)' : 'var(--text-muted)' }}
                      >
                        {free ? 'Free' : e.price_amount ? `৳${Number(e.price_amount)}` : 'Ticketed'}
                      </span>
                    </Link>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </section>
      )}

      {/* ─── BROWSE ─── */}
      {Object.keys(categories).length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <Heading title="What are you in the mood for?" sub="Pick a kind of place and see what Dhaka has." />
          </Reveal>
          <div className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:grid-cols-3 lg:auto-rows-[14rem]">
            {Object.entries(categories).map(([name, count], i) => {
              const cover = all.find((p) => p.category === name && p.cover_image_url)?.cover_image_url;
              const span = [2, 1, 1, 2, 2, 1][i % 6];
              const big = span === 2;
              return (
                <Reveal key={name} delay={i * 0.05} className={`h-full ${big ? 'lg:col-span-2' : ''}`}>
                  <Link
                    href={`/places?category=${encodeURIComponent(name)}`}
                    className="group relative block h-full overflow-hidden rounded-2xl"
                  >
                    <Photo src={cover} alt="" className="absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                      <div className="min-w-0">
                        <p className={`font-display font-semibold leading-tight text-white break-words ${big ? 'text-base sm:text-2xl lg:text-3xl' : 'text-base sm:text-lg'}`}>{name}</p>
                        <p className="mt-0.5 text-xs sm:text-sm tabular-nums text-white/75">{count} {count === 1 ? 'place' : 'places'}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-white/80" aria-hidden />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── TOP RATED ─── */}
      {top.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <Heading title="Best rated right now" sub="The places locals keep coming back to." href="/places" cta="All places" />
          </Reveal>
          <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:gap-6">
            <Reveal className="min-w-0">
              <PlaceTile place={top[0]} large />
            </Reveal>
            <div className="grid min-w-0 gap-3 sm:gap-4">
              {top.slice(1).map((p, i) => (
                <Reveal key={p.id} delay={0.06 * (i + 1)}>
                  <PlaceRow place={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── LOCAL VOICES ─── */}
      {quotes.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <Heading title="What locals are saying" sub="Straight from the reviews." />
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3 md:gap-8">
            {quotes.map((r, i) => {
              const p = byId.get(r.place_id)!;
              return (
                <Reveal key={r.id} delay={i * 0.08} className={i === 1 ? 'md:mt-10' : i === 2 ? 'md:mt-20' : ''}>
                  <figure className="space-y-4 sm:space-y-5">
                    <blockquote className="font-display text-lg font-medium leading-snug sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                      “{r.body}”
                    </blockquote>
                    <figcaption className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      <span style={{ color: 'var(--text-primary)' }}>{r.user?.display_name ?? 'A local'}</span> on{' '}
                      <Link href={`/places/${p.id}`} className="underline underline-offset-4 hover:text-[var(--accent-brand)]">
                        {p.name}
                      </Link>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── JOIN ─── */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8">
        <Reveal>
          <div className="grid items-end gap-6 rounded-2xl bg-brand-700 p-6 sm:gap-8 sm:rounded-3xl sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:p-16">
            <div className="space-y-3 sm:space-y-4 text-white">
              <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Been somewhere good lately? Tell Dhaka.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
                Two honest lines help the next person decide where to go.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <Link
                href="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-800 hover:bg-brand-50 active:scale-[0.97] sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
                style={{ transition: 'background-color 160ms var(--ease-out), transform 160ms var(--ease-out)' }}
              >
                Join VibeSpot <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/blog" className="inline-flex w-full items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base">
                Read the city guides
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

/* ─── Pieces ─── */

function Heading({ title, sub, href, cta }: { title: string; sub: string; href?: string; cta?: string }) {
  return (
    <div className="mb-6 sm:mb-8 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end sm:gap-3">
      <div className="space-y-1.5 sm:space-y-2">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl" style={{ color: 'var(--text-primary)' }}>{title}</h2>
        <p className="text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>{sub}</p>
      </div>
      {href && (
        <Link href={href} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent-brand)] hover:underline underline-offset-4">
          {cta} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}

function Score({ place }: { place: Place }) {
  const r = rating(place);
  if (!r) return <span className="shrink-0 text-sm" style={{ color: 'var(--text-muted)' }}>New</span>;
  return (
    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
      <Star className="h-3.5 w-3.5 fill-current text-amber-400" aria-hidden /> {r}
      <span className="font-normal" style={{ color: 'var(--text-muted)' }}>({place.total_reviews})</span>
    </span>
  );
}

function PlaceTile({ place, large }: { place: Place; large?: boolean }) {
  return (
    <Link href={`/places/${place.id}`} className="group block h-full overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}>
      <Photo src={place.cover_image_url} alt={place.name} className={large ? 'aspect-[4/3] sm:aspect-[16/11]' : 'aspect-[4/3]'} />
      <div className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-[var(--accent-brand)] sm:text-2xl" style={{ transition: 'color 160ms var(--ease-out)' }}>
            {place.name}
          </h3>
          <p className="mt-1 truncate text-sm" style={{ color: 'var(--text-muted)' }}>{place.area_name}, {place.category}</p>
        </div>
        <Score place={place} />
      </div>
    </Link>
  );
}

function PlaceRow({ place }: { place: Place }) {
  return (
    <Link href={`/places/${place.id}`} className="group grid grid-cols-[5.5rem_1fr] items-center gap-3 rounded-2xl border p-2.5 sm:grid-cols-[9rem_1fr] sm:gap-4 sm:p-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-card)' }}>
      <Photo src={place.cover_image_url} alt={place.name} className="aspect-[4/3] rounded-xl" />
      <div className="min-w-0 space-y-1 sm:space-y-1.5 pr-1 sm:pr-2">
        <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug group-hover:text-[var(--accent-brand)] sm:text-lg" style={{ transition: 'color 160ms var(--ease-out)' }}>
          {place.name}
        </h3>
        <p className="truncate text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>{place.area_name}, {place.category}</p>
        <Score place={place} />
      </div>
    </Link>
  );
}
