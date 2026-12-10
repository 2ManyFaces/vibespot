export default function HeroHeadline() {
  return (
    <h1
      className="rise text-[clamp(2.35rem,7.2vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em]"
      style={{ color: 'var(--text-primary)', ['--i' as string]: 0 }}
    >
      <span className="block">Your city,</span>
      <span className="block" style={{ color: 'var(--accent-brand)' }}>
        your sp
        <span className="relative inline-flex items-baseline">
          <span className="sr-only">o</span>
          <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            fill="none"
            className="mx-[0.015em] inline-block h-[0.62em] w-[0.62em] translate-y-[0.03em] align-baseline"
          >
            <circle cx="16" cy="16" r="13.5" fill="currentColor" fillOpacity="0.18" />
            <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="4.4" />
            <circle cx="16" cy="16" r="7.4" stroke="currentColor" strokeWidth="2.1" />
            <circle cx="16" cy="16" r="3.8" fill="currentColor" />
          </svg>
        </span>
        t.
      </span>
    </h1>
  );
}
