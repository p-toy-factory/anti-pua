import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE_META } from '../../config/site';
import {
  getDocSectionLabel,
  normalizeDocSlug,
  renderOgPng,
} from '../../lib/og-image';

interface OgRouteProps {
  title: string;
  description: string;
  slug: string;
}

/** Enumerate all documentation entries to emit per-page Open Graph PNGs. */
export const getStaticPaths: GetStaticPaths = async () => {
  const docs = await getCollection('docs');

  return docs
    .map((entry) => {
      const slug = normalizeDocSlug(entry.id);
      return { entry, slug };
    })
    .filter(({ slug }) => Boolean(slug) && slug !== '404')
    .map(({ entry, slug }) => ({
      params: { slug },
      props: {
        title: entry.data.title,
        description: entry.data.description || SITE_META.description,
        slug,
      } satisfies OgRouteProps,
    }));
};

/** Render a documentation page's Open Graph PNG at build time. */
export const GET: APIRoute = async ({ props }) => {
  const { title, description, slug } = props as OgRouteProps;
  const png = await renderOgPng({
    kind: 'doc',
    title,
    description,
    sectionLabel: getDocSectionLabel(slug),
    pathname: `/${slug}/`,
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
