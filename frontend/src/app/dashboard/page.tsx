"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { Star } from "lucide-react";
import { API_URL } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import Photo from "@/components/landing/Photo";
import PlaceCard from "@/components/cards/PlaceCard";

type Activity = {
  reviews: any[];
  wishlist: any[];
  check_ins: any[];
  stats: { review_count: number; wishlist_count: number; check_in_count: number };
};

const short = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

function Section({ title, href, linkText, children }: { title: string; href?: string; linkText?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>{title}</h2>
        {href && (
          <Link href={href} className="shrink-0 text-sm font-medium" style={{ color: "var(--accent-brand)" }}>{linkText}</Link>
        )}
      </div>
      {children}
    </section>
  );
}

const Empty = ({ children }: { children: React.ReactNode }) => (
  <p className="rounded-2xl px-6 py-8 text-[15px]" style={{ backgroundColor: "var(--bg-card)", color: "var(--text-muted)" }}>{children}</p>
);

export default function UserDashboard() {
  const { user, role, isLoading } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<Activity | null>(null);
  const [suggested, setSuggested] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    if (isLoading) return;
    if (!user) router.push("/login");
    else if (role === "admin") router.push("/admin/dashboard");
  }, [user, role, isLoading, router]);

  useEffect(() => {
    if (!user || role === "admin") return;
    const headers = { Authorization: `Bearer ${Cookies.get("auth_token")}`, Accept: "application/json" };
    fetch(`${API_URL}/profile/activity`, { headers }).then((r) => r.json()).then((j) => setData(j.data)).catch(() => {});
    fetch(`${API_URL}/places?sort=rating_desc`, { headers }).then((r) => r.json()).then((j) => setSuggested(j.data || [])).catch(() => {});
    fetch(`${API_URL}/events`, { headers }).then((r) => r.json()).then((j) => setEvents(j.data || [])).catch(() => {});
  }, [user, role]);

  if (isLoading || !user || role === "admin") return <div className="min-h-[60vh]" />;

  const first = (user.display_name || "there").split(" ")[0];
  const seen = new Set([...(data?.check_ins || []), ...(data?.wishlist || [])].map((i) => i.place?.id).filter(Boolean));
  const picks = suggested.filter((p) => !seen.has(p.id)).slice(0, 3);
  const today = new Date().toISOString().slice(0, 10);
  const savedEventIds = new Set((data?.wishlist || []).map((w) => w.event?.id).filter(Boolean));
  const upcoming = events
    .filter((e) => (e.end_date || e.event_date) >= today)
    .sort((a, b) => (savedEventIds.has(b.id) ? 1 : 0) - (savedEventIds.has(a.id) ? 1 : 0) || a.event_date.localeCompare(b.event_date))
    .slice(0, 3);

  const stats = [
    { label: "Check-ins", value: data?.stats.check_in_count, href: "/profile?tab=checkins" },
    { label: "Reviews", value: data?.stats.review_count, href: "/profile?tab=reviews" },
    { label: "Saved", value: data?.stats.wishlist_count, href: "/wishlist" },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-10 sm:space-y-14 px-4 pb-16 sm:pb-24 pt-8 sm:pt-12 sm:px-6 lg:px-8">
      <header className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
        <div className="min-w-0 space-y-1.5 sm:space-y-2">
          <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl break-words" style={{ color: "var(--text-primary)" }}>
            Hi, {first}
          </h1>
          <p className="text-base sm:text-lg" style={{ color: "var(--text-muted)" }}>Here is what you have been up to around Dhaka.</p>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:min-w-[26rem]">
          {stats.map((s) => (
            <Link key={s.label} href={s.href} className="rounded-2xl p-3.5 sm:p-5 min-w-0" style={{ backgroundColor: "var(--bg-card)" }}>
              <p className="font-display text-2xl sm:text-4xl font-bold tabular-nums" style={{ color: "var(--accent-brand)" }}>{s.value ?? "–"}</p>
              <p className="mt-1 truncate text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>{s.label}</p>
            </Link>
          ))}
        </div>
      </header>

      <Section title="Coming up" href="/events" linkText="All events">
        {upcoming.length === 0 ? (
          <Empty>No upcoming events right now.</Empty>
        ) : (
          <ul className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((e) => (
              <li key={e.id} className="min-w-0">
                <Link href={`/events/${e.id}`} className="flex items-center gap-3 sm:gap-4 rounded-2xl p-3" style={{ backgroundColor: "var(--bg-card)" }}>
                  <Photo src={e.cover_image_url} alt={e.title} className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-xl" />
                  <div className="min-w-0">
                    <p className="truncate text-sm sm:text-base font-semibold" style={{ color: "var(--text-primary)" }}>{e.title}</p>
                    <p className="truncate text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
                      {short(e.event_date)}{savedEventIds.has(e.id) ? " · Saved" : ""}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <div className="grid gap-10 sm:gap-14 lg:grid-cols-2">
        <Section title="Recent check-ins" href="/profile?tab=checkins" linkText="See all">
          {!data?.check_ins.length ? (
            <Empty>Nothing yet. Check in at a place you visit and it shows up here.</Empty>
          ) : (
            <ul className="space-y-3">
              {data.check_ins.slice(0, 4).map((c) => {
                const it = c.place || c.event;
                return (
                  <li key={c.id}>
                    <Link href={c.place ? `/places/${c.place.id}` : `/events/${c.event.id}`} className="flex items-center gap-4 rounded-2xl p-3" style={{ backgroundColor: "var(--bg-card)" }}>
                      <Photo src={it.cover_image_url} alt="" className="h-14 w-14 shrink-0 rounded-xl" />
                      <p className="min-w-0 flex-1 truncate font-medium" style={{ color: "var(--text-primary)" }}>{it.name || it.title}</p>
                      <span className="shrink-0 text-sm" style={{ color: "var(--text-muted)" }}>{short(c.checked_in_at)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Section>

        <Section title="Your reviews" href="/profile?tab=reviews" linkText="See all">
          {!data?.reviews.length ? (
            <Empty>You have not reviewed anywhere yet. Your first one helps the next person decide.</Empty>
          ) : (
            <ul className="space-y-3">
              {data.reviews.slice(0, 3).map((r) => (
                <li key={r.id}>
                  <Link href={`/places/${r.place.id}`} className="block space-y-1.5 rounded-2xl p-4" style={{ backgroundColor: "var(--bg-card)" }}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate font-medium" style={{ color: "var(--text-primary)" }}>{r.place.name}</p>
                      <span className="inline-flex shrink-0 items-center gap-1 text-sm" style={{ color: "var(--text-muted)" }}>
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden /> {r.rating}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-sm" style={{ color: "var(--text-muted)" }}>{r.body}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>

      <Section title="Picked for you" href="/places" linkText="Browse all places">
        {picks.length === 0 ? (
          <Empty>You have seen the best of what we have. Check back soon.</Empty>
        ) : (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((p) => <PlaceCard key={p.id} place={p} />)}
          </div>
        )}
      </Section>
    </div>
  );
}
