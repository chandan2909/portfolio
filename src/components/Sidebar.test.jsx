import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Sidebar from './Sidebar';

describe('Sidebar', () => {
    it('shows the name, the résumé and the profiles', () => {
        render(<Sidebar />);

        expect(screen.getByRole('heading', { level: 1, name: 'Chandan Pathak' })).toBeInTheDocument();
        expect(screen.getByText(/backend developer/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /résumé/i })).toHaveAttribute('href', 'https://chandanpathak.me/resume');
        expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/chandan2909');
        expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', 'https://www.linkedin.com/in/chandanpathak291');
    });
});
