import { ProjectsPage } from '@/components/pages/work';
import { getDict } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

const t = getDict('en');
export const metadata = pageMetadata({ lang: 'en', path: '/projects/', title: t.projects.pageTitle, description: t.projects.pageLead, image: 'projects' });

export default function Page() {
  return <ProjectsPage lang="en" />;
}
