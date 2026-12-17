import type { MetadataRoute } from 'next';
import { PROJECT_SLUGS } from '@/lib/data/projects';
import { POSTS } from '@/lib/data/posts';
import { LANGS, localize } from '@/lib/i18n';
import { CONTENT_UPDATED, CV_PATH, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/** One entry per language for a page, each pointing at its translation. */
function page(path: string, lastModified: string, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}${localize(l, path)}`]));
  return LANGS.map((lang) => ({ url: `${SITE_URL}${localize(lang, path)}`, lastModified, priority, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = POSTS[0]?.date ?? CONTENT_UPDATED;
  return [
    ...page('/', CONTENT_UPDATED, 1.0),
    ...page('/projects/', CONTENT_UPDATED, 0.9),
    ...PROJECT_SLUGS.flatMap((slug) => page(`/projects/${slug}/`, CONTENT_UPDATED, 0.8)),
    ...page('/experience/', CONTENT_UPDATED, 0.9),
    ...page('/writing/', newest > CONTENT_UPDATED ? newest : CONTENT_UPDATED, 0.8),
    ...POSTS.flatMap((p) => page(`/writing/${p.slug}/`, p.date, 0.6)),
    ...LANGS.map((lang) => ({ url: `${SITE_URL}${CV_PATH[lang]}`, lastModified: CONTENT_UPDATED, priority: 0.7 })),
  ];
}
