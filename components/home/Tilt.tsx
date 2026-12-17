'use client';
import { useRef } from 'react';

/**
 * A box that leans toward the mouse. The outer element receives the pointer and
 * stays still; only the inner one turns, so it never slides out from under the
 * pointer. Touch screens and visitors who asked for less motion get no tilt.
 */
export function Tilt({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const card = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = card.current;
    if (!el || e.pointerType !== 'mouse' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.dataset.live = '';
    el.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
  };
  const rest = () => {
    const el = card.current;
    if (!el) return;
    delete el.dataset.live;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="tilt" onPointerMove={move} onPointerLeave={rest}>
      <div ref={card} className={`tilt-card ${className}`}>{children}</div>
    </div>
  );
}
