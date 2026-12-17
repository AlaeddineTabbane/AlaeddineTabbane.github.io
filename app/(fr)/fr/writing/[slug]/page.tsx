import type { Metadata } from 'next';
import { PostPage } from '@/components/pages/writing';
import { POST_SLUGS, getPost } from '@/lib/data/posts';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return POST_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({ lang: 'fr', path: `/writing/${slug}/`, title: p.fr.title, description: p.fr.excerpt, image: `post-${slug}`, type: 'article', publishedTime: p.date });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PostPage lang="fr" slug={slug} />;
}
