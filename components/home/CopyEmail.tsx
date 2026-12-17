'use client';
import { useState } from 'react';
import { Check, Copy } from '@/components/icons/Animated';

/**
 * The e-mail address in plain text with a copy button, for visitors whose
 * computer has no mail program behind a `mailto:` link.
 */
export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      // No clipboard access: the address is on screen and can be selected by hand.
    }
  };
  return (
    <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="select-all break-all font-mono text-[15px] text-ink">{email}</span>
      <button type="button" onClick={onCopy} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-edge bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-ink">
        {done ? <Check className="h-4 w-4 text-ok" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </p>
  );
}
