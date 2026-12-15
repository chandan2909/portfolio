import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
    it('lays out sections in the same order as the navigation, so the selected tab never jumps back', () => {
        const { container } = render(<MemoryRouter><App /></MemoryRouter>);
        const ids = [...container.querySelectorAll('main > section')].map((section) => section.id);
        expect(ids).toEqual(['top', 'about', 'experience', 'skills', 'education', 'projects', 'contact']);
    });
});
