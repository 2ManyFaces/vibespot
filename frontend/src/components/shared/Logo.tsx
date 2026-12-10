import Link from "next/link";

/** VibeSpot mark: a filled bullseye target representing "your spot". */
export function LogoMark({ className = "h-8 w-8", rose = false }: { className?: string; rose?: boolean }) {
  const from = rose ? "#fb7185" : "#38bdf8";
  const to = rose ? "#e11d48" : "#0369a1";
  const id = rose ? "vs-rose" : "vs-blue";
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={id} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="13.5" fill={`url(#${id})`} fillOpacity="0.18" />
      <circle cx="16" cy="16" r="13" stroke={`url(#${id})`} strokeWidth="4.4" />
      <circle cx="16" cy="16" r="7.4" stroke={`url(#${id})`} strokeWidth="2.1" />
      <circle cx="16" cy="16" r="3.8" fill={`url(#${id})`} />
    </svg>
  );
}

export default function Logo({ rose = false, className = "" }: { rose?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="VibeSpot home" className={`group flex shrink-0 items-center gap-1.5 sm:gap-2 ${className}`}>
      <LogoMark rose={rose} className="h-7 w-7 transition-transform sm:h-9 sm:w-9 duration-200 group-hover:-translate-y-0.5" />
      <span className="font-display text-[1.2rem] font-extrabold sm:text-[1.6rem] leading-none tracking-[-0.045em]" style={{ color: "var(--text-primary)" }}>
        <span style={{ color: rose ? "var(--color-accent)" : "var(--accent-brand)" }}>Vibe</span>Spot
      </span>
    </Link>
  );
}
