'use client';
import { useState } from 'react';
import { RotateCw } from '@/components/icons/Animated';

/**
 * One number card. It floats, and a click turns it over: the front shows the
 * number, the back says what stands behind it.
 */
export function FlipStat({ value, label, source, back, hint, bit }: { value: string; label: string; source: string; back: string; hint: string; bit: 'square' | 'dot' }) {
  const [turned, setTurned] = useState(false);
  return (
    <div className="reveal float-stage">
      <div className="float-box">
        <button type="button" aria-pressed={turned} onClick={() => setTurned((v) => !v)} className="flip-card">
          <span className="flip-inner">
            <span className="flip-side border border-rule bg-surface" aria-hidden={turned}>
              <span data-count className="font-display text-5xl tabular-nums leading-none sm:text-6xl">{value}</span>
              <span className="mt-3 block text-base leading-snug text-soft">{label}</span>
              <span className="mt-auto flex items-center justify-between gap-3 pt-4 font-mono text-xs text-faint">
                {source}
                <span className="inline-flex items-center gap-1.5"><RotateCw className="h-3.5 w-3.5" aria-hidden />{hint}</span>
              </span>
            </span>
            <span className="flip-side flip-back" aria-hidden={!turned}>
              <span className="block font-display text-xl leading-snug sm:text-2xl">{back}</span>
              <span className="mt-auto block pt-4 font-mono text-xs opacity-80">{source}</span>
            </span>
          </span>
        </button>
        <span aria-hidden className={`float-bit float-bit-${bit}`} />
      </div>
    </div>
  );
}
