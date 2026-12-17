import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from '@/components/icons/Animated';
import { getDict, localize, type Lang } from '@/lib/i18n';
import { PERSON, SITE_URL } from '@/lib/site';
import { ogImage } from '@/lib/seo';
import { formatPostDate } from '@/lib/format-date';
import { LINKEDIN_PROFILE_URL, POSTS, getPost, postSummaries, readingMinutes } from '@/lib/data/posts';
import { BackLink, Container, PageHeader, btnPrimary, btnSecondary } from '@/components/ui';
import { JsonLd } from '@/components/site/JsonLd';
import { PostBody } from '@/components/PostBody';
import { Exchange } from '@/components/chat';
import { WritingList } from '@/components/WritingList';
import { WritingListFromUrl } from '@/components/WritingListFromUrl';
import { LinkedinIcon } from '@/components/icons/SocialIcons';

export function WritingPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const posts = postSummaries(lang);
  return (
    <main id="main">
      <Container spine="start" className="pb-24">
        <PageHeader back={{ href: localize(lang, '/'), label: t.nav.backHome }} chat={{ ask: t.chat.articles, agent: t.chat.agent, name: 'list_articles', note: `${posts.length} results` }} title={t.writing.pageTitle} lead={t.writing.subtitle}>
          <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} mt-7`}>
            <LinkedinIcon className="h-4 w-4" /> {t.writing.follow}
          </a>
        </PageHeader>
        {/* The filter reads ?tag= in the browser; until then the full list is shown. */}
        <Suspense fallback={<WritingList lang={lang} posts={posts} tagParam={null} labels={t.writing} />}>
          <WritingListFromUrl lang={lang} posts={posts} labels={t.writing} />
        </Suspense>
      </Container>
    </main>
  );
}

export function PostPage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = getDict(lang);
  const post = getPost(slug);
  if (!post) notFound();

  const text = post[lang];
  const index = POSTS.findIndex((p) => p.slug === slug);
  const newer = POSTS[index - 1];
  const older = POSTS[index + 1];
  const url = `${SITE_URL}${localize(lang, `/writing/${slug}/`)}`;

  return (
    <main id="main">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: text.title,
          description: text.excerpt,
          datePublished: post.date,
          inLanguage: lang,
          url,
          mainEntityOfPage: url,
          image: `${SITE_URL}${ogImage(`post-${slug}`, lang)}`,
          author: { '@type': 'Person', name: PERSON, url: SITE_URL },
          publisher: { '@type': 'Person', name: PERSON, url: SITE_URL },
        }}
      />
      <Container className="pb-24 pt-10 sm:pt-14">
        <article className="mx-auto max-w-2xl">
          <BackLink href={localize(lang, '/writing/')}>{t.writing.backToList}</BackLink>
          <div data-seq data-seen="">
          <div className="mt-6"><Exchange ask={t.chat.article} agent={t.chat.agent} name="get_article" args={`{ "slug": "${slug}" }`} /></div>
          <p className="seq-body font-mono text-xs text-faint">
            <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time> · {readingMinutes(text)} {t.writing.minRead}
          </p>
          <h1 style={{ '--i': 1 } as React.CSSProperties} className="seq-body mt-4 font-display text-4xl leading-[1.08] sm:text-5xl">{text.title}</h1>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link key={tag} href={`${localize(lang, '/writing/')}?tag=${tag}`} className="inline-flex min-h-11 items-center rounded-full border border-edge px-3 font-mono text-xs text-soft transition-colors hover:border-ink hover:text-ink">
                {t.writing.tags[tag]}
              </Link>
            ))}
          </div>
          {post.originalLang !== lang && <p className="mt-5 text-sm italic text-faint">{t.writing.translatedFrom[post.originalLang]}</p>}

          <div className="mt-10 border-t border-rule pt-10"><PostBody blocks={text.body} /></div>

          <div className="mt-12 flex flex-col gap-3 border-t border-rule pt-8 sm:flex-row sm:flex-wrap">
            <a href={post.linkedinUrl} target="_blank" rel="noopener noreferrer" className="float-btn mb-3 sm:mb-0">
              <span className={`face ${btnPrimary}`}><LinkedinIcon className="h-4 w-4" /> {t.writing.readOnLinkedIn}</span>
            </a>
            <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={btnSecondary}>{t.writing.follow}</a>
          </div>

          <nav aria-label={t.writing.backToList} className="mt-12 grid gap-6 border-t border-rule pt-8 sm:grid-cols-2">
            {older ? (
              <Link href={localize(lang, `/writing/${older.slug}/`)} className="group">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-faint"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> {t.writing.older}</span>
                <span className="mt-2 block font-medium leading-snug transition-colors group-hover:text-accent">{older[lang].title}</span>
              </Link>
            ) : <span />}
            {newer && (
              <Link href={localize(lang, `/writing/${newer.slug}/`)} className="group sm:text-right">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-faint">{t.writing.newer} <ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
                <span className="mt-2 block font-medium leading-snug transition-colors group-hover:text-accent">{newer[lang].title}</span>
              </Link>
            )}
          </nav>
        </article>
      </Container>
    </main>
  );
}
