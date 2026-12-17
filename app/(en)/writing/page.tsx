import { WritingPage } from '@/components/pages/writing';
import { getDict } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

const t = getDict('en');
export const metadata = pageMetadata({ lang: 'en', path: '/writing/', title: t.writing.pageTitle, description: t.writing.subtitle, image: 'writing' });

export default function Page() {
  return <WritingPage lang="en" />;
}
