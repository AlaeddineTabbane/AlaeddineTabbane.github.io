/**
 * The site reads as a conversation: a visitor asks a question, the "portfolio
 * agent" calls a tool, and the section below is the result.
 *
 * Inside a `data-seq` block these play in order when the block scrolls into
 * view: the question pops in, the tool call "thinks", then the answer appears.
 * The classes `seq-ask`, `seq-call` and `seq-body` mark the three steps.
 */
import { Tilt } from '@/components/home/Tilt';

/** The visitor's question, as a chat bubble on the right. */
export function Ask({ children }: { children: React.ReactNode }) {
  return (
    <div className="seq-ask ml-auto w-fit max-w-[min(34rem,90%)]">
      <Tilt className="rounded-[1.4rem] rounded-br-md bg-ink px-5 py-3 text-[17px] leading-snug text-paper">
        <p className="z2">{children}</p>
      </Tilt>
    </div>
  );
}

/** The tool call that "fetches" a section. Decorative, so hidden from screen readers. */
export function ToolCall({ name, args, note = '200 OK' }: { name: string; args?: string; note?: string }) {
  return (
    <p aria-hidden className="inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl border border-rule bg-surface px-3 py-2 font-mono text-xs text-faint">
      <span className="tc-dot h-2 w-2 shrink-0 rounded-full bg-ok" />
      <span>tools/call</span>
      <span><span className="font-semibold text-accent">{name}</span>({args ?? ''})</span>
      <span className="tc-slot">
        <span className="tc-dots"><i /><i /><i /></span>
        <span className="tc-note">· {note}</span>
      </span>
    </p>
  );
}

/** A question followed by the agent's tool call. Sits above a section or page title. */
export function Exchange({ ask, agent, name, args, note }: { ask: string; agent: string; name: string; args?: string; note?: string }) {
  return (
    <div className="mb-8">
      <Ask>{ask}</Ask>
      <div className="seq-call">
        <p className="mb-2 mt-7 font-mono text-xs uppercase tracking-[0.14em] text-faint">{agent}</p>
        <ToolCall name={name} args={args} note={note} />
      </div>
    </div>
  );
}
