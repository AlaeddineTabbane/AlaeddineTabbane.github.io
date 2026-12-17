import Link from 'next/link';
import { ArrowLeft, ArrowRight } from '@/components/icons/Animated';
import { Exchange } from '@/components/chat';

/** A visitor question and the tool call that answers it. */
export interface Chat { ask: string; agent: string; name: string; args?: string; note?: string }

export const btnBase =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-[color,background-color,border-color,scale] duration-150 ease-out motion-safe:active:scale-[0.97]';
export const btnPrimary = `${btnBase} bg-ink font-semibold text-paper hover:bg-mark hover:text-on-mark`;
export const btnSecondary = `${btnBase} border border-edge bg-surface text-ink hover:border-ink`;
/** A quiet text link with an underline, for the actions that come after the main button. */
export const textLink =
  'inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-ink underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent';

/**
 * `spine` hangs the content on the page's graph: a vertical line on the left
 * that section titles and rows attach to. `"start"` is for the first block of a page.
 */
export function Container({ children, className = '', spine }: { children: React.ReactNode; className?: string; spine?: boolean | 'start' }) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-5 sm:px-8 ${className}`}>
      {spine ? <div className={`graph${spine === 'start' ? ' graph-start' : ''}`}><span aria-hidden className="spine" />{children}</div> : children}
    </div>
  );
}

/** A point on the graph's line, with the short branch that leads to a title. */
export function GraphNode() {
  return <><span aria-hidden className="g-node" /><span aria-hidden className="g-edge" /></>;
}

/**
 * One block of the home page. `quick` is for blocks with no question bubble:
 * their title appears at once instead of waiting for the chat sequence.
 */
export function Section({ id, quick, children }: { id?: string; quick?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} data-seq data-quick={quick ? '' : undefined} className="py-12 sm:py-16">
      <Container spine>{children}</Container>
    </section>
  );
}

export function SectionHeading({ chat, title, sub, action }: { chat?: Chat; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 sm:mb-10">
      {chat && <Exchange {...chat} />}
      <div className="relative">
        <GraphNode />
        <div className="seq-body g-in flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 className="font-display text-3xl leading-none sm:text-4xl">{title}</h2>
            {sub && <p className="mt-4 max-w-xl text-soft">{sub}</p>}
          </div>
          {action}
        </div>
      </div>
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded-full border border-rule px-2.5 py-1 font-mono text-xs leading-none text-soft">{children}</span>;
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-ink underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent">
      {children} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-faint transition-colors hover:text-accent">
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> {children}
    </Link>
  );
}

/** Title block shared by the inner pages. */
export function PageHeader({ back, chat, kicker, title, lead, children }: { back: { href: string; label: string }; chat?: Chat; kicker?: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <header data-seq data-seen="" className="pb-10 pt-10 sm:pb-14 sm:pt-14">
      <BackLink href={back.href}>{back.label}</BackLink>
      {chat && <div className="mt-6"><Exchange {...chat} /></div>}
      {kicker && <p className="seq-body mt-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">{kicker}</p>}
      <div className={`g-big relative ${kicker ? 'mt-3' : chat ? '' : 'mt-6'}`}>
        <GraphNode />
        <h1 style={{ '--i': 1 } as React.CSSProperties} className="seq-body g-in font-display text-[clamp(1.75rem,9.4vw,3rem)] leading-[1.02] [overflow-wrap:anywhere] sm:text-6xl">{title}</h1>
      </div>
      {lead && <p style={{ '--i': 2 } as React.CSSProperties} className="seq-body mt-5 max-w-2xl text-lg leading-relaxed text-soft">{lead}</p>}
      {children && <div style={{ '--i': 3 } as React.CSSProperties} className="seq-body">{children}</div>}
    </header>
  );
}
