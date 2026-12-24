import React from 'react';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import Navbar, { currentSection } from './Navbar';

const nav = () => within(screen.getByRole('navigation', { name: 'Main navigation' }));

// The test setup reports a phone-sized screen; the desktop bar needs the media query to match.
const useDesktop = () => {
    let original;
    beforeEach(() => {
        original = window.matchMedia;
        window.matchMedia = (query) => ({ ...original(query), matches: query === '(min-width: 1024px)' });
    });
    afterEach(() => {
        window.matchMedia = original;
    });
};

describe('Navbar tabs', () => {
    useDesktop();

    afterEach(() => {
        document.documentElement.classList.remove('dark');
    });

    it('shows one tab per section, and scrolls to the section when one is clicked', () => {
        const section = document.createElement('section');
        section.id = 'contact';
        section.scrollIntoView = vi.fn();
        document.body.appendChild(section);

        render(<Navbar />);
        expect(nav().getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual(
            ['#top', '#experience', '#projects', '#contact'],
        );
        fireEvent.click(nav().getByRole('link', { name: 'Contact' }));

        expect(section.scrollIntoView).toHaveBeenCalled();
        section.remove();
    });

    it('takes its theme from the site toggle, not the system setting', async () => {
        render(<Navbar />);
        const bar = screen.getByRole('navigation', { name: 'Main navigation' });
        expect(bar).toHaveAttribute('data-theme', 'light');

        await act(async () => {
            document.documentElement.classList.add('dark');
        });
        expect(bar).toHaveAttribute('data-theme', 'dark');
    });
});

describe('Navbar section strip on phones', () => {
    it('lists every section, with only the current one marked', () => {
        render(<Navbar />);
        const links = nav().getAllByRole('link');
        expect(links.map((link) => link.getAttribute('href'))).toEqual(
            ['#top', '#experience', '#projects', '#contact'],
        );
        expect(links.filter((link) => link.getAttribute('aria-current'))).toEqual([nav().getByRole('link', { name: 'Profile' })]);
    });

    it('scrolls to a section and marks it when tapped', () => {
        const section = document.createElement('section');
        section.id = 'projects';
        section.scrollIntoView = vi.fn();
        document.body.appendChild(section);

        render(<Navbar />);
        const link = nav().getByRole('link', { name: 'Projects' });
        fireEvent.click(link);

        expect(section.scrollIntoView).toHaveBeenCalled();
        expect(link).toHaveAttribute('aria-current', 'true');
        section.remove();
    });
});

describe('Navbar section tracking', () => {
    const addSection = (id, top) => {
        const el = document.createElement('section');
        el.id = id;
        el.getBoundingClientRect = () => ({ top });
        document.body.appendChild(el);
    };
    const setScroll = ({ y, height = 800, pageHeight = 5000 }) => {
        Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
        Object.defineProperty(window, 'innerHeight', { value: height, configurable: true });
        Object.defineProperty(document.documentElement, 'scrollHeight', { value: pageHeight, configurable: true });
    };

    afterEach(() => {
        document.querySelectorAll('section').forEach((el) => el.remove());
        setScroll({ y: 0 });
    });

    it('picks Home at the top, even when the next section is already in view', () => {
        addSection('top', 72);
        addSection('experience', 300);
        setScroll({ y: 0, height: 1900 });
        expect(currentSection()).toBe('top');
    });

    it('picks the last section at the bottom of the page', () => {
        addSection('projects', -400);
        addSection('contact', 900);
        setScroll({ y: 4200, height: 800, pageHeight: 5000 });
        expect(currentSection()).toBe('contact');
    });

    it('picks the section that has passed the line in between, even on a tall screen', () => {
        addSection('experience', 80);
        addSection('projects', 500);
        setScroll({ y: 900, height: 2100 });
        expect(currentSection()).toBe('experience');
    });
});
