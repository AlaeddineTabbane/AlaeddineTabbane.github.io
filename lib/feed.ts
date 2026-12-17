import { getDict, localize, type Lang } from '@/lib/i18n';
import { POSTS, postPlainText } from '@/lib/data/posts';
import { PERSON, SITE_URL } from '@/lib/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (iso: string) => new Date(`${iso}T08:00:00Z`).toUTCString();

/** The RSS 2.0 feed of all articles, in one language. */
export function buildFeed(lang: Lang): string {
  const t = getDict(lang);
  const self = `${SITE_URL}${localize(lang, '/feed.xml')}`;
  const items = POSTS.map((p) => {
    const url = `${SITE_URL}${localize(lang, `/writing/${p.slug}/`)}`;
    const text = p[lang];
    return [
      '    <item>',
      `      <title>${esc(text.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rfc822(p.date)}</pubDate>`,
      `      <description>${esc(text.excerpt)}</description>`,
      `      <content:encoded><![CDATA[${postPlainText(text).replace(/]]>/g, ']]&gt;')}]]></content:encoded>`,
      ...p.tags.map((tag) => `      <category>${esc(t.writing.tags[tag])}</category>`),
      '    </item>',
    ].join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    '  <channel>',
    `    <title>${esc(`${PERSON} — ${t.writing.pageTitle}`)}</title>`,
    `    <link>${SITE_URL}${localize(lang, '/writing/')}</link>`,
    `    <description>${esc(t.writing.subtitle)}</description>`,
    `    <language>${lang}</language>`,
    `    <lastBuildDate>${rfc822(POSTS[0].date)}</lastBuildDate>`,
    `    <atom:link href="${self}" rel="self" type="application/rss+xml" />`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
