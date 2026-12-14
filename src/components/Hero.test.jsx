import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Hero from './Hero';

describe('Hero component', () => {
    it('renders the headline and calls to action', () => {
        render(<Hero />);

        expect(screen.getByRole('heading', { level: 1, name: /backend developer/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /résumé/i })).toHaveAttribute('href', 'https://chandanpathak.me/resume');
        expect(screen.getByRole('link', { name: /get in touch/i })).toHaveAttribute('href', '#contact');
        expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/chandan2909');
    });
});
