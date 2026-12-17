import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PostBody } from '../PostBody';
import type { Block } from '@/lib/data/posts';

const blocks: Block[] = [
  { type: 'p', text: 'Plain paragraph.' },
  { type: 'point', title: '1. A point title', text: 'Point prose.' },
  { type: 'list', label: 'Honest limits', items: [{ lead: 'Lead.', text: 'rest of item' }, { text: 'Plain item' }] },
  { type: 'note', text: 'The honest nuance: careful.' },
];

describe('PostBody', () => {
  it('renders every block type', () => {
    render(<PostBody blocks={blocks} />);
    expect(screen.getByText('Plain paragraph.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '1. A point title' })).toBeInTheDocument();
    expect(screen.getByText('Point prose.')).toBeInTheDocument();
    expect(screen.getByText('Honest limits')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Lead.').tagName).toBe('STRONG');
    expect(screen.getByRole('note')).toHaveTextContent('The honest nuance: careful.');
  });

  it('omits the label when a list has none', () => {
    render(<PostBody blocks={[{ type: 'list', items: [{ text: 'Only item' }] }]} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.queryByText('Honest limits')).not.toBeInTheDocument();
  });
});
