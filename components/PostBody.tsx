import type { Block } from '@/lib/data/posts';

const prose = 'text-[17px] leading-[1.75] text-soft';

export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i} className={prose}>{b.text}</p>;
          case 'point':
            return (
              <div key={i} className="pt-2">
                <h2 className="font-display text-2xl leading-snug text-ink">{b.title}</h2>
                <p className={`mt-2 ${prose}`}>{b.text}</p>
              </div>
            );
          case 'list':
            return (
              <div key={i}>
                {b.label && <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{b.label}</p>}
                <ul className="mt-3 space-y-2.5">
                  {b.items.map((it, j) => (
                    <li key={j} className={`flex gap-3 ${prose}`}>
                      <span aria-hidden className="mt-[0.72em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>
                        {it.lead && <strong className="font-semibold text-ink">{it.lead}</strong>}
                        {it.lead && ' '}
                        {it.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          case 'note':
            return <p key={i} role="note" className={`border-l-2 border-accent pl-5 ${prose} text-ink`}>{b.text}</p>;
        }
      })}
    </div>
  );
}
