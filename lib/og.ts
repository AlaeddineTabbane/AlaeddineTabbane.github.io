import { LANGS, getDict, type Lang } from '@/lib/i18n';
import { POSTS } from '@/lib/data/posts';
import { formatPostDate } from '@/lib/format-date';

export interface OgCard {
  /** File name served under `/og/`, e.g. `post-my-slug-fr.png`. */
  file: string;
  kicker: string;
  title: string;
  sub?: string;
}

function cardsFor(lang: Lang): OgCard[] {
  const t = getDict(lang);
  const file = (name: string) => `${name}-${lang}.png`;
  return [
    { file: file('home'), kicker: t.hero.kicker, title: 'Alaeddine Tabbane', sub: t.hero.title },
    { file: file('experience'), kicker: t.experience.pageTitle, title: t.experience.pageLead },
    { file: file('projects'), kicker: t.projects.pageTitle, title: t.projects.subtitle },
    { file: file('writing'), kicker: t.writing.pageTitle, title: t.writing.subtitle },
    ...t.projects.items.map((p) => ({ file: file(`project-${p.slug}`), kicker: `${t.projects.caseStudy} · ${p.year}`, title: p.name, sub: p.tagline })),
    ...POSTS.map((p) => ({ file: file(`post-${p.slug}`), kicker: `${t.writing.pageTitle} · ${formatPostDate(p.date, lang)}`, title: p[lang].title })),
  ];
}

/** Every social preview image the site generates at build time. */
export const OG_CARDS: OgCard[] = LANGS.flatMap(cardsFor);
export const getOgCard = (file: string) => OG_CARDS.find((c) => c.file === file);
