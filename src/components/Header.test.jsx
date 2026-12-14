import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Header, { NAV_LINKS, currentSection } from './Header';

const addSection = (id, top) => {
    const el = document.createElement('section');
    el.id = id;
    el.scrollIntoView = vi.fn();
    el.getBoundingClientRect = () => ({ top });
    document.body.appendChild(el);
    return el;
};

const setScroll = ({ y, height = 800, pageHeight = 5000 }) => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: height, configurable: true });
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: pageHeight, configurable: true });
};

describe('Header', () => {
    afterEach(() => {
        document.querySelectorAll('section').forEach((el) => el.remove());
        setScroll({ y: 0 });
    });

    it('links to every main section', () => {
        render(<Header />);
        const nav = screen.getAllByRole('navigation', { name: 'Main' })[0];
        NAV_LINKS.forEach(({ name, id }) => {
            expect(within(nav).getByRole('link', { name })).toHaveAttribute('href', `#${id}`);
        });
    });

    it('scrolls to the section when a link is clicked', () => {
        const section = addSection('projects', 2000);
        render(<Header />);
        fireEvent.click(within(screen.getAllByRole('navigation', { name: 'Main' })[0]).getByRole('link', { name: 'Projects' }));
        expect(section.scrollIntoView).toHaveBeenCalled();
    });

    it('opens and closes the phone menu', () => {
        render(<Header />);
        const button = screen.getByRole('button', { name: 'Open menu' });
        expect(button).toHaveAttribute('aria-expanded', 'false');

        fireEvent.click(button);
        expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
        expect(document.getElementById('mobile-menu')).not.toBeNull();

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(document.getElementById('mobile-menu')).toBeNull();
    });

    it('picks the top of the page at the top, even when the next section is already in view', () => {
        addSection('top', 68);
        addSection('about', 300);
        setScroll({ y: 0, height: 1900 });
        expect(currentSection()).toBe('top');
    });

    it('picks the last section at the bottom of the page', () => {
        addSection('projects', -400);
        addSection('contact', 900);
        setScroll({ y: 4200, height: 800, pageHeight: 5000 });
        expect(currentSection()).toBe('contact');
    });

    it('picks the section that has passed a third of the way down in between', () => {
        addSection('about', -200);
        addSection('experience', 250);
        addSection('projects', 700);
        setScroll({ y: 1500 });
        expect(currentSection()).toBe('experience');
    });
});
