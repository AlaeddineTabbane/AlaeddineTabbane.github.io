import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

// `notFound()` needs the Next.js runtime; here it only has to stop rendering.
vi.mock('next/navigation', () => ({
  notFound: () => { throw new Error('NOT_FOUND'); },
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));

import { HomePage } from '../pages/HomePage';
import { PostPage } from '../pages/writing';
import { ProjectPage } from '../pages/work';
import { en } from '@/lib/i18n/en';
import { fr } from '@/lib/i18n/fr';
import { POSTS } from '@/lib/data/posts';

const post = POSTS.find((p) => p.originalLang === 'en')!;

describe('HomePage', () => {
  it('renders the English page with English addresses and the English résumé', () => {
    const { container } = render(<HomePage lang="en" />);
    expect(screen.getByRole('heading', { level: 1, name: en.hero.title })).toBeInTheDocument();
    expect(container.querySelector('a[href="/cv/Alaeddine-Tabbane-EN.pdf"]')).not.toBeNull();
    expect(container.querySelector('a[href="/projects/navoy/#demo"]')).not.toBeNull();
    for (const id of ['projects', 'experience', 'writing', 'stack', 'about', 'contact']) expect(container.querySelector(`section#${id}`), id).not.toBeNull();
  });

  it('renders the French page with French addresses and the French résumé', () => {
    const { container } = render(<HomePage lang="fr" />);
    expect(screen.getByRole('heading', { level: 1, name: fr.hero.title })).toBeInTheDocument();
    expect(container.querySelector('a[href="/cv/Alaeddine-Tabbane-FR.pdf"]')).not.toBeNull();
    expect(container.querySelector('a[href="/fr/projects/navoy/#demo"]')).not.toBeNull();
    expect(container.querySelector('a[href="/projects/"]')).toBeNull();
  });

  it('shows the 4 most recent posts, newest first', () => {
    render(<HomePage lang="en" />);
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(Math.min(4, POSTS.length));
    expect(cards[0]).toHaveTextContent(POSTS[0].en.title);
  });
});

describe('PostPage', () => {
  it('renders the English post with its LinkedIn link', () => {
    render(<PostPage lang="en" slug={post.slug} />);
    expect(screen.getByRole('heading', { level: 1, name: post.en.title })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Read on LinkedIn/ })).toHaveAttribute('href', post.linkedinUrl);
    expect(screen.getByRole('link', { name: /Follow on LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/alaeddine-tabbane/');
    expect(screen.queryByText('Originally published in English.')).not.toBeInTheDocument();
  });

  it('renders the French post and says the text is a translation', () => {
    render(<PostPage lang="fr" slug={post.slug} />);
    expect(screen.getByRole('heading', { level: 1, name: post.fr.title })).toBeInTheDocument();
    expect(screen.getByText('Publié à l’origine en anglais.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Lire sur LinkedIn/ })).toBeInTheDocument();
  });

  it('links each tag to the filtered list in the same language', () => {
    const { container, unmount } = render(<PostPage lang="en" slug={post.slug} />);
    for (const tag of post.tags) expect(container.querySelector(`a[href="/writing/?tag=${tag}"]`)).not.toBeNull();
    unmount();
    const french = render(<PostPage lang="fr" slug={post.slug} />);
    for (const tag of post.tags) expect(french.container.querySelector(`a[href="/fr/writing/?tag=${tag}"]`)).not.toBeNull();
  });

  it('publishes structured data that parses and names the post', () => {
    const { container } = render(<PostPage lang="en" slug={post.slug} />);
    const data = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(data).toMatchObject({ '@type': 'BlogPosting', headline: post.en.title, datePublished: post.date });
  });

  it('stops with not-found for an unknown slug', () => {
    expect(() => render(<PostPage lang="en" slug="does-not-exist" />)).toThrow('NOT_FOUND');
  });
});

describe('ProjectPage', () => {
  it('shows the demo, the diagram and the related article on the Navoy case study', () => {
    const { container } = render(<ProjectPage lang="en" slug="navoy" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Navoy' })).toBeInTheDocument();
    expect(container.querySelector('section#demo')).not.toBeNull();
    expect(screen.getByText('External travel API')).toBeInTheDocument();
    expect(container.querySelector('a[href="/writing/mcp-server-in-production/"]')).not.toBeNull();
  });

  it('shows no demo on the other case studies', () => {
    const { container } = render(<ProjectPage lang="fr" slug="trading-bot" />);
    expect(container.querySelector('section#demo')).toBeNull();
    expect(container.querySelector('a[href="/fr/projects/teleconsultation/"]')).not.toBeNull();
  });

  it('stops with not-found for an unknown slug', () => {
    expect(() => render(<ProjectPage lang="en" slug="nope" />)).toThrow('NOT_FOUND');
  });
});
