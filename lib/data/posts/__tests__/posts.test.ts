import { describe, it, expect } from 'vitest';
import { POSTS, POST_SLUGS, TAGS, getPost, isTag, postsByTag, tagCounts } from '../index';
import type { Block, PostText } from '../types';

const FORBIDDEN = ['🔹', '✅', '⚠️', '❌', '👇', '🔗', '**'];
const LINKEDIN_URL = /^https:\/\/www\.linkedin\.com\/(feed\/update\/urn:li:(activity|share|ugcPost):\d+|posts\/[^/\s]+)\/?$/;

function texts(t: PostText): string[] {
  const out = [t.title, t.excerpt];
  for (const b of t.body) {
    if (b.type === 'point') out.push(b.title, b.text);
    else if (b.type === 'list') { if (b.label) out.push(b.label); for (const i of b.items) { if (i.lead) out.push(i.lead); out.push(i.text); } }
    else out.push(b.text);
  }
  return out;
}

function shape(body: Block[]): string[] {
  return body.map((b) => (b.type === 'list' ? `list:${b.items.length}:${b.label ? 'L' : '-'}` : b.type));
}

describe('posts data', () => {
  it('has at least one post', () => {
    expect(POSTS.length).toBeGreaterThan(0);
  });

  it('contains all 20 selected posts', () => {
    expect(POSTS).toHaveLength(20);
  });

  it('slugs are unique and URL-safe', () => {
    expect(new Set(POST_SLUGS).size).toBe(POST_SLUGS.length);
    for (const s of POST_SLUGS) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('is sorted newest first with valid ISO dates', () => {
    for (const p of POSTS) expect(p.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const dates = POSTS.map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('every post links to a real LinkedIn post URL', () => {
    for (const p of POSTS) expect(p.linkedinUrl, p.slug).toMatch(LINKEDIN_URL);
  });

  it('every post has 1–3 unique tags from TAGS', () => {
    for (const p of POSTS) {
      expect(p.tags.length, p.slug).toBeGreaterThanOrEqual(1);
      expect(p.tags.length, p.slug).toBeLessThanOrEqual(3);
      expect(new Set(p.tags).size, p.slug).toBe(p.tags.length);
      for (const t of p.tags) expect(TAGS, p.slug).toContain(t);
    }
  });

  it('every post has non-empty EN and FR text', () => {
    for (const p of POSTS) {
      for (const lang of ['en', 'fr'] as const) {
        expect(p[lang].body.length, `${p.slug}.${lang}`).toBeGreaterThan(0);
        for (const s of texts(p[lang])) expect(s.trim(), `${p.slug}.${lang}`).not.toBe('');
      }
    }
  });

  it('titles contain no number that the post itself does not contain', () => {
    const nums = (s: string) => s.match(/\d+/g) ?? [];
    for (const p of POSTS) {
      for (const lang of ['en', 'fr'] as const) {
        const rest = texts(p[lang]).slice(1).join(' ');
        for (const n of nums(p[lang].title)) expect(nums(rest), `${p.slug}.${lang} title "${p[lang].title}"`).toContain(n);
      }
    }
  });

  it('EN and FR have the same block structure', () => {
    for (const p of POSTS) expect(shape(p.fr.body), p.slug).toEqual(shape(p.en.body));
  });

  it('no structural emoji or markdown markers leak into text', () => {
    for (const p of POSTS) {
      for (const lang of ['en', 'fr'] as const) {
        for (const s of texts(p[lang])) {
          for (const f of FORBIDDEN) expect(s.includes(f), `${p.slug}.${lang}: "${f}" in "${s.slice(0, 60)}"`).toBe(false);
        }
      }
    }
  });
});

describe('post helpers', () => {
  it('getPost finds by slug and returns undefined otherwise', () => {
    expect(getPost(POSTS[0].slug)).toBe(POSTS[0]);
    expect(getPost('does-not-exist')).toBeUndefined();
  });

  it('isTag accepts only exact tag keys', () => {
    expect(isTag('react')).toBe(true);
    expect(isTag('REACT')).toBe(false);
    expect(isTag('')).toBe(false);
    expect(isTag(null)).toBe(false);
    expect(isTag(undefined)).toBe(false);
  });

  it('postsByTag filters, and null returns everything', () => {
    expect(postsByTag(null)).toEqual(POSTS);
    for (const tag of TAGS) {
      const list = postsByTag(tag);
      expect(list.every((p) => p.tags.includes(tag))).toBe(true);
      expect(list.length).toBe(tagCounts()[tag]);
    }
  });
});
