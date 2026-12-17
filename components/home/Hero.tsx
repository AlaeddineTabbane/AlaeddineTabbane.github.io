import Link from 'next/link';
import { ArrowRight, Download, Mail } from '@/components/icons/Animated';
import { getDict, localize, type Lang } from '@/lib/i18n';
import { CV_PATH } from '@/lib/site';
import { TOOLS, visibleTools } from '@/lib/mcp-demo';
import { Container, GraphNode, btnPrimary, btnSecondary, textLink } from '@/components/ui';
import { Ask, Exchange, ToolCall } from '@/components/chat';
import { GRAPH_LABELS, LivingGraph } from './LivingGraph';
import { FlipStat } from './FlipStat';
import { Graph3D } from './Graph3D';

const REQUEST = `{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/list"
}`;

/** The title with its last words run over with a highlighter. */
function Title({ text, mark }: { text: string; mark: string }) {
  const at = text.lastIndexOf(mark);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="mark-sweep box-decoration-clone rounded-xl px-2">{mark}</mark>
      {text.slice(at + mark.length)}
    </>
  );
}

/** A still frame of the MCP demo: what a read-only token gets back from `tools/list`. */
function DemoTeaser({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const visible = new Set(visibleTools('viewer').map((tool) => tool.name));
  return (
    <figure className="seq-body max-w-2xl">
      <div className="overflow-hidden rounded-3xl border border-rule bg-surface font-mono text-[12.5px] leading-relaxed">
        <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3 text-faint">
          <span>POST /demo</span>
          <span>Bearer · scope: <span className="text-accent">viewer</span></span>
        </div>
        <pre className="overflow-x-auto px-5 py-4 text-soft">{REQUEST}</pre>
        <div className="border-t border-rule px-5 py-4">
          <p className="text-accent">→ {t.hero.teaserResult}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {TOOLS.map((tool) => (
              <li key={tool.name} className={`rounded-full border px-2.5 py-1 text-xs ${visible.has(tool.name) ? 'border-rule text-ink' : 'border-dashed border-rule text-faint line-through decoration-faint/60'}`}>
                {tool.name}
              </li>
            ))}
          </ul>
        </div>
        <Link href={localize(lang, '/projects/navoy/#demo')} className="group flex min-h-12 items-center justify-between border-t border-rule px-5 font-sans text-[15px] font-semibold transition-colors hover:bg-mark hover:text-on-mark">
          {t.hero.teaserLink}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
        {/* The lab is a stand-alone page outside the app, so it needs a plain link. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/projects/navoy/lab/" className="group flex min-h-12 items-center justify-between border-t border-rule px-5 font-sans text-[15px] font-semibold transition-colors hover:bg-mark hover:text-on-mark">
          {t.projects.labLink}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
      <figcaption className="mt-3 font-mono text-xs text-faint">{t.hero.teaserCaption}</figcaption>
    </figure>
  );
}

/** The opening of the conversation: who he is, and where to go next. */
export function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Container spine="start" className="pb-6 pt-10 sm:pb-8 sm:pt-14">
      {/* Marked as seen in the HTML: the first screen must not wait for the page script. */}
      <div data-seq data-seen="">
      <Exchange ask={t.chat.intro} agent={t.chat.agent} name="get_profile" />
      <div className="grid items-center gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <div>
      <p className="seq-body font-mono text-[13px] uppercase tracking-[0.14em] text-soft">{t.hero.kicker}</p>
      <div className="g-big relative mt-4">
        <GraphNode />
        <h1 style={{ '--i': 1 } as React.CSSProperties} className="seq-body g-in font-display text-[clamp(2.4rem,6.4vw,3.75rem)] leading-[1.05]">
          <Title text={t.hero.title} mark={t.hero.titleMark} />
        </h1>
      </div>
      <p style={{ '--i': 3 } as React.CSSProperties} className="seq-body mt-7 max-w-2xl text-lg leading-relaxed text-soft">{t.hero.lead}</p>

      <div style={{ '--i': 5 } as React.CSSProperties} className="seq-body mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {/* The one floating button of the site: the link stays still, the pill inside it hovers. */}
        <Link href={localize(lang, '/projects/')} className="float-btn mb-3 sm:mb-0">
          <span className={`face ${btnPrimary}`}>{t.hero.ctaWork} <ArrowRight className="h-4 w-4" aria-hidden /></span>
        </Link>
        <a href={`mailto:${t.contact.email}`} className={btnSecondary}>
          <Mail className="h-4 w-4" aria-hidden /> {t.hero.ctaEmail}
        </a>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:ml-3">
          <Link href={localize(lang, '/projects/navoy/#demo')} className={textLink}>{t.hero.ctaDemo}</Link>
          <a href={CV_PATH[lang]} download className={textLink}>
            <Download className="h-4 w-4" aria-hidden /> {t.hero.ctaCv}
          </a>
        </div>
      </div>
      {/* The header shows this on wide screens only; here it covers phones and tablets. */}
      <p style={{ '--i': 6 } as React.CSSProperties} className="seq-body mt-6 inline-flex items-center gap-2 font-mono text-xs text-ok lg:hidden">
        <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden />
        {t.nav.openToWork}
      </p>
      </div>
      <Graph3D labels={GRAPH_LABELS[lang]} alt={GRAPH_LABELS[lang].alt} style={{ '--i': 6 } as React.CSSProperties} className="seq-body mx-auto w-full max-w-[21rem]"><LivingGraph lang={lang} className="w-full" /></Graph3D>
      </div>
      </div>
    </Container>
  );
}

/** The proof, after the case studies: the numbers, and a look at the MCP server. */
export function Proof({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Container spine className="py-12 sm:py-16">
      <div data-seq>
        <Ask>{t.chat.results}</Ask>
        <div className="seq-call mt-7"><ToolCall name="get_results" note={`${t.hero.stats.length} results`} /></div>
        <div className={`mt-6 grid gap-5 sm:grid-cols-2 ${t.hero.stats.length > 2 ? 'lg:grid-cols-4' : ''}`}>
          {t.hero.stats.map((s, i) => (
            <FlipStat key={s.label} {...s} hint={t.hero.flipHint} bit={i % 2 ? 'dot' : 'square'} />
          ))}
        </div>
      </div>

      <div data-seq className="mt-16">
        <Ask>{t.chat.demo}</Ask>
        <div className="seq-call mb-4 mt-7"><ToolCall name="tools/list" args="" note="scope: viewer" /></div>
        <DemoTeaser lang={lang} />
      </div>
    </Container>
  );
}
