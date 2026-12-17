import type { CSSProperties, ReactNode } from 'react';

/**
 * Animated icons. The drawings are Lucide's (ISC licence), split into parts so
 * that one part can move. A moving part has the class "m" and carries its own
 * target transform in --to; the rules in globals.css play it when the link,
 * button or ".ai-host" row around the icon is hovered or focused.
 * Strokes use currentColor, so every theme colours them.
 */

type P = { className?: string; 'aria-hidden'?: boolean };

/** Target transform of a moving part, with optional origin, delay and duration. */
const mv = (to: string, o?: string, d?: number, t?: number): CSSProperties =>
  ({ '--to': to, ...(o ? { '--o': o } : {}), ...(d ? { '--d': `${d}ms` } : {}), ...(t ? { '--t': `${t}ms` } : {}) }) as CSSProperties;

function Svg({ className, self, children }: P & { self?: CSSProperties; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`ai${self ? ' m' : ''}${className ? ` ${className}` : ''}`}
      style={self}
    >
      {children}
    </svg>
  );
}

/* ---- Icons the site already had ---- */

export const ArrowRight = ({ className }: P) => (
  <Svg className={className}>
    <path className="m" style={mv('scaleX(1.35)', '0% 50%')} d="M5 12h14" />
    <path className="m" style={mv('translateX(4px)')} d="m12 5 7 7-7 7" />
  </Svg>
);

export const ArrowLeft = ({ className }: P) => (
  <Svg className={className}>
    <path className="m" style={mv('scaleX(1.35)', '100% 50%')} d="M19 12H5" />
    <path className="m" style={mv('translateX(-4px)')} d="m12 19-7-7 7-7" />
  </Svg>
);

/** The flap opens. */
export const Mail = ({ className }: P) => (
  <Svg className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path className="m" style={mv('scaleY(-1)', '50% 0%', 0, 320)} d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
  </Svg>
);

/** The arrow drops into the tray and comes back from above. */
export const Download = ({ className }: P) => (
  <Svg className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <g className="ai-drop">
      <path d="M12 15V3" />
      <path d="m7 10 5 5 5-5" />
    </g>
  </Svg>
);

/** The arrow leaves the box. */
export const ExternalLink = ({ className }: P) => (
  <Svg className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <g className="m" style={mv('translate(3px, -3px)')}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </g>
  </Svg>
);

/** The pin hops. */
export const MapPin = ({ className }: P) => (
  <Svg className={className}>
    <g className="m" style={mv('translateY(-4px)')}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </g>
  </Svg>
);

/** The cube turns once. */
export const Box = ({ className }: P) => (
  <Svg className={className} self={mv('rotateY(180deg)', 'center', 0, 520)}>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </Svg>
);

/** The check mark draws itself when it appears. */
export const Check = ({ className }: P) => (
  <Svg className={className}>
    <path className="ai-draw" pathLength={1} d="M20 6 9 17l-5-5" />
  </Svg>
);

/** The two sheets slide apart. */
export const Copy = ({ className }: P) => (
  <Svg className={className}>
    <rect className="m" style={mv('translate(1.5px, 1.5px)')} width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path className="m" style={mv('translate(-1.5px, -1.5px)')} d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </Svg>
);

export const RotateCw = ({ className }: P) => (
  <Svg className={className} self={mv('rotate(180deg)', 'center', 0, 420)}>
    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
  </Svg>
);

/** The lines shorten one after the other. */
export const Menu = ({ className }: P) => (
  <Svg className={className}>
    <path d="M4 5h16" />
    <path className="m" style={mv('scaleX(0.7)', '0% 50%', 40)} d="M4 12h16" />
    <path className="m" style={mv('scaleX(0.45)', '0% 50%', 80)} d="M4 19h16" />
  </Svg>
);

export const X = ({ className }: P) => (
  <Svg className={className} self={mv('rotate(90deg)')}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Svg>
);

/** The palette leans and its paint dots pop one by one. */
export const Palette = ({ className }: P) => (
  <Svg className={className} self={mv('rotate(-18deg)')}>
    <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
    <circle className="m" style={mv('scale(1.9)', 'center', 0)} cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle className="m" style={mv('scale(1.9)', 'center', 50)} cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle className="m" style={mv('scale(1.9)', 'center', 100)} cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle className="m" style={mv('scale(1.9)', 'center', 150)} cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  </Svg>
);

/** The rays turn. */
export const Sun = ({ className }: P) => (
  <Svg className={className}>
    <circle className="m" style={mv('scale(1.15)')} cx="12" cy="12" r="4" />
    <path className="m" style={mv('rotate(90deg)', 'center', 0, 520)} d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </Svg>
);

export const Moon = ({ className }: P) => (
  <Svg className={className} self={mv('rotate(-24deg)')}>
    <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
  </Svg>
);

/* ---- New icons: the Stack groups ---- */

/** A signal passes from the top node to the two below. */
export const Network = ({ className }: P) => (
  <Svg className={className}>
    <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3m-7-4V8" />
    <rect className="m" style={mv('scale(1.3)')} width="6" height="6" x="9" y="2" rx="1" />
    <rect className="m" style={mv('scale(1.3)', 'center', 90)} width="6" height="6" x="2" y="16" rx="1" />
    <rect className="m" style={mv('scale(1.3)', 'center', 160)} width="6" height="6" x="16" y="16" rx="1" />
  </Svg>
);

/** The side panel widens. */
export const Panels = ({ className }: P) => (
  <Svg className={className}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path className="m" style={mv('translateX(4px)')} d="M9 21V9" />
  </Svg>
);

/** The orbits turn around the core. */
export const Atom = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="1" />
    <g className="m" style={mv('rotate(180deg)', 'center', 0, 700)}>
      <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" />
      <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />
    </g>
  </Svg>
);

/** The two status lights come on in turn. */
export const Server = ({ className }: P) => (
  <Svg className={className}>
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
    <path className="m" style={mv('scale(1.8)')} d="M6 6h.01" />
    <path className="m" style={mv('scale(1.8)', 'center', 120)} d="M6 18h.01" />
  </Svg>
);

/** The phone tilts. */
export const Smartphone = ({ className }: P) => (
  <Svg className={className} self={mv('rotate(-16deg)')}>
    <rect width="12" height="20" x="6" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </Svg>
);

/** The top disc lifts. */
export const Database = ({ className }: P) => (
  <Svg className={className}>
    <ellipse className="m" style={mv('translateY(-3px)')} cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 3 0 0 0 18 0V5" />
    <path d="M3 12a9 3 0 0 0 18 0" />
  </Svg>
);

/** The cloud drifts. */
export const Cloud = ({ className }: P) => (
  <Svg className={className}>
    <path className="m" style={mv('translate(3px, -1.5px)', 'center', 0, 420)} d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" />
  </Svg>
);

/** The pulse line traces itself again. */
export const Activity = ({ className }: P) => (
  <Svg className={className}>
    <path className="ai-trace" pathLength={1} d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
  </Svg>
);

/** The key turns. */
export const Key = ({ className }: P) => (
  <Svg className={className} self={mv('rotate(-30deg)')}>
    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
  </Svg>
);

/* ---- New icons: the About facts ---- */

/** The two scripts move apart. */
export const Languages = ({ className }: P) => (
  <Svg className={className}>
    <path className="m" style={mv('translate(-1.5px, -1.5px)')} d="m5 8 6 6m-7 0 6-6 2-3M2 5h12M7 2h1" />
    <path className="m" style={mv('translate(1.5px, 1.5px)')} d="m22 22-5-10-5 10m2-4h6" />
  </Svg>
);

/** The rings close in on the centre. */
export const Target = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="10" />
    <circle className="m" style={mv('scale(0.84)')} cx="12" cy="12" r="6" />
    <circle className="m" style={mv('scale(1.4)', 'center', 80)} cx="12" cy="12" r="2" />
  </Svg>
);

/** The cap is tossed. */
export const GraduationCap = ({ className }: P) => (
  <Svg className={className}>
    <path className="m" style={mv('translateY(-2.5px) rotate(-7deg)')} d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </Svg>
);

/* ---- New icons: dates and articles ---- */

/** The two rings hop one after the other. */
export const Calendar = ({ className }: P) => (
  <Svg className={className}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M3 9h18" />
    <path className="m" style={mv('translateY(-2px)')} d="M8 2v3" />
    <path className="m" style={mv('translateY(-2px)', 'center', 90)} d="M16 2v3" />
  </Svg>
);

const after = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** The lines of text write themselves, top to bottom. */
export const FileText = ({ className }: P) => (
  <Svg className={className}>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" />
    <path className="ai-trace" pathLength={1} d="M8 9h2" />
    <path className="ai-trace" pathLength={1} style={after(90)} d="M8 13h8" />
    <path className="ai-trace" pathLength={1} style={after(180)} d="M8 17h8" />
  </Svg>
);
