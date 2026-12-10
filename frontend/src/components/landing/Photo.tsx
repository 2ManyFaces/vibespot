'use client';

import { useState } from 'react';

/** Image with a calm fallback surface when the source fails. */
export default function Photo({ src, alt, className = '' }: { src?: string | null; alt: string; className?: string }) {
  const [failed, setFailed] = useState(!src);
  return (
    <div className={`overflow-hidden ${className}`} style={{ backgroundColor: 'var(--bg-elevated)' }}>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src as string}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
