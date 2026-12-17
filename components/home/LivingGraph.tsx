import type { Lang } from '@/lib/i18n/types';

export const GRAPH_LABELS: Record<Lang, { agent: string; server: string; tools: [string, string, string]; alt: string }> = {
  en: { agent: 'AI agent', server: 'MCP server', tools: ['Hotels', 'Flights', 'Activities'], alt: 'An AI agent sends requests through the MCP server to hotel, flight and activity search.' },
  fr: { agent: 'Agent IA', server: 'Serveur MCP', tools: ['Hôtels', 'Vols', 'Activités'], alt: 'Un agent IA envoie ses requêtes, via le serveur MCP, vers la recherche d’hôtels, de vols et d’activités.' },
};

/** Each branch is a kind of search the server exposes. Nothing below that level is shown on purpose. */
const BRANCHES = [{ x: 50, y: 200 }, { x: 150, y: 222 }, { x: 250, y: 200 }];

/**
 * The site mark, alive: signals travel from the agent, through the MCP server,
 * to its tools. Without animation it is a plain diagram.
 */
export function LivingGraph({ lang, className = '', style }: { lang: Lang; className?: string; style?: React.CSSProperties }) {
  const t = GRAPH_LABELS[lang];
  return (
    <svg viewBox="-32 0 364 262" role="img" aria-label={t.alt} className={className} style={style}>
      <g className="stroke-rule" strokeWidth="2" strokeLinecap="round">
        <line x1="150" y1="30" x2="150" y2="112" />
        {BRANCHES.map((b) => <line key={b.x} x1="150" y1="112" x2={b.x} y2={b.y} />)}
      </g>
      {BRANCHES.map((b, i) => (
        <circle key={b.x} r="4.5" className="lg-signal fill-accent"
          style={{ offsetPath: `path('M150 30L150 112L${b.x} ${b.y}')`, animationDelay: `${i * 1.1}s` }} />
      ))}
      <circle cx="150" cy="112" r="22" className="lg-ring fill-mark" />
      <circle cx="150" cy="112" r="22" className="fill-mark" />
      <circle cx="150" cy="30" r="10" className="fill-ink" />
      {BRANCHES.map((b) => <circle key={b.x} cx={b.x} cy={b.y} r="10" className="fill-ink" />)}
      <g className="fill-faint font-mono" fontSize="10.5">
        <text x="168" y="34">{t.agent}</text>
        <text x="180" y="116">{t.server}</text>
        {BRANCHES.map((b, i) => <text key={b.x} x={b.x} y={b.y + 28} textAnchor="middle">{t.tools[i]}</text>)}
      </g>
    </svg>
  );
}
