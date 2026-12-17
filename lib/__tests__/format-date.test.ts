import { describe, it, expect } from 'vitest';
import { formatPostDate } from '../format-date';

describe('formatPostDate', () => {
  it('formats in English', () => {
    expect(formatPostDate('2026-09-24', 'en')).toBe('September 24, 2026');
  });
  it('formats in French', () => {
    expect(formatPostDate('2026-09-24', 'fr')).toBe('24 septembre 2026');
  });
  it('does not shift the day at the start of a month', () => {
    expect(formatPostDate('2026-09-01', 'en')).toBe('September 1, 2026');
  });
});
