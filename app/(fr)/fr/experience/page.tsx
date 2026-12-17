import { ExperiencePage } from '@/components/pages/ExperiencePage';
import { getDict } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

const t = getDict('fr');
export const metadata = pageMetadata({ lang: 'fr', path: '/experience/', title: t.experience.pageTitle, description: t.experience.pageLead, image: 'experience' });

export default function Page() {
  return <ExperiencePage lang="fr" />;
}
