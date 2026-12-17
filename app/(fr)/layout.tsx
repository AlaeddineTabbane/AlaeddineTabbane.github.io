import type { Metadata, Viewport } from 'next';
import { Shell } from '@/components/site/Shell';
import { rootMetadata } from '@/lib/seo';

export const metadata: Metadata = rootMetadata('fr');

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3efe6' },
    { media: '(prefers-color-scheme: dark)', color: '#121210' },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="fr">{children}</Shell>;
}
