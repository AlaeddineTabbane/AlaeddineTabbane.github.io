import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WritingList } from '../WritingList';
import { en } from '@/lib/i18n/en';
import { fr } from '@/lib/i18n/fr';
import { POSTS, postSummaries, postsByTag, TAGS, tagCounts } from '@/lib/data/posts';

function renderList(tagParam: string | null) {
  return render(<WritingList lang="en" posts={postSummaries('en')} tagParam={tagParam} labels={en.writing} />);
}

const usedTag = TAGS.find((t) => tagCounts()[t] > 0)!;

describe('WritingList', () => {
  it('shows every post when no tag is selected', () => {
    renderList(null);
    expect(screen.getAllByRole('article')).toHaveLength(POSTS.length);
    expect(screen.getByRole('link', { name: /^All\b/ })).toHaveAttribute('aria-current', 'page');
  });

  it('shows only the posts carrying the selected tag', () => {
    renderList(usedTag);
    const expected = postsByTag(usedTag);
    expect(screen.getAllByRole('article')).toHaveLength(expected.length);
    for (const p of expected) expect(screen.getByText(p.en.title)).toBeInTheDocument();
  });

  it.each(['REACT', '', 'nope'])('treats ?tag=%j as All', (bad) => {
    renderList(bad);
    expect(screen.getAllByRole('article')).toHaveLength(POSTS.length);
    expect(screen.getByRole('link', { name: /^All\b/ })).toHaveAttribute('aria-current', 'page');
  });

  it('builds filter links with the trailing slash', () => {
    renderList(null);
    expect(screen.getByRole('link', { name: /^All\b/ })).toHaveAttribute('href', '/writing/');
    const chip = screen.getByRole('link', { name: new RegExp(`^${en.writing.tags[usedTag]}\\b`) });
    expect(chip).toHaveAttribute('href', `/writing/?tag=${usedTag}`);
  });

  it('shows no chip for a tag without posts, and counts match the data', () => {
    renderList(null);
    const chips = screen.getByRole('navigation', { name: 'Filter by topic' }).querySelectorAll('a');
    expect(chips).toHaveLength(1 + TAGS.filter((t) => tagCounts()[t] > 0).length);
    expect(screen.getByRole('link', { name: new RegExp(`^${en.writing.tags[usedTag]}\\b`) })).toHaveTextContent(String(tagCounts()[usedTag]));
  });

  it('renders French titles and French addresses on the French page', () => {
    render(<WritingList lang="fr" posts={postSummaries('fr')} tagParam={null} labels={fr.writing} />);
    expect(screen.getByText(POSTS[0].fr.title)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Tous\b/ })).toHaveAttribute('href', '/fr/writing/');
    expect(document.querySelector(`a[href="/fr/writing/${POSTS[0].slug}/"]`)).not.toBeNull();
  });
});
