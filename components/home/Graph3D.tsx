'use client';
import { useEffect, useRef, useState } from 'react';
import type { GraphLabels } from './graph3d-scene';

/**
 * The home page graph in real 3D. The flat drawing passed as `children` shows
 * first, angled and hovering. Once the page is idle the 3D model loads and
 * takes its place. Visitors who asked for less motion, and browsers without
 * WebGL, keep the drawing.
 */
export function Graph3D({ children, labels, alt, className = '', style }: { children: React.ReactNode; labels: GraphLabels; alt: string; className?: string; style?: React.CSSProperties }) {
  const stage = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const host = stage.current;
    if (!host || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /2g$/.test(conn?.effectiveType ?? '')) return;
    let gone = false;
    let stop = () => {};
    const start = () => {
      import('./graph3d-scene')
        .then((m) => {
          if (gone) return;
          stop = m.mount(host, labels, () => setLive(true));
        })
        .catch(() => {});
    };
    const idle = typeof window.requestIdleCallback === 'function';
    const id = idle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1200);
    return () => {
      gone = true;
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      stop();
      setLive(false);
    };
  }, [labels]);

  return (
    <div className={`g3d ${live ? 'g3d-live' : ''} ${className}`} style={style}>
      <div className="g3d-tilt">
        <div className="g3d-float">{children}</div>
      </div>
      <div ref={stage} className="g3d-stage" role={live ? 'img' : undefined} aria-label={live ? alt : undefined} aria-hidden={live ? undefined : true} />
    </div>
  );
}
