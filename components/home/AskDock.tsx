'use client';
import { useEffect, useState } from 'react';

/**
 * A small bar of topics at the bottom of the home page. It shows which part of
 * the page is on screen and jumps to another one. It stays out of the way at
 * the top of the page and above the footer, and it is left out on phones, where
 * it would cover the text.
 */
export function AskDock({ label, items }: { label: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // The bar is hidden below this width, so there is nothing to measure there.
    const wide = window.matchMedia?.('(min-width: 640px)');
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (wide && !wide.matches) return;
      const y = window.scrollY;
      setShown(y > 520 && y + window.innerHeight < document.documentElement.scrollHeight - 140);
      // The current topic is the last section whose top has passed 40% of the screen.
      const line = window.innerHeight * 0.4;
      let now: string | null = null;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) now = it.id;
      }
      setActive(now);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    wide?.addEventListener('change', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); wide?.removeEventListener('change', onScroll); cancelAnimationFrame(frame); };
  }, [items]);

  return (
    <nav aria-label={label} inert={!shown}
      className={`no-print fixed inset-x-0 bottom-4 z-40 hidden justify-center px-3 sm:flex transition duration-300 ease-out ${shown ? '' : 'pointer-events-none translate-y-6 opacity-0 motion-reduce:translate-y-0'}`}>
      <div className="relative flex max-w-full items-center gap-1 rounded-full border border-rule bg-surface/90 p-1.5 shadow-[0_12px_32px_-14px_rgb(0_0_0/0.45)] backdrop-blur-md">
        <span className="shrink-0 pl-3 pr-1 font-mono text-xs uppercase tracking-[0.12em] text-faint">{label}</span>
        {items.map((it) => (
          <a key={it.id} href={`#${it.id}`} aria-current={active === it.id ? 'true' : undefined}
            className="flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-medium text-soft transition-colors duration-200 hover:text-ink aria-[current=true]:bg-ink aria-[current=true]:text-paper">
            {it.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
