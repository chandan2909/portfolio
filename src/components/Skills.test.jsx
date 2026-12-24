import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SkillList, EducationList } from './Skills';
import { SKILL_GROUPS, EDUCATION } from '../data/skills';

describe('Skills and education', () => {
    it('lists every skill group', () => {
        render(<SkillList />);

        expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument();
        SKILL_GROUPS.forEach(({ category, skills }) => {
            expect(screen.getByText(category).tagName).toBe('DT');
            expect(screen.getByText(skills.join(', '))).toBeInTheDocument();
        });
    });

    it('lists every qualification with its school and result', () => {
        render(<EducationList />);

        expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument();
        EDUCATION.forEach(({ degree, school, result }) => {
            expect(screen.getByText(degree)).toBeInTheDocument();
            expect(screen.getByText(new RegExp(`${school}.*${result}`))).toBeInTheDocument();
        });
    });
});
