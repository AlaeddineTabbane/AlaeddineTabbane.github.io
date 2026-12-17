import type { Metadata } from 'next';
import Link from 'next/link';
import { Shell } from '@/components/site/Shell';
import { Container, btnPrimary, btnSecondary } from '@/components/ui';
import { getDict } from '@/lib/i18n';

export const metadata: Metadata = { title: 'Page not found — Alaeddine Tabbane', robots: { index: false } };

/**
 * The static host serves this one file for every unknown address, in either
 * language, so it speaks both.
 */
export default function GlobalNotFound() {
  const en = getDict('en').notFound;
  const fr = getDict('fr').notFound;
  return (
    <Shell lang="en" switchHref="/fr/">
      <main id="main">
        <Container className="flex min-h-[70vh] flex-col justify-center py-20">
          <p className="font-mono text-xs tracking-[0.2em] text-accent">404</p>
          <h1 className="mt-4 font-display text-6xl leading-none sm:text-7xl">{en.title}</h1>
          <p className="mt-5 text-lg text-soft">{en.text}</p>
          <p className="mt-1 text-lg text-soft" lang="fr">{fr.title}. {fr.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className={btnPrimary}>{en.back}</Link>
            <a href="/fr/" lang="fr" hrefLang="fr" className={btnSecondary}>{fr.back}</a>
          </div>
        </Container>
      </main>
    </Shell>
  );
}
