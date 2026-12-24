import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Projects from './Projects';
import { PROJECTS } from '../data/projects';

describe('Projects component', () => {
    it('shows every project with a link to each of its repos or sites', () => {
        render(<Projects />);

        PROJECTS.forEach((project) => {
            expect(screen.getByText(project.title)).toBeInTheDocument();
            project.links.forEach((link) => {
                expect(screen.getByRole('link', { name: `${link.label}: ${project.title}` })).toHaveAttribute('href', link.href);
            });
        });
    });

    it('gives projects split across two repos a link to each', () => {
        render(<Projects />);

        expect(screen.getByRole('link', { name: 'Frontend: KodCart' })).toHaveAttribute('href', 'https://github.com/chandan2909/kodcart-frontend');
        expect(screen.getByRole('link', { name: 'Backend: KodCart' })).toHaveAttribute('href', 'https://github.com/chandan2909/kodcart-backend');
        expect(screen.getByRole('link', { name: 'Live site: Kodemy' })).toHaveAttribute('href', 'https://kodemy.chandanpathak.me/');
    });

    it('points no project at the retired chandanpathak.dev domain', () => {
        PROJECTS.forEach((project) => {
            project.links.forEach((link) => expect(link.href).not.toMatch(/chandanpathak\.dev/));
        });
    });
});
