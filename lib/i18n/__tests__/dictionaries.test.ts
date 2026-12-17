import { describe, it, expect } from 'vitest';
import { en } from '../en';
import { fr } from '../fr';
import { PROJECT_SLUGS, PROJECTS_META } from '@/lib/data/projects';
import { getPost } from '@/lib/data/posts';
import { TAGS } from '@/lib/data/posts/types';

function shape(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(shape);
  if (obj && typeof obj === 'object') {
    return Object.fromEntries(Object.keys(obj as object).sort().map((k) => [k, shape((obj as Record<string, unknown>)[k])]));
  }
  return typeof obj;
}

describe('dictionaries', () => {
  it('EN and FR have identical structure', () => {
    expect(shape(fr)).toEqual(shape(en));
  });

  it('EN and FR have the same number of experience roles', () => {
    expect(fr.experience.roles.length).toBe(en.experience.roles.length);
  });

  it('project slugs match PROJECTS_META, in the same order, in both languages', () => {
    expect(en.projects.items.map((p) => p.slug)).toEqual(PROJECT_SLUGS);
    expect(fr.projects.items.map((p) => p.slug)).toEqual(PROJECT_SLUGS);
  });

  it('every related article of a project exists', () => {
    for (const p of PROJECTS_META) if (p.relatedPost) expect(getPost(p.relatedPost), p.slug).toBeDefined();
  });

  it('every case study has an architecture diagram with at least two layers', () => {
    for (const p of [...en.projects.items, ...fr.projects.items]) {
      expect(p.architecture.layers.length, p.slug).toBeGreaterThanOrEqual(2);
      for (const layer of p.architecture.layers) expect(layer.nodes.length, `${p.slug}: ${layer.label}`).toBeGreaterThan(0);
    }
  });

  it('writing section has a label for every tag in both languages', () => {
    expect(Object.keys(en.writing.tags).sort()).toEqual([...TAGS].sort());
    expect(Object.keys(fr.writing.tags).sort()).toEqual([...TAGS].sort());
  });

  it('hero has the same number of stats in both languages', () => {
    expect(en.hero.stats.length).toBeGreaterThanOrEqual(2);
    expect(fr.hero.stats).toHaveLength(en.hero.stats.length);
  });

  it('the demo tool counter keeps its placeholders in both languages', () => {
    for (const d of [en.demo, fr.demo]) {
      expect(d.visibleCount).toContain('{n}');
      expect(d.visibleCount).toContain('{total}');
    }
  });
});
