import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Skills from './Skills';
import { SKILL_GROUPS, EDUCATION } from '../data/skills';

describe('Skills component', () => {
    it('lists every skill group and every qualification', () => {
        render(<Skills />);

        expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument();
        SKILL_GROUPS.forEach(({ category, skills }) => {
            expect(screen.getByText(category).tagName).toBe('DT');
            expect(screen.getByText(skills.join(', '))).toBeInTheDocument();
        });

        expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument();
        EDUCATION.forEach(({ degree }) => expect(screen.getByText(degree)).toBeInTheDocument());
    });
});
