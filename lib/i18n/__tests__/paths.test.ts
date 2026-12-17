import { describe, it, expect } from 'vitest';
import { localize, otherLang, splitLang } from '../paths';

describe('language paths', () => {
  it('keeps English at the root and puts French under /fr', () => {
    expect(localize('en', '/')).toBe('/');
    expect(localize('fr', '/')).toBe('/fr/');
    expect(localize('en', '/projects/navoy/')).toBe('/projects/navoy/');
    expect(localize('fr', '/projects/navoy/')).toBe('/fr/projects/navoy/');
    expect(localize('fr', '/projects/navoy/#demo')).toBe('/fr/projects/navoy/#demo');
  });

  it('reads the language back from a browser path', () => {
    expect(splitLang('/')).toEqual({ lang: 'en', path: '/' });
    expect(splitLang('/fr')).toEqual({ lang: 'fr', path: '/' });
    expect(splitLang('/fr/')).toEqual({ lang: 'fr', path: '/' });
    expect(splitLang('/fr/writing/some-post/')).toEqual({ lang: 'fr', path: '/writing/some-post/' });
    expect(splitLang('/writing/')).toEqual({ lang: 'en', path: '/writing/' });
  });

  it('does not mistake an English path starting with "fr" for French', () => {
    expect(splitLang('/freelance/')).toEqual({ lang: 'en', path: '/freelance/' });
  });

  it('round-trips every page between the two languages', () => {
    for (const path of ['/', '/projects/', '/projects/navoy/', '/experience/', '/writing/']) {
      for (const lang of ['en', 'fr'] as const) {
        expect(splitLang(localize(lang, path))).toEqual({ lang, path });
      }
    }
    expect(otherLang('en')).toBe('fr');
    expect(otherLang('fr')).toBe('en');
  });
});
