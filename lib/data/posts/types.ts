export const TAGS = ['react', 'node', 'typescript', 'ai', 'testing', 'practices'] as const;
export type Tag = (typeof TAGS)[number];

export type Block =
  | { type: 'p'; text: string }
  | { type: 'point'; title: string; text: string }
  | { type: 'list'; label?: string; items: { lead?: string; text: string }[] }
  | { type: 'note'; text: string };

export interface PostText {
  title: string;
  excerpt: string;
  body: Block[];
}

export interface Post {
  slug: string;
  date: string;
  linkedinUrl: string;
  originalLang: 'en' | 'fr';
  tags: Tag[];
  en: PostText;
  fr: PostText;
}

/** The small part of a post that lists need, in one language. Keeps article bodies out of the browser bundle. */
export interface PostSummary {
  slug: string;
  date: string;
  tags: Tag[];
  title: string;
  excerpt: string;
}
