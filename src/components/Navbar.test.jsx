import React from 'react';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import Navbar, { currentSection } from './Navbar';

const openMenu = () => {
    const trigger = screen.getByRole('button', { name: 'About' });
    fireEvent.click(trigger);
    return trigger;
};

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

describe('Navbar About menu', () => {
    useDesktop();

    it('is closed until the About button is clicked', () => {
        render(<Navbar />);
        expect(screen.queryByRole('link', { name: 'Education' })).toBeNull();

        const trigger = openMenu();
        expect(trigger).toHaveAttribute('aria-expanded', 'true');

        ['About me', 'Experience', 'Skills', 'Education'].forEach((name) => {
            expect(nav().getByRole('link', { name })).toBeInTheDocument();
        });
    });

    it('stays open when the browser click that Glisse cancels arrives after its own', () => {
        render(<Navbar />);
        const trigger = openMenu();

        // Cancelled on the way down, as Glisse does for the second click of a press.
        const cancel = (e) => e.preventDefault();
        document.addEventListener('click', cancel, true);
        fireEvent.click(trigger);
        document.removeEventListener('click', cancel, true);

        expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    it('scrolls to the section and closes when a link is chosen', () => {
        const section = document.createElement('section');
        section.id = 'education';
        section.scrollIntoView = vi.fn();
        document.body.appendChild(section);

        render(<Navbar />);
        openMenu();
        fireEvent.click(nav().getByRole('link', { name: 'Education' }));

        expect(section.scrollIntoView).toHaveBeenCalled();
        expect(screen.queryByRole('link', { name: 'Education' })).toBeNull();
        section.remove();
    });

    it('moves Tab from About into the menu, and from the last link on to the next tab', () => {
        render(<Navbar />);
        const trigger = openMenu();
        trigger.focus();

        fireEvent.keyDown(trigger, { key: 'Tab' });
        expect(nav().getByRole('link', { name: 'About me' })).toHaveFocus();

        fireEvent.keyDown(document.activeElement, { key: 'Tab', shiftKey: true });
        expect(trigger).toHaveFocus();

        const last = nav().getByRole('link', { name: 'Education' });
        last.focus();
        fireEvent.keyDown(last, { key: 'Tab' });
        expect(nav().getByRole('link', { name: 'Projects' })).toHaveFocus();
    });

    it('closes on Escape and on a click outside the nav', () => {
        render(<Navbar />);

        openMenu();
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(screen.queryByRole('link', { name: 'Skills' })).toBeNull();

        openMenu();
        fireEvent.pointerDown(document.body);
        expect(screen.queryByRole('link', { name: 'Skills' })).toBeNull();
    });
});

describe('Navbar tabs', () => {
    useDesktop();

    afterEach(() => {
        document.documentElement.classList.remove('dark');
    });

    it('scrolls to the section when a tab is clicked, and closes an open menu', () => {
        const section = document.createElement('section');
        section.id = 'contact';
        section.scrollIntoView = vi.fn();
        document.body.appendChild(section);

        render(<Navbar />);
        openMenu();
        fireEvent.click(nav().getByRole('link', { name: 'Contact' }));

        expect(section.scrollIntoView).toHaveBeenCalled();
        expect(screen.queryByRole('link', { name: 'Skills' })).toBeNull();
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
            ['#top', '#about', '#experience', '#skills', '#education', '#projects', '#contact'],
        );
        expect(links.filter((link) => link.getAttribute('aria-current'))).toEqual([nav().getByRole('link', { name: 'Home' })]);
        expect(screen.queryByRole('button', { name: 'About' })).toBeNull();
    });

    it('scrolls to a section and marks it when tapped', () => {
        const section = document.createElement('section');
        section.id = 'education';
        section.scrollIntoView = vi.fn();
        document.body.appendChild(section);

        render(<Navbar />);
        const link = nav().getByRole('link', { name: 'Education' });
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

    it('picks the section that has passed the line in between, even on a tall screen', () => {
        addSection('about', 80);
        addSection('experience', 500);
        setScroll({ y: 900, height: 2100 });
        expect(currentSection()).toBe('about');
    });
});
