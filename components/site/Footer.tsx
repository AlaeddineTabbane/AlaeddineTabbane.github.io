import { getDict, localize, type Lang } from '@/lib/i18n';
import { GITHUB_URL, LINKEDIN_URL, PERSON, REPO_URL } from '@/lib/site';

export function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const link = 'inline-flex min-h-11 items-center transition-colors hover:text-accent';
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 font-mono text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {PERSON} · {t.footer.builtWith}</p>
        <ul className="flex flex-wrap gap-x-6">
          <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a></li>
          <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
          <li><a href={localize(lang, '/feed.xml')} className={link}>{t.writing.feed}</a></li>
          <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={link}>{t.footer.source}</a></li>
        </ul>
      </div>
    </footer>
  );
}
