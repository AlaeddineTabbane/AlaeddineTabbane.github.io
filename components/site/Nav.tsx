'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Menu, X } from '@/components/icons/Animated';
import type { Dictionary, Lang } from '@/lib/i18n/types';
import { localize, otherLang, splitLang } from '@/lib/i18n/paths';
import { ThemeToggle } from './ThemeToggle';
import { Logo } from './Logo';

function LangSwitch({ lang, href, label }: { lang: Lang; href: string; label: string }) {
  const other = otherLang(lang);
  const cell = 'flex h-8 min-w-9 items-center justify-center rounded-full px-2 font-mono text-xs';
  const current = <span aria-current="true" className={`${cell} bg-ink text-paper`}>{lang.toUpperCase()}</span>;
  // A plain <a>: each language has its own <html lang>, so this is a full page load.
  const link = <a href={href} hrefLang={other} lang={other} aria-label={label} title={label} className={`${cell} relative after:absolute after:-inset-x-1 after:-inset-y-1.5 after:content-[''] text-soft transition-colors hover:text-ink`}>{other.toUpperCase()}</a>;
  return (
    <div className="flex items-center rounded-full border border-edge p-0.5">
      {lang === 'en' ? <>{current}{link}</> : <>{link}{current}</>}
    </div>
  );
}

function OpenToWork({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-ok">
      <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden />
      {label}
    </span>
  );
}

/** `switchHref` overrides the language link on pages that have no translation of their own (the 404 page). */
export function Nav({ lang, t, switchHref, email, emailLabel }: { lang: Lang; t: Dictionary['nav']; switchHref?: string; email: string; emailLabel: string }) {
  const { path } = splitLang(usePathname() ?? '/');
  const here = path.endsWith('/') ? path : `${path}/`;
  const otherHref = switchHref ?? localize(otherLang(lang), here);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  const links = [
    { href: '/projects/', label: t.work },
    { href: '/experience/', label: t.experience },
    { href: '/writing/', label: t.writing },
    { href: '/#contact', label: t.contact },
  ];
  // On the home page, "Contact" is the current item while that section is on screen.
  const [atContact, setAtContact] = useState(false);
  useEffect(() => {
    const el = document.getElementById('contact');
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { rootMargin: '-40% 0px -40% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [here]);
  const isActive = (href: string) => (href.includes('#') ? atContact : here.startsWith(href) && !atContact);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md">
      <nav aria-label={t.primary} className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={localize(lang, '/')} className="relative flex min-h-11 items-center gap-2.5 text-[15px] font-semibold tracking-tight max-sm:after:absolute max-sm:after:inset-y-0 max-sm:after:-inset-x-2 max-sm:after:content-['']">
          <Logo className="h-7 w-7 shrink-0" />
          <span className="max-[419px]:sr-only">Alaeddine Tabbane</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={localize(lang, l.href)} aria-current={isActive(l.href) ? 'page' : undefined}
              className="flex min-h-11 items-center text-sm text-soft transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <span className="mr-2 hidden lg:inline-flex"><OpenToWork label={t.openToWork} /></span>
          <LangSwitch lang={lang} href={otherHref} label={t.switchLang} />
          <ThemeToggle label={t.theme} />
          {/* Phones have no menu bar: keep one direct way to write. */}
          <a href={`mailto:${email}`} aria-label={emailLabel} title={emailLabel} className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface md:hidden">
            <Mail className="h-5 w-5" aria-hidden />
          </a>
          <button type="button" onClick={() => dialog.current?.showModal()} aria-label={t.menu} aria-haspopup="dialog"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface md:hidden">
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </nav>

      <dialog ref={dialog} aria-label={t.primary} onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        className="menu border-l border-rule bg-paper p-0 text-ink">
        <div className="flex h-full flex-col gap-6 p-6">
          <button type="button" onClick={close} aria-label={t.closeMenu} className="flex h-11 w-11 items-center justify-center self-end rounded-full hover:bg-surface">
            <X className="h-5 w-5" aria-hidden />
          </button>
          <div className="flex flex-col">
            {links.map((l) => (
              <Link key={l.href} href={localize(lang, l.href)} onClick={close} aria-current={isActive(l.href) ? 'page' : undefined}
                className="border-b border-rule py-4 font-display text-3xl aria-[current=page]:text-accent">
                {l.label}
              </Link>
            ))}
          </div>
          <OpenToWork label={t.openToWork} />
        </div>
      </dialog>
    </header>
  );
}
