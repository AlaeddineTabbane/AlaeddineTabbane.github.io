import type { Lang } from './types';

/**
 * English lives at the root (`/projects/`), French under `/fr` (`/fr/projects/`).
 * `path` is the English path and must start with `/`. Hashes and queries are kept.
 */
export function localize(lang: Lang, path: string): string {
  if (lang === 'en') return path;
  return path === '/' ? '/fr/' : `/fr${path}`;
}

/** Splits a browser pathname into its language and its English path. */
export function splitLang(pathname: string): { lang: Lang; path: string } {
  if (pathname === '/fr' || pathname.startsWith('/fr/')) {
    const rest = pathname.slice(3);
    return { lang: 'fr', path: rest === '' ? '/' : rest };
  }
  return { lang: 'en', path: pathname === '' ? '/' : pathname };
}

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'fr' : 'en');
