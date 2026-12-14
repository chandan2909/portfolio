import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Projects from './Projects';
import { PROJECTS } from '../data/projects';

describe('Projects component', () => {
    it('shows each featured project with its screenshot', () => {
        render(<Projects />);

        const featured = PROJECTS.filter((project) => project.featured);
        expect(featured.length).toBeGreaterThan(0);
        featured.forEach((project) => {
            expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument();
            expect(screen.getByAltText(`${project.title} screenshot`)).toHaveAttribute('src', project.image);
        });
    });

    it('lists the other projects on one line each, without screenshots', () => {
        render(<Projects />);

        PROJECTS.filter((project) => !project.featured).forEach((project) => {
            expect(screen.getByRole('link', { name: `${project.title}: ${project.links[0].label}` })).toHaveAttribute('href', project.links[0].href);
            expect(screen.queryByAltText(`${project.title} screenshot`)).toBeNull();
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
