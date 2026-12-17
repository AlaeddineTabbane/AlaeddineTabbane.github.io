import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { McpDemo } from '../McpDemo';
import { en } from '@/lib/i18n/en';

const renderDemo = () => render(<McpDemo t={en.demo} />);
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));

describe('McpDemo', () => {
  it('starts on a read-only token listing 5 of 10 tools', () => {
    renderDemo();
    expect(screen.getByRole('button', { name: 'viewer' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('5 of 10 tools visible to this token')).toBeInTheDocument();
    expect(screen.getByText(en.demo.explain.list)).toBeInTheDocument();
    expect(screen.getByText('HTTP 200 OK')).toBeInTheDocument();
  });

  it('shows more tools when the token is widened', () => {
    renderDemo();
    press('editor');
    expect(screen.getByText('9 of 10 tools visible to this token')).toBeInTheDocument();
    press('owner');
    expect(screen.getByText('10 of 10 tools visible to this token')).toBeInTheDocument();
  });

  it('answers a hidden tool as an unknown tool', () => {
    renderDemo();
    const button = screen.getByRole('button', { name: /create_itinerary/ });
    expect(within(button).getByText('hidden')).toBeInTheDocument();
    fireEvent.click(button);
    expect(screen.getByText(en.demo.explain.callHidden)).toBeInTheDocument();
    expect(screen.getByText('"Unknown tool: create_itinerary"')).toBeInTheDocument();
  });

  it('returns data for a visible tool', () => {
    renderDemo();
    press(/search_hotels/);
    expect(screen.getByText(en.demo.explain.callOk)).toBeInTheDocument();
    expect(screen.getByText('"Miradouro Azul Rooms"')).toBeInTheDocument();
  });

  it('refuses everything for an unknown token', () => {
    renderDemo();
    press('unknown token');
    expect(screen.getByText('HTTP 401 Unauthorized')).toBeInTheDocument();
    expect(screen.getByText('0 of 10 tools visible to this token')).toBeInTheDocument();
    press('initialize');
    expect(screen.getByText(en.demo.explain.unauthorized)).toBeInTheDocument();
  });
});
