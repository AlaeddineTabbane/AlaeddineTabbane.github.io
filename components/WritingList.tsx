import Link from 'next/link';
import type { Dictionary, Lang } from '@/lib/i18n/types';
import { localize } from '@/lib/i18n/paths';
import { TAGS, type PostSummary, type Tag } from '@/lib/data/posts/types';
import { PostRow } from '@/components/PostRow';

const isTag = (v: string | null): v is Tag => v !== null && (TAGS as readonly string[]).includes(v);

function chipClass(active: boolean) {
  return `inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 font-mono text-xs transition-colors ${
    active ? 'border-ink bg-ink text-paper' : 'border-edge text-soft hover:border-ink hover:text-ink'
  }`;
}

/** The article list with its topic filter. `tagParam` is the raw `?tag=` value; anything unknown means "all". */
export function WritingList({ lang, posts, tagParam, labels }: { lang: Lang; posts: PostSummary[]; tagParam: string | null; labels: Dictionary['writing'] }) {
  const active = isTag(tagParam) ? tagParam : null;
  const count = (tag: Tag) => posts.filter((p) => p.tags.includes(tag)).length;
  const shown = active ? posts.filter((p) => p.tags.includes(active)) : posts;
  const base = localize(lang, '/writing/');

  return (
    <>
      <nav aria-label={labels.filterLabel} className="flex flex-wrap gap-2">
        <Link href={base} scroll={false} aria-current={active === null ? 'page' : undefined} className={chipClass(active === null)}>
          {labels.all} <span>({posts.length})</span>
        </Link>
        {TAGS.filter((tag) => count(tag) > 0).map((tag) => (
          <Link key={tag} href={`${base}?tag=${tag}`} scroll={false} aria-current={active === tag ? 'page' : undefined} className={chipClass(active === tag)}>
            {labels.tags[tag]} <span>({count(tag)})</span>
          </Link>
        ))}
      </nav>

      <div className="mt-8 border-t border-rule">
        {shown.map((p) => <PostRow key={p.slug} post={p} lang={lang} tagLabels={labels.tags} as="h2" />)}
      </div>
    </>
  );
}
