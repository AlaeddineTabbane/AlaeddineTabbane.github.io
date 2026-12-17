import type { Metadata } from 'next';
import { getDict, localize, type Lang } from '@/lib/i18n';
import { PERSON, SITE_URL } from '@/lib/site';

/** Path of a generated social preview image, e.g. `/og/post-my-slug-fr.png`. */
export function ogImage(name: string, lang: Lang): string {
  return `/og/${name}-${lang}.png`;
}

interface PageMeta {
  lang: Lang;
  /** English path of the page, e.g. `/projects/navoy/`. */
  path: string;
  /** Page title without the site suffix. Omit on the home page. */
  title?: string;
  description: string;
  /** Name of the preview image, without language and extension. */
  image: string;
  type?: 'website' | 'article';
  publishedTime?: string;
}

/**
 * Metadata shared by every page: canonical URL, the link to the same page in
 * the other language (hreflang), and the social preview.
 */
export function pageMetadata({ lang, path, title, description, image, type = 'website', publishedTime }: PageMeta): Metadata {
  const t = getDict(lang);
  const fullTitle = title ? `${title} — ${PERSON}` : t.meta.title;
  const url = localize(lang, path);
  const img = ogImage(image, lang);
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
      languages: { en: localize('en', path), fr: localize('fr', path), 'x-default': localize('en', path) },
      types: { 'application/rss+xml': localize(lang, '/feed.xml') },
    },
    openGraph: {
      type,
      url,
      siteName: t.meta.siteName,
      title: fullTitle,
      description,
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: [lang === 'fr' ? 'en_US' : 'fr_FR'],
      images: [{ url: img, width: 1200, height: 630, alt: fullTitle }],
      ...(type === 'article' && publishedTime ? { publishedTime, authors: [PERSON] } : {}),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [img] },
  };
}

/** Site-wide metadata, set once per language in its root layout. */
export function rootMetadata(lang: Lang): Metadata {
  const t = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: t.meta.siteName,
    authors: [{ name: PERSON, url: SITE_URL }],
    creator: PERSON,
    keywords: [
      PERSON, 'Full-Stack Engineer', 'Tech Lead', 'Model Context Protocol', 'MCP server', 'AI agents', 'React', 'Next.js',
      'Node.js', 'NestJS', 'TypeScript', 'Angular', 'Ionic', 'Capacitor', 'WebSockets', 'Playwright', 'Remote',
    ],
    robots: { index: true, follow: true },
  };
}
