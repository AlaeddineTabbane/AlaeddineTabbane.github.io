'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** How long a section's "question, tool call, answer" opening takes, in ms. */
const INTRO_MS = 450;
const STAGGER_MS = 70;
/** True until the first page has been set up; later pages are in-site navigations. */
let firstLoad = true;

/** Counts a number up to the value already on the page, keeping its suffix ("7+", "30%"). */
function countUp(el: HTMLElement, delay: number) {
  const match = /^(\d+)(.*)$/.exec(el.textContent ?? '');
  if (!match) return;
  const target = Number(match[1]);
  const suffix = match[2];
  const final = el.textContent ?? '';
  const start = performance.now() + delay;
  el.textContent = `0${suffix}`;
  const tick = (now: number) => {
    const k = Math.min(1, Math.max(0, (now - start) / 1100));
    el.textContent = k === 1 ? final : `${Math.round(target * (1 - Math.pow(1 - k, 3)))}${suffix}`;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * Plays the entrance animations as content scrolls into view, and draws the
 * reading-progress bar. Content is only ever hidden while `data-motion` is set
 * on <html>, which the inline script does when animations are welcome.
 */
export function Motion() {
  const pathname = usePathname();

  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __motion?: boolean }).__motion = true;
    if (!root.hasAttribute('data-motion')) return;

    const seenAt = new WeakMap<Element, number>();
    const openSeq = (seq: Element, now: number) => {
      if (seenAt.has(seq)) return;
      seenAt.set(seq, now);
      seq.setAttribute('data-seen', '');
    };
    // A page opening is already marked as seen in the HTML, so it plays without this script.
    // On first load it started with the page; after an in-site navigation it starts now.
    const opened = firstLoad ? 0 : performance.now();
    firstLoad = false;
    document.querySelectorAll('[data-seq][data-seen]').forEach((seq) => seenAt.set(seq, opened));

    const io = new IntersectionObserver((entries) => {
      const now = performance.now();
      let i = 0;
      for (const entry of entries) {
        // Still below the screen: wait. Above the screen (a link to #contact): show at once.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        if (el.hasAttribute('data-seq')) { openSeq(el, now); continue; }
        // Rows wait for the opening of their section (or of the page) to finish.
        const seq = el.closest('[data-seq]') ?? el.closest('main')?.querySelector('[data-seq]');
        let wait = 0;
        if (seq) {
          if (el.closest('[data-seq]') === seq) openSeq(seq, now);
          const at = seenAt.get(seq);
          if (at !== undefined) wait = Math.max(0, INTRO_MS - (now - at));
        }
        const delay = wait + i++ * STAGGER_MS;
        el.style.setProperty('--d', `${delay}ms`);
        el.setAttribute('data-seen', '');
        el.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => countUp(n, delay));
      }
    }, { rootMargin: '0px 0px -6% 0px' });

    // Looping signals in a graph rest while it is off screen.
    const loops = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.toggleAttribute('data-paused', !entry.isIntersecting);
    });
    document.querySelectorAll('svg:has(.lg-signal), .float-btn, .float-stage, .g3d').forEach((el) => loops.observe(el));

    // Each icon plays its movement once when it comes on screen. The mark is removed afterwards so hover works again.
    const icons = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        icons.unobserve(el);
        el.setAttribute('data-play', '');
        window.setTimeout(() => el.removeAttribute('data-play'), 2400);
      }
    }, { rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.ai:not(.ai-turn)').forEach((el) => { if (!el.closest('header')) icons.observe(el); });

    const pending = () => document.querySelectorAll('[data-seq]:not([data-seen]), .reveal:not([data-seen])');
    pending().forEach((el) => io.observe(el));

    // At the very bottom of a page nothing can scroll further into view, so show what is left.
    const atBottom = () => {
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) pending().forEach((el) => el.setAttribute('data-seen', ''));
    };
    window.addEventListener('scroll', atBottom, { passive: true });
    // Safety net: if the browser never reports what is on screen, show it anyway.
    const net = window.setTimeout(() => {
      pending().forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute('data-seen', ''); });
    }, 2500);
    return () => { io.disconnect(); loops.disconnect(); icons.disconnect(); window.removeEventListener('scroll', atBottom); window.clearTimeout(net); };
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      // Set on the bar itself: a variable on the root would restyle the whole page every frame.
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [pathname]);

  return <div ref={bar} aria-hidden className="scroll-progress no-print" />;
}
