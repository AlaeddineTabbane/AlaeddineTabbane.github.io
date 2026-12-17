import '@/app/globals.css';
import { mono, sans } from '@/lib/fonts';
import { getDict, type Lang } from '@/lib/i18n';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { Motion } from './Motion';
import { PalettePicker } from './PalettePicker';
import { THEME_SCRIPT } from './theme-script';

/** The <html> document shared by both languages. Each language has its own root layout that renders this. */
export function Shell({ lang, children, switchHref }: { lang: Lang; children: React.ReactNode; switchHref?: string }) {
  const t = getDict(lang);
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="bg-paper font-sans text-ink antialiased">
        {/* Runs before anything is painted, so the page never flashes the wrong theme. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <a href="#main" className="skip-link">{t.nav.skip}</a>
        <Nav lang={lang} t={t.nav} switchHref={switchHref} email={t.contact.email} emailLabel={t.contact.emailCta} />
        {children}
        <Footer lang={lang} />
        <PalettePicker label={t.nav.palette} />
        <Motion />
      </body>
    </html>
  );
}
