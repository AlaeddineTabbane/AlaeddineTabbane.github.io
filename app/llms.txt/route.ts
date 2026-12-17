import { getDict } from '@/lib/i18n';
import { POSTS } from '@/lib/data/posts';
import { CV_PATH, GITHUB_URL, LINKEDIN_URL, PERSON, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

/** A plain-text map of the site for AI assistants (the llms.txt convention). */
export function GET() {
  const t = getDict('en');
  const lines = [
    `# ${PERSON}`,
    '',
    `> ${t.meta.description}`,
    '',
    `${t.about.bio.join(' ')}`,
    '',
    `- Location: ${t.contact.location} (remote-first)`,
    `- ${t.contact.blurb}`,
    `- LinkedIn: ${LINKEDIN_URL}`,
    `- GitHub: ${GITHUB_URL}`,
    '- Every page also exists in French under /fr/.',
    '',
    '## Case studies',
    ...t.projects.items.map((p) => `- [${p.name}](${SITE_URL}/projects/${p.slug}/): ${p.tagline}. ${p.role}, ${p.year}.`),
    '',
    '## Career',
    ...t.experience.roles.map((r) => `- ${r.period}: ${r.title}, ${r.company}. ${r.summary}`),
    `- [Full career](${SITE_URL}/experience/)`,
    `- [Résumé, PDF](${SITE_URL}${CV_PATH.en})`,
    '',
    '## Skills',
    ...t.skills.groups.map((g) => `- ${g.label}: ${g.items.join(', ')}`),
    '',
    '## Articles',
    ...POSTS.map((p) => `- [${p.en.title}](${SITE_URL}/writing/${p.slug}/) (${p.date}): ${p.en.excerpt}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
