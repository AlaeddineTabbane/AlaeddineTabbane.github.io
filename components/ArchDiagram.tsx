import type { ArchLayer } from '@/lib/i18n/types';

/**
 * A layered architecture diagram drawn with plain HTML, so it scales, reflows
 * on phones, follows the theme and can be read by a screen reader.
 * Requests flow from the first layer down to the last.
 */
export function ArchDiagram({ layers, caption }: { layers: ArchLayer[]; caption: string }) {
  return (
    <figure>
      <ol className="rounded-2xl border border-rule bg-surface p-4 sm:p-6">
        {layers.map((layer, i) => (
          <li key={layer.label}>
            {i > 0 && (
              <div className="py-2 pl-5 sm:pl-[calc(9.5rem+2.75rem)]" aria-hidden>
                <svg width="12" height="26" viewBox="0 0 12 26" fill="none" className="text-faint">
                  <path d="M6 0v23M1.5 18.5 6 24l4.5-5.5" stroke="currentColor" strokeWidth="1.25" />
                </svg>
              </div>
            )}
            <div className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
              <p className="font-mono text-xs uppercase leading-snug tracking-wider text-faint">{layer.label}</p>
              <ul className="flex flex-wrap gap-2">
                {layer.nodes.map((node) => (
                  <li key={node} className="rounded-lg border border-rule bg-paper px-3 py-2 text-sm leading-snug">{node}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 font-mono text-xs text-faint">{caption}</figcaption>
    </figure>
  );
}
