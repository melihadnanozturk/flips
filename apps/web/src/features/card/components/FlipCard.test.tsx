import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FlipCard } from './FlipCard';

// The hidden face is aria-hidden, so the button's accessible name is the visible face's text.
describe('FlipCard', () => {
  it('shows the "flips" side first', () => {
    render(<FlipCard />);

    expect(screen.getByRole('button', { name: 'flips', pressed: false })).toBeInTheDocument();
  });

  it('shows the word side after a click', () => {
    render(<FlipCard />);

    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByRole('button', { name: /Serendipity/, pressed: true })).toBeInTheDocument();
  });

  it('flips back to "flips" on the next click', () => {
    render(<FlipCard />);
    const card = screen.getByRole('button');

    fireEvent.click(card);
    fireEvent.click(card);

    expect(screen.getByRole('button', { name: 'flips', pressed: false })).toBeInTheDocument();
  });
});
