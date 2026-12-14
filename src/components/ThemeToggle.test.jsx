import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import ThemeToggle from './ThemeToggle';

describe('ThemeToggle component', () => {
    beforeEach(() => {
        localStorage.clear();
        document.documentElement.classList.remove('dark');
    });

    it('switches between light and dark and remembers the choice', async () => {
        render(<ThemeToggle />);

        fireEvent.click(screen.getByRole('button', { name: /switch to dark theme/i }));
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        expect(localStorage.getItem('theme')).toBe('dark');

        fireEvent.click(await screen.findByRole('button', { name: /switch to light theme/i }));
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        expect(localStorage.getItem('theme')).toBe('light');
    });

    it('keeps the header and mobile toggles in sync', async () => {
        render(<><ThemeToggle /><ThemeToggle /></>);
        const [first] = screen.getAllByRole('button', { name: /switch to dark theme/i });

        fireEvent.click(first);
        await waitFor(() => expect(screen.getAllByRole('button', { name: /switch to light theme/i })).toHaveLength(2));

        // The other toggle must switch back on a single click, not need two
        fireEvent.click(screen.getAllByRole('button', { name: /switch to light theme/i })[1]);
        expect(document.documentElement.classList.contains('dark')).toBe(false);
    });
});
