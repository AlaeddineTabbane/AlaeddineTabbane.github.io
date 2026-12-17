import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Box, ExternalLink } from '@/components/icons/Animated';
import { getDict, localize, type Lang } from '@/lib/i18n';
import type { SmallProject } from '@/lib/i18n/types';
import { getProjectMeta } from '@/lib/data/projects';
import { getPost } from '@/lib/data/posts';
import { ArrowLink, Container, PageHeader, Tag, btnSecondary } from '@/components/ui';
import { ArchDiagram } from '@/components/ArchDiagram';
import { McpDemo } from '@/components/McpDemo';
import { Tilt } from '@/components/home/Tilt';

const two = (n: number) => String(n).padStart(2, '0');
const label = 'font-mono text-xs uppercase tracking-[0.18em] text-accent';

function SmallProjects({ title, items }: { title: string; items: SmallProject[] }) {
  return (
    <section className="mt-20">
      <h2 className={label}>{title}</h2>
      <ul className="mt-5 grid gap-x-8 border-t border-rule sm:grid-cols-2">
        {items.map((m) => (
          <li key={m.name} className="border-b border-rule py-6">
            <h3 className="flex items-start justify-between gap-3 text-lg font-medium leading-snug">
              {m.name}
              {m.href && (
                <a href={m.href} target="_blank" rel="noopener noreferrer" aria-label={m.name} className="-m-3.5 p-3.5 text-faint transition-colors hover:text-accent">
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              )}
            </h3>
            <p className="mt-2 leading-relaxed text-soft">{m.desc}</p>
            <p className="mt-3 font-mono text-xs text-faint">{m.stack.join(' · ')}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectsPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <main id="main">
      <Container spine="start" className="pb-24">
        <PageHeader back={{ href: localize(lang, '/'), label: t.nav.backHome }} chat={{ ask: t.chat.allWork, agent: t.chat.agent, name: 'list_case_studies', args: '{ "all": true }' }} title={t.projects.pageTitle} lead={t.projects.pageLead} />
        <ol className="border-t border-rule">
          {t.projects.items.map((p, i) => (
            <li key={p.slug} className="reveal border-b border-rule [--ly:6.9rem] sm:[--ly:5.625rem]">
              <Link href={localize(lang, `/projects/${p.slug}/`)} className="group block">
                <Tilt className="grid gap-x-8 gap-y-3 py-9 sm:grid-cols-[2.5rem_minmax(0,1fr)]">
                <span className="font-mono text-xs text-faint sm:pt-[2.6rem]" aria-hidden>{two(i + 1)}</span>
                <div className="[transform-style:preserve-3d]">
                  <p className="font-mono text-xs text-faint">{p.year} · {p.role}</p>
                  <div className="z2 mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <h2 className="min-w-0 font-display text-[clamp(1.75rem,9.4vw,2.25rem)] leading-tight [overflow-wrap:anywhere] transition-colors group-hover:text-accent sm:text-5xl">{p.name}</h2>
                    {getProjectMeta(p.slug)?.hasDemo && (
                      <span className="rounded-full bg-mark px-2.5 py-1 font-mono text-xs font-normal uppercase leading-none tracking-wider text-on-mark">{t.projects.demoBadge}</span>
                    )}
                  </div>
                  <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-soft">{p.summary}</p>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-faint">{p.stack.slice(0, 8).join(' · ')}</p>
                  <p className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium">
                    {t.projects.readCase} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </p>
                </div>
                </Tilt>
              </Link>
            </li>
          ))}
        </ol>
        <SmallProjects title={t.projects.enterpriseTitle} items={t.projects.enterprise} />
        <SmallProjects title={t.projects.moreTitle} items={t.projects.more} />
      </Container>
    </main>
  );
}

export function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = getDict(lang);
  const index = t.projects.items.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = t.projects.items[index];
  const next = t.projects.items[(index + 1) % t.projects.items.length];
  const meta = getProjectMeta(slug);
  const related = meta?.relatedPost ? getPost(meta.relatedPost) : undefined;

  return (
    <main id="main">
      <Container spine="start" className="pb-24">
        <PageHeader back={{ href: localize(lang, '/projects/'), label: t.projects.pageTitle }} chat={{ ask: t.chat.project.replace('{name}', p.name), agent: t.chat.agent, name: 'get_case_study', args: `{ "slug": "${p.slug}" }` }} kicker={t.projects.caseStudy} title={p.name} lead={p.tagline}>
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-faint">{t.projects.roleLabel}</dt>
              <dd className="mt-1">{p.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-faint">{t.projects.yearLabel}</dt>
              <dd className="mt-1">{p.year}</dd>
            </div>
            {p.links.length > 0 && (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-faint">{t.projects.linksLabel}</dt>
                <dd className="mt-1 flex flex-wrap gap-4">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${t.projects.visit} ${l.label}`} className="relative inline-flex items-center gap-1.5 underline decoration-rule after:absolute after:inset-x-0 after:-inset-y-2.5 after:content-[''] underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                      {l.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </PageHeader>

        <p className="max-w-3xl border-t border-rule pt-10 text-2xl font-medium leading-snug sm:text-[1.7rem]">{p.summary}</p>

        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
          <section>
            <h2 className={label}>{t.projects.problemLabel}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-soft">{p.problem}</p>
          </section>
          <section>
            <h2 className={label}>{t.projects.solutionLabel}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-soft">{p.solution}</p>
          </section>
        </div>

        <section className="mt-16">
          <h2 className={label}>{t.projects.archLabel}</h2>
          <div className="mt-5"><ArchDiagram layers={p.architecture.layers} caption={p.architecture.caption} /></div>
        </section>

        {meta?.hasDemo && (
          <div className="mt-20 border-t border-rule pt-16">
            <McpDemo t={t.demo} />
            {/* A plain link: the lab is a static page outside the app, in English only. */}
            {/* The lab is a stand-alone page outside the app, so it needs a plain link. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <p className="mt-8"><a href="/projects/navoy/lab/" className={btnSecondary}><Box className="h-4 w-4" aria-hidden /> {t.projects.labLink} <ArrowRight className="h-4 w-4" aria-hidden /></a></p>
          </div>
        )}

        <section className="mt-20">
          <h2 className={label}>{t.projects.resultsLabel}</h2>
          <ol className="mt-5 grid gap-x-12 border-t border-rule sm:grid-cols-2">
            {p.results.map((r, i) => (
              <li key={r} className="flex gap-4 border-b border-rule py-5">
                <span className="pt-1 font-mono text-xs text-faint" aria-hidden>{two(i + 1)}</span>
                <span className="text-[17px] leading-snug">{r}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className={label}>{t.projects.stackLabel}</h2>
          <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
        </section>

        {related && (
          <section className="mt-16">
            <h2 className={label}>{t.projects.relatedPost}</h2>
            <p className="mt-4"><ArrowLink href={localize(lang, `/writing/${related.slug}/`)}>{related[lang].title}</ArrowLink></p>
          </section>
        )}

        <nav aria-label={t.projects.next} className="mt-20 border-t border-rule pt-10">
          <p className="font-mono text-xs uppercase tracking-wider text-faint">{t.projects.next}</p>
          <Link href={localize(lang, `/projects/${next.slug}/`)} className="group mt-3 inline-flex min-h-11 max-w-full items-center gap-3 font-display text-[clamp(1.5rem,7.4vw,2.25rem)] transition-colors hover:text-accent sm:text-5xl">
            {next.name} <ArrowRight className="h-7 w-7 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </nav>
      </Container>
    </main>
  );
}
