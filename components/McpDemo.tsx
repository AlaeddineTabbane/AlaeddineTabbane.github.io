'use client';
import { useState } from 'react';
import type { DemoText } from '@/lib/i18n/types';
import { TOKENS, TOOLS, simulate, visibleTools, type Action, type Token } from '@/lib/mcp-demo';

/** Colors a pretty-printed JSON string: keys, plain strings, and numbers/booleans. */
function Json({ value }: { value: unknown }) {
  const text = JSON.stringify(value, null, 2);
  const parts: React.ReactNode[] = [];
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] && m[2]) parts.push(<span key={m.index} className="text-ink">{m[1]}</span>, m[2]);
    else if (m[1]) parts.push(<span key={m.index} className="text-soft">{m[1]}</span>);
    else parts.push(<span key={m.index} className="text-accent">{m[0]}</span>);
    last = re.lastIndex;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

const pill = (active: boolean) =>
  `inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-[13px] transition-[color,background-color,border-color,scale] duration-150 ease-out motion-safe:active:scale-[0.97] ${
    active ? 'border-ink bg-ink text-paper' : 'border-rule bg-surface text-soft hover:border-ink hover:text-ink'
  }`;

export function McpDemo({ t }: { t: DemoText }) {
  const [token, setToken] = useState<Token>('viewer');
  const [action, setAction] = useState<Action>({ kind: 'list' });

  const exchange = simulate(token, action);
  const visible = new Set(visibleTools(token).map((tool) => tool.name));
  const count = t.visibleCount.replace('{n}', String(visible.size)).replace('{total}', String(TOOLS.length));
  const failed = exchange.outcome === 'unauthorized' || exchange.outcome === 'callHidden' || exchange.outcome === 'callToolError';

  return (
    <section id="demo" aria-labelledby="demo-title" className="scroll-mt-24">
      <h2 id="demo-title" className="font-display text-4xl leading-tight sm:text-5xl">{t.heading}</h2>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-soft">{t.lead}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-7">
          <fieldset>
            <legend className="font-mono text-xs uppercase tracking-wider text-faint">{t.stepToken}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {TOKENS.map((tk) => (
                <button key={tk} type="button" aria-pressed={token === tk} onClick={() => setToken(tk)} className={pill(token === tk)}>
                  {tk === 'unknown' ? t.unknownToken : tk}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-soft">{t.scopeHint[token]}</p>
          </fieldset>

          <fieldset>
            <legend className="font-mono text-xs uppercase tracking-wider text-faint">{t.stepRequest}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" aria-pressed={action.kind === 'initialize'} onClick={() => setAction({ kind: 'initialize' })} className={pill(action.kind === 'initialize')}>initialize</button>
              <button type="button" aria-pressed={action.kind === 'list'} onClick={() => setAction({ kind: 'list' })} className={pill(action.kind === 'list')}>tools/list</button>
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-faint">{t.toolsHeading} <span className="normal-case tracking-normal">· tools/call</span></p>
            <p className="mt-1.5 text-sm text-soft">{count}</p>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {TOOLS.map((tool) => {
                const active = action.kind === 'call' && action.tool === tool.name;
                const shown = visible.has(tool.name);
                return (
                  <li key={tool.name}>
                    <button type="button" aria-pressed={active} onClick={() => setAction({ kind: 'call', tool: tool.name })}
                      className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 text-left font-mono text-[12.5px] transition-colors ${
                        active ? 'border-ink bg-ink text-paper' : shown ? 'border-rule bg-surface text-ink hover:border-ink' : 'border-dashed border-rule text-faint hover:border-ink hover:text-ink'
                      }`}>
                      <span className="truncate">{tool.name}</span>
                      <span className={`shrink-0 text-xs ${active ? 'opacity-70' : shown ? 'text-ok' : 'text-faint'}`}>{shown ? t.visible : t.hidden}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        </div>

        <div className="min-w-0 overflow-hidden rounded-2xl border border-rule bg-surface font-mono text-[12.5px] leading-relaxed">
          <div className="border-b border-rule px-4 py-2.5 text-xs uppercase tracking-wider text-faint">{t.request}</div>
          <pre className="max-h-64 overflow-auto px-4 py-4 text-faint" tabIndex={0}>
            {exchange.request.headers.join('\n')}{'\n\n'}<Json value={exchange.request.body} />
          </pre>

          <div>
            <div className="flex items-center justify-between gap-3 border-y border-rule px-4 py-2.5 text-xs uppercase tracking-wider text-faint">
              <span>{t.response}</span>
              <span role="status" className={`normal-case tracking-normal ${failed ? 'text-accent' : 'text-ok'}`}>HTTP {exchange.response.status}</span>
            </div>
            <pre data-response key={`${token}:${JSON.stringify(action)}`} className="swap-in max-h-80 overflow-auto px-4 py-4 text-faint" tabIndex={0}><Json value={exchange.response.body} /></pre>

            <div aria-live="polite" aria-atomic="true" className="border-t border-rule bg-paper px-4 py-4 font-sans">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{t.whatHappened}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{t.explain[exchange.outcome]}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 max-w-[66ch] text-sm leading-relaxed text-faint">{t.disclaimer}</p>

      <h3 className="mt-14 font-mono text-xs uppercase tracking-[0.18em] text-accent">{t.lessonsHeading}</h3>
      <ol className="mt-5 grid gap-x-8 gap-y-8 border-t border-rule pt-8 md:grid-cols-3">
        {t.lessons.map((l, i) => (
          <li key={l.title}>
            <p className="font-mono text-xs text-faint" aria-hidden>{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-2 font-display text-2xl leading-snug">{l.title}</p>
            <p className="mt-2 leading-relaxed text-soft">{l.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
