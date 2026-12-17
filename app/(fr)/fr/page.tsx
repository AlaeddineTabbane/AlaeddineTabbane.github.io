import { HomePage } from '@/components/pages/HomePage';
import { getDict } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ lang: 'fr', path: '/', description: getDict('fr').meta.description, image: 'home' });

export default function Page() {
  return <HomePage lang="fr" />;
}
