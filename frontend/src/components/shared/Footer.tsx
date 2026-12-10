"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Places", href: "/places" },
      { label: "Events", href: "/events" },
      { label: "City guides", href: "/blog" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Help", href: "/help" },
      { label: "Contact", href: "/contact" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || ["/login", "/register", "/auth"].some((p) => pathname.startsWith(p))) return null;

  return (
    <footer className="px-4 pb-6 pt-12 sm:px-6 sm:pt-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-2xl px-5 py-10 sm:rounded-[2rem] sm:px-10 sm:py-14 lg:px-14" style={{ backgroundColor: "var(--bg-card)" }}>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1.5fr_1fr_1fr] sm:gap-10">
          <div className="col-span-2 max-w-xs space-y-3 sm:col-span-1">
            <Logo />
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Places and events in Dhaka, picked by the people who live here.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="space-y-3">
              <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm sm:text-[15px] hover:text-[var(--accent-brand)]"
                      style={{ color: "var(--text-primary)", transition: "color 160ms var(--ease-out)" }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 text-sm sm:mt-14 sm:flex-row" style={{ color: "var(--text-muted)" }}>
          <p>© 2026 VibeSpot</p>
          <p>Made in Dhaka</p>
        </div>
      </div>
    </footer>
  );
}
