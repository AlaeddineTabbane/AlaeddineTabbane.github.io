import type { Metadata } from 'next';
import { ProjectPage } from '@/components/pages/work';
import { PROJECT_SLUGS } from '@/lib/data/projects';
import { getDict } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getDict('fr').projects.items.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ lang: 'fr', path: `/projects/${slug}/`, title: p.name, description: p.summary, image: `project-${slug}`, type: 'article' });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectPage lang="fr" slug={slug} />;
}
