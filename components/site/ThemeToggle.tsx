'use client';
import { Moon, Sun } from '@/components/icons/Animated';

export function ThemeToggle({ label }: { label: string }) {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.setAttribute('data-switched', '');
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      window.localStorage.setItem('theme', next);
    } catch {
      /* private mode: the choice simply lasts for this page */
    }
  };
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="flex h-11 w-11 items-center justify-center rounded-full text-soft transition-colors hover:bg-surface hover:text-ink">
      <Sun className="ai-turn hidden h-[18px] w-[18px] dark:block" aria-hidden />
      <Moon className="ai-turn h-[18px] w-[18px] dark:hidden" aria-hidden />
    </button>
  );
}
