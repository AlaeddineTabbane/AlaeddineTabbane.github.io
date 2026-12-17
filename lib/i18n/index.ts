import type { Dictionary, Lang } from './types';
import { en } from './en';
import { fr } from './fr';

export const LANGS: Lang[] = ['en', 'fr'];
export const dictionaries: Record<Lang, Dictionary> = { en, fr };
export const getDict = (lang: Lang): Dictionary => dictionaries[lang];
export type { Dictionary, Lang };
export { localize, splitLang, otherLang } from './paths';
