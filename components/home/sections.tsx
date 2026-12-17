import Image from 'next/image';
import Link from 'next/link';
import { Activity, ArrowRight, Atom, Cloud, Database, Download, GraduationCap, Key, Languages, Mail, MapPin, Network, Panels, Server, Smartphone, Target } from '@/components/icons/Animated';
import { getDict, localize, type Lang } from '@/lib/i18n';
import type { ArchLayer } from '@/lib/i18n/types';
import { CV_PATH, GITHUB_URL, LINKEDIN_URL } from '@/lib/site';
import { POSTS } from '@/lib/data/posts';
import { getProjectMeta } from '@/lib/data/projects';
import { ArrowLink, Section, SectionHeading, btnPrimary, textLink } from '@/components/ui';
import { PostRow } from '@/components/PostRow';
import { Exchange } from '@/components/chat';
import { CopyEmail } from './CopyEmail';
import { Tilt } from './Tilt';
import { GithubIcon, LinkedinIcon } from '@/components/icons/SocialIcons';

/** A small sketch of how a project is built: its layers, top to bottom. The full diagram is on the case study page. */
function MiniArch({ layers }: { layers: ArchLayer[] }) {
  return (
    <>
    {/* Phones: the same layers as one quiet line, since the stacked sketch does not fit. */}
    <p aria-hidden className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-xs text-faint sm:hidden">
      {layers.map((layer, i) => (
        <span key={layer.label} className="inline-flex items-center gap-1.5">
          {i > 0 && <ArrowRight className="h-3 w-3" />}
          {layer.label}
        </span>
      ))}
    </p>
    <ol aria-hidden className="hidden w-full flex-col sm:flex">
      {layers.map((layer, i) => (
        <li key={layer.label} className="flex flex-col items-center">
          {i > 0 && <span className="h-2.5 w-px bg-rule" />}
          <span className="w-full rounded-full border border-rule bg-surface px-3 py-1.5 text-center font-mono text-xs leading-tight text-soft transition-colors group-hover:border-faint">{layer.label}</span>
        </li>
      ))}
    </ol>
    </>
  );
}

export function WorkSection({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Section id="projects" quick>
      <SectionHeading title={t.projects.heading} sub={t.projects.subtitle} action={<ArrowLink href={localize(lang, '/projects/')}>{t.projects.viewAll}</ArrowLink>} />
      <ol className="border-t border-rule">
        {t.projects.items.map((p) => (
          // The whole row opens the case study: the title link is stretched over it.
          <li key={p.slug} className="reveal group border-b border-rule [--ly:4.67rem] sm:[--ly:4.9rem]">
            <Tilt className="grid items-center gap-x-10 gap-y-5 py-8 sm:grid-cols-[minmax(0,1fr)_13rem]">
              <div>
                <p className="font-mono text-xs text-soft">{p.year} · {p.role}</p>
                <div className="z2 mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <h3 className="min-w-0 font-display text-[clamp(1.5rem,7.5vw,1.875rem)] leading-tight [overflow-wrap:anywhere] sm:text-4xl">
                  <Link href={localize(lang, `/projects/${p.slug}/`)} className="inline-flex items-center gap-3 transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
                    <span className="u-mark">{p.name}</span>
                    <ArrowRight className="h-6 w-6 shrink-0 text-faint transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden />
                  </Link>
                  </h3>
                  {getProjectMeta(p.slug)?.hasDemo && (
                    <Link href={localize(lang, `/projects/${p.slug}/#demo`)} className="relative z-10 inline-flex min-h-8 items-center after:absolute after:-inset-x-1 after:-inset-y-1.5 after:content-[''] rounded-full bg-mark px-3 font-mono text-xs font-normal uppercase leading-none tracking-wider text-on-mark transition-colors hover:bg-ink hover:text-paper">{t.projects.demoBadge}</Link>
                  )}
                </div>
                <p className="mt-2 max-w-2xl text-soft">{p.tagline}</p>
                <p className="mt-1.5 max-w-2xl font-medium text-ink">{p.outcome}</p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-faint">{p.stack.slice(0, 6).join(' · ')}</p>
              </div>
              <div className="z3"><MiniArch layers={p.architecture.layers} /></div>
            </Tilt>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function ExperienceSection({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Section id="experience" quick>
      <SectionHeading title={t.experience.heading} sub={t.experience.subtitle} action={<ArrowLink href={localize(lang, '/experience/')}>{t.experience.viewAll}</ArrowLink>} />
      <ul className="border-t border-rule">
        {t.experience.roles.slice(0, 4).map((r) => (
          <li key={r.company + r.period} className="reveal grid gap-x-8 gap-y-1 border-b border-rule py-6 sm:grid-cols-[12rem_minmax(0,1fr)]">
            <p className="font-mono text-xs leading-6 text-faint">{r.period}</p>
            <div>
              <h3 className="text-lg font-medium leading-snug">{r.title} <span className="text-soft">· {r.company}</span></h3>
              <p className="mt-1.5 text-soft">{r.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function WritingSection({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Section id="writing" quick>
      <SectionHeading title={t.writing.heading} sub={t.writing.subtitle} action={<ArrowLink href={localize(lang, '/writing/')}>{t.writing.viewAll} ({POSTS.length})</ArrowLink>} />
      <div className="border-t border-rule">
        {POSTS.slice(0, 4).map((p) => (
          <PostRow key={p.slug} lang={lang} tagLabels={t.writing.tags} post={{ slug: p.slug, date: p.date, tags: p.tags, title: p[lang].title, excerpt: p[lang].excerpt }} />
        ))}
      </div>
    </Section>
  );
}

/* One icon per Stack group and per About fact, in the order of the dictionaries. */
const STACK_ICONS = [Network, Panels, Atom, Server, Smartphone, Database, Cloud, Activity, Key];
const FACT_ICONS = [MapPin, Languages, Target, GraduationCap];

function FactIcon({ i }: { i: number }) {
  const Icon = FACT_ICONS[i];
  return <Icon className="h-4 w-4" />;
}

export function StackSection({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Section id="stack" quick>
      <SectionHeading title={t.skills.heading} sub={t.skills.subtitle} />
      <dl className="border-t border-rule">
        {t.skills.groups.map((g, gi) => {
          const Icon = STACK_ICONS[gi];
          return (
          <div key={g.label} className="reveal ai-host group grid gap-x-8 gap-y-2 border-b border-rule py-5 sm:grid-cols-[12rem_minmax(0,1fr)]">
            <dt className="flex items-start gap-2.5 font-mono text-xs uppercase leading-7 tracking-wider text-faint">{Icon && <span className="ai-in mt-1.5 text-soft transition-colors group-hover:text-accent"><Icon className="h-4 w-4" /></span>}{g.label}</dt>
            <dd className="min-w-0 leading-7 text-soft">
              {g.items.map((item, i) => (
                <span key={item}>
                  <span className={i < 3 ? 'text-ink' : undefined}>{item}</span>
                  {i < g.items.length - 1 && <span className="px-2 text-faint" aria-hidden>/</span>}
                  <wbr />
                </span>
              ))}
            </dd>
          </div>
        );
        })}
      </dl>
    </Section>
  );
}

export function AboutSection({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Section id="about" quick>
      <SectionHeading title={t.about.heading} />
      <div className="grid gap-10 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8">
        <div className="reveal float-stage w-40 sm:w-full">
          <div className="float-box">
            <Image src="/headshot.jpg" alt={t.about.photoAlt} width={480} height={480} sizes="(min-width: 640px) 192px, 160px" className="aspect-square w-full rounded-2xl object-cover" />
            <span aria-hidden className="float-bit float-bit-dot" />
          </div>
        </div>
        <div className="reveal">
          <div className="max-w-2xl space-y-5 text-[17px] leading-relaxed text-soft">
            {t.about.bio.map((p, i) => <p key={i} className={i === 0 ? 'text-ink' : undefined}>{p}</p>)}
          </div>
          <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-rule pt-8 sm:grid-cols-2">
            {t.about.facts.map((f, fi) => (
              <div key={f.label} className="ai-host group">
                <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-faint">{fi < FACT_ICONS.length && <span className="ai-in text-soft transition-colors group-hover:text-accent"><FactIcon i={fi} /></span>}{f.label}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function ContactSection({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Section id="contact">
      <Exchange ask={t.chat.contact} agent={t.chat.agent} name="get_contact" />
      <div className="seq-body">
        <h2 className="max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl">{t.contact.title}</h2>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-soft">{t.contact.blurb}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a href={`mailto:${t.contact.email}`} className="float-btn mb-3 sm:mb-0"><span className={`face ${btnPrimary}`}><Mail className="h-4 w-4" aria-hidden /> {t.contact.emailCta}</span></a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:ml-3">
            <a href={CV_PATH[lang]} download className={textLink}><Download className="h-4 w-4" aria-hidden /> {t.hero.ctaCv}</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={textLink}><LinkedinIcon className="h-4 w-4" /> LinkedIn<span className="sr-only"> ({t.nav.newTab})</span></a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={textLink}><GithubIcon className="h-4 w-4" /> GitHub<span className="sr-only"> ({t.nav.newTab})</span></a>
          </div>
        </div>
        <CopyEmail email={t.contact.email} copy={t.contact.copy} copied={t.contact.copied} />
        <p className="ai-host mt-6 flex w-fit items-center gap-2 font-mono text-xs text-faint"><MapPin className="h-3.5 w-3.5" aria-hidden /> {t.contact.location}</p>
      </div>
    </Section>
  );
}
