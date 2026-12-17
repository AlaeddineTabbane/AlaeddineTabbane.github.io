import { describe, it, expect } from 'vitest';
import { pageMetadata } from '../seo';
import { OG_CARDS, getOgCard } from '../og';
import { POSTS } from '@/lib/data/posts';
import { PROJECT_SLUGS } from '@/lib/data/projects';

describe('page metadata', () => {
  it('points each page at itself and at its translation', () => {
    const m = pageMetadata({ lang: 'fr', path: '/projects/navoy/', title: 'Navoy', description: 'd', image: 'project-navoy' });
    expect(m.alternates?.canonical).toBe('/fr/projects/navoy/');
    expect(m.alternates?.languages).toEqual({ en: '/projects/navoy/', fr: '/fr/projects/navoy/', 'x-default': '/projects/navoy/' });
    expect(m.title).toBe('Navoy — Alaeddine Tabbane');
  });

  it('uses the site title on the home page and the right language for the preview', () => {
    const en = pageMetadata({ lang: 'en', path: '/', description: 'd', image: 'home' });
    const fr = pageMetadata({ lang: 'fr', path: '/', description: 'd', image: 'home' });
    expect(en.title).toMatch(/Senior Full-Stack Engineer/);
    expect(fr.title).toMatch(/Ingénieur Full-Stack Senior/);
    expect(en.openGraph?.images).toEqual([expect.objectContaining({ url: '/og/home-en.png' })]);
    expect(fr.openGraph?.images).toEqual([expect.objectContaining({ url: '/og/home-fr.png' })]);
  });
});

describe('social preview images', () => {
  it('exist for every page, project and article in both languages, with unique names', () => {
    expect(new Set(OG_CARDS.map((c) => c.file)).size).toBe(OG_CARDS.length);
    for (const lang of ['en', 'fr']) {
      for (const name of ['home', 'experience', 'projects', 'writing']) expect(getOgCard(`${name}-${lang}.png`), name).toBeDefined();
      for (const slug of PROJECT_SLUGS) expect(getOgCard(`project-${slug}-${lang}.png`), slug).toBeDefined();
      for (const p of POSTS) expect(getOgCard(`post-${p.slug}-${lang}.png`), p.slug).toBeDefined();
    }
  });
});
