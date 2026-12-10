// Browser: same-origin via nginx. Server (SSR in the container): internal service URL.
export const API_URL: string =
  typeof window === 'undefined'
    ? process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'
    : process.env.NEXT_PUBLIC_API_BASE || '/api';
