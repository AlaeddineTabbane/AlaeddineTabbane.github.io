import type { Tag } from '@/lib/data/posts/types';

export type Lang = 'en' | 'fr';

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  /** One line shown in the short list on the home page. */
  summary: string;
  bullets: string[];
  tech: string[];
  link?: string;
}

export interface ArchLayer {
  label: string;
  nodes: string[];
}

export interface ProjectContent {
  slug: string;
  name: string;
  tagline: string;
  /** One line on what the project achieved, shown on the home page. */
  outcome: string;
  year: string;
  role: string;
  stack: string[];
  links: { label: string; href: string }[];
  summary: string;
  problem: string;
  solution: string;
  results: string[];
  architecture: { caption: string; layers: ArchLayer[] };
}

export interface SmallProject {
  name: string;
  desc: string;
  stack: string[];
  href: string;
}

/** Text of the interactive MCP demo on the Navoy case study. */
export interface DemoText {
  heading: string;
  lead: string;
  disclaimer: string;
  stepToken: string;
  stepRequest: string;
  unknownToken: string;
  scopeHint: Record<'owner' | 'editor' | 'viewer' | 'unknown', string>;
  toolsHeading: string;
  visible: string;
  hidden: string;
  /** e.g. "{n} of {total} tools visible" */
  visibleCount: string;
  request: string;
  response: string;
  whatHappened: string;
  explain: {
    initialize: string;
    list: string;
    callOk: string;
    callToolError: string;
    callHidden: string;
    unauthorized: string;
  };
  lessonsHeading: string;
  lessons: { title: string; text: string }[];
}

export interface Dictionary {
  meta: { title: string; description: string; siteName: string; jobTitle: string };
  nav: {
    work: string; experience: string; writing: string; contact: string;
    openToWork: string; newTab: string; backHome: string; skip: string; primary: string;
    menu: string; closeMenu: string; theme: string; palette: string; switchLang: string;
  };
  hero: {
    kicker: string; title: string;
    /** The end of `title` that gets the highlighter. Must be a substring of it. */
    titleMark: string;
    lead: string; ctaWork: string;
    ctaDemo: string; ctaCv: string; ctaEmail: string;
    teaserCaption: string; teaserResult: string; teaserLink: string;
    /** `back` is the sentence on the back of the card. */
    stats: { value: string; label: string; source: string; back: string }[];
    flipHint: string;
  };
  projects: {
    heading: string; subtitle: string; viewAll: string; pageTitle: string; pageLead: string;
    caseStudy: string; readCase: string; demoBadge: string; labLink: string;
    roleLabel: string; yearLabel: string; linksLabel: string;
    problemLabel: string; solutionLabel: string; archLabel: string; resultsLabel: string; stackLabel: string;
    visit: string; notFound: string; relatedPost: string; next: string;
    items: ProjectContent[];
    moreTitle: string; more: SmallProject[];
    enterpriseTitle: string; enterprise: SmallProject[];
  };
  experience: { heading: string; subtitle: string; viewAll: string; pageTitle: string; pageLead: string; roles: Role[] };
  writing: {
    heading: string; subtitle: string; viewAll: string; pageTitle: string;
    all: string; filterLabel: string; backToList: string; readOnLinkedIn: string; follow: string; notFound: string;
    minRead: string; newer: string; older: string; feed: string;
    translatedFrom: { en: string; fr: string };
    tags: Record<Tag, string>;
  };
  skills: { heading: string; subtitle: string; groups: { label: string; items: string[] }[] };
  about: { heading: string; bio: string[]; facts: { label: string; value: string }[]; photoAlt: string };
  contact: { heading: string; title: string; blurb: string; emailCta: string; email: string; copy: string; copied: string; location: string };
  /** The visitor questions that open each section and page. `{name}` is a project name. */
  chat: {
    agent: string;
    /** Label of the topic bar at the bottom of the home page. */
    dock: string;
    intro: string; results: string; demo: string; work: string; experience: string; writing: string; stack: string; about: string; contact: string;
    allWork: string; career: string; articles: string; project: string; article: string;
  };
  demo: DemoText;
  notFound: { title: string; text: string; back: string };
  footer: { builtWith: string; source: string };
}
