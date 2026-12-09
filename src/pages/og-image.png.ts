import type { APIRoute } from 'astro';
import { renderOgPng } from '../lib/og-image';

/** Generate the homepage/default Open Graph PNG at build time. */
export const GET: APIRoute = async () => {
  const png = await renderOgPng({ kind: 'home' });
  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
