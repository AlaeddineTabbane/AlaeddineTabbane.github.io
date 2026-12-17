import { WritingPage } from '@/components/pages/writing';
import { getDict } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

const t = getDict('fr');
export const metadata = pageMetadata({ lang: 'fr', path: '/writing/', title: t.writing.pageTitle, description: t.writing.subtitle, image: 'writing' });

export default function Page() {
  return <WritingPage lang="fr" />;
}
