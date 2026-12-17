import { Calendar, ExternalLink, MapPin } from '@/components/icons/Animated';
import { getDict, localize, type Lang } from '@/lib/i18n';
import { Container, PageHeader, Tag } from '@/components/ui';

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export function ExperiencePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <main id="main">
      <Container spine="start" className="pb-24">
        <PageHeader back={{ href: localize(lang, '/'), label: t.nav.backHome }} chat={{ ask: t.chat.career, agent: t.chat.agent, name: 'get_career', note: `${t.experience.roles.length} roles` }} title={t.experience.pageTitle} lead={t.experience.pageLead} />
        <ol className="border-t border-rule">
          {t.experience.roles.map((r) => (
            <li key={r.company + r.period} className="reveal ai-host grid gap-x-8 gap-y-3 border-b border-rule py-10 [--ly:3.25rem] sm:grid-cols-[12rem_minmax(0,1fr)]">
              <div className="font-mono text-xs leading-6 text-faint">
                <p className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5" />{r.period}</p>
                <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{r.location}</p>
              </div>
              <div>
                <h2 className="font-display text-3xl leading-tight">{r.title}</h2>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg text-soft">
                  {r.company}
                  {r.link && (
                    <a href={r.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-faint transition-colors hover:text-accent">
                      {host(r.link)} <ExternalLink className="h-3 w-3" aria-hidden />
                    </a>
                  )}
                </p>
                <ul className="mt-4 max-w-3xl space-y-3 text-[16px] leading-relaxed text-soft">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex max-w-[62ch] gap-3">
                      <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">{r.tech.map((x) => <Tag key={x}>{x}</Tag>)}</div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </main>
  );
}
