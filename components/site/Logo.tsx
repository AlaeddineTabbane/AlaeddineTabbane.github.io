/** The site mark: an "A" drawn as an agent connected to its tools. It draws itself on the first load. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <rect width="64" height="64" rx="14" className="fill-ink" />
      <g className="stroke-paper" strokeWidth="4" strokeLinecap="round" fill="none">
        <path className="logo-line" d="M32 15 16 49" />
        <path className="logo-line" d="M32 15l16 34" />
        <path className="logo-line" d="M24 36h16" />
      </g>
      <circle className="logo-node fill-mark" cx="32" cy="15" r="7" />
      <circle className="logo-node fill-paper" cx="16" cy="49" r="6" />
      <circle className="logo-node fill-paper" cx="48" cy="49" r="6" />
    </svg>
  );
}
