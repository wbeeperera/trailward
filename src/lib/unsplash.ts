/**
 * Placeholder photo from Unsplash. We ask Unsplash's CDN for a web-sized copy
 * (max 2400px) so the Next.js image optimiser doesn't have to download the
 * full-resolution original, which can time out.
 */
export const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg&fit=max`;
