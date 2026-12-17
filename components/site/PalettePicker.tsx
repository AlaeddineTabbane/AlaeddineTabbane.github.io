'use client';
import { useEffect, useRef, useState } from 'react';
import { Check, Palette } from '@/components/icons/Animated';
import { PALETTES } from '@/lib/palettes';

/**
 * A small button in the corner that opens the list of colour palettes. The
 * choice is saved in the browser and applied to <html data-palette> (the first
 * palette is the site's own, so it simply removes the attribute).
 */
export function PalettePicker({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>(PALETTES[0].id);
  const box = useRef<HTMLDivElement>(null);
  // On phones the button steps aside while the visitor scrolls down to read.
  const [away, setAway] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 12) return;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 80;
      setAway(y > last && y > 240 && !nearEnd);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Read the choice the inline script already applied before the first paint.
    const saved = document.documentElement.dataset.palette;
    if (saved && !PALETTES.some((x) => x.id === saved)) {
      // A theme that no longer exists: go back to the site's own look.
      document.documentElement.removeAttribute('data-palette');
      try { window.localStorage.removeItem('palette'); } catch { /* private mode */ }
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent(saved ?? PALETTES[0].id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);

  const pick = (id: string, mode: string) => {
    const root = document.documentElement;
    if (id === PALETTES[0].id) root.removeAttribute('data-palette');
    else root.setAttribute('data-palette', id);
    // A theme made for the dark (or the light) switches the site to it.
    if (mode) root.setAttribute('data-theme', mode);
    setCurrent(id);
    try {
      if (mode) window.localStorage.setItem('theme', mode);
      if (id === PALETTES[0].id) window.localStorage.removeItem('palette');
      else window.localStorage.setItem('palette', id);
    } catch {
      /* private mode: the choice simply lasts for this page */
    }
  };

  return (
    <div ref={box} className={`fab no-print fixed bottom-4 right-4 z-50${away && !open ? ' fab-away' : ''}`}>
      {open && (
        <ul role="listbox" aria-label={label} className="pop-in absolute bottom-14 right-0 max-h-[70vh] w-60 overflow-y-auto rounded-2xl border border-edge bg-surface p-1.5 shadow-[0_18px_40px_-18px_rgb(var(--shade)/0.55)]">
          {PALETTES.map((p) => (
            <li key={p.id} role="option" aria-selected={current === p.id}>
              <button type="button" onClick={() => pick(p.id, p.mode)} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2.5 text-left text-[15px] transition-colors hover:bg-paper">
                <span aria-hidden className="flex shrink-0 overflow-hidden rounded-full border border-edge">
                  {p.swatch.map((c) => <span key={c} className="h-5 w-3.5" style={{ background: c }} />)}
                </span>
                <span className="flex-1">{p.name}</span>
                {current === p.id && <Check className="h-4 w-4 text-accent" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={label} title={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-surface text-ink shadow-[0_10px_24px_-12px_rgb(var(--shade)/0.6)] transition-colors hover:bg-mark hover:text-on-mark">
        <Palette className="h-[18px] w-[18px]" aria-hidden />
      </button>
    </div>
  );
}
