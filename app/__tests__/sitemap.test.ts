import { describe, it, expect } from 'vitest';
import sitemap from '../sitemap';
import { POSTS } from '@/lib/data/posts';
import { PROJECT_SLUGS } from '@/lib/data/projects';

const BASE = 'https://alaeddinetabbane.github.io';

describe('sitemap', () => {
  const entries = sitemap();
  const byUrl = new Map(entries.map((e) => [e.url, e]));

  it('has no duplicate address', () => {
    expect(byUrl.size).toBe(entries.length);
  });

  it('lists every post in both languages with its date', () => {
    for (const p of POSTS) {
      for (const prefix of ['', '/fr']) {
        const e = byUrl.get(`${BASE}${prefix}/writing/${p.slug}/`);
        expect(e, p.slug).toBeDefined();
        expect(e!.lastModified).toBe(p.date);
      }
    }
  });

  it('lists the main pages and every case study in both languages', () => {
    for (const path of ['/', '/projects/', '/experience/', '/writing/', ...PROJECT_SLUGS.map((s) => `/projects/${s}/`)]) {
      expect(byUrl.has(`${BASE}${path}`), path).toBe(true);
      expect(byUrl.has(`${BASE}/fr${path}`), `/fr${path}`).toBe(true);
    }
  });

  it('links each page to its translation', () => {
    const e = byUrl.get(`${BASE}/fr/projects/navoy/`)!;
    expect(e.alternates?.languages).toEqual({ en: `${BASE}/projects/navoy/`, fr: `${BASE}/fr/projects/navoy/` });
  });
});
