import Link from 'next/link';
import type { Lang } from '@/lib/i18n/types';
import { localize } from '@/lib/i18n/paths';
import { formatPostDate } from '@/lib/format-date';
import type { PostSummary, Tag as TagKey } from '@/lib/data/posts/types';
import { Tag } from '@/components/ui';
import { FileText } from '@/components/icons/Animated';

/** One article in a list. Takes plain data so it can render on the server or in the browser. */
export function PostRow({ post, lang, tagLabels, as: Heading = 'h3' }: { post: PostSummary; lang: Lang; tagLabels: Record<TagKey, string>; as?: 'h2' | 'h3' }) {
  return (
    <article className="reveal border-b border-rule">
      <Link href={localize(lang, `/writing/${post.slug}/`)} className="group grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[12rem_minmax(0,1fr)]">
        <p className="flex items-center gap-2 self-start font-mono text-xs leading-6 text-faint"><FileText className="h-3.5 w-3.5" /><time dateTime={post.date}>{formatPostDate(post.date, lang)}</time></p>
        <div>
          <Heading className="text-xl font-medium leading-snug transition-colors group-hover:text-accent"><span className="u-mark">{post.title}</span></Heading>
          <p className="mt-2 max-w-[60ch] leading-relaxed text-soft">{post.excerpt}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{post.tags.map((tag) => <Tag key={tag}>{tagLabels[tag]}</Tag>)}</div>
        </div>
      </Link>
    </article>
  );
}
