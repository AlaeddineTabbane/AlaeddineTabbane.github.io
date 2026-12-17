import { HomePage } from '@/components/pages/HomePage';
import { getDict } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({ lang: 'en', path: '/', description: getDict('en').meta.description, image: 'home' });

export default function Page() {
  return <HomePage lang="en" />;
}
