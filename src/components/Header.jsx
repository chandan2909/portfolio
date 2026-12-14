import React, { useEffect, useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle';

export const NAV_LINKS = [
    { name: 'About', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
];

// Every section on the page, top to bottom. Skills and Education have no link of their own, so none lights up.
const TRACKED = ['top', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
const NAV_IDS = new Set(NAV_LINKS.map((link) => link.id));

const HEADER_HEIGHT = 68;

// The section whose top has passed a line a third of the way down the screen, but no more than 240px below the
// header, so short sections on very tall screens aren't skipped. The ends of the page decide
// themselves: on tall screens the next section can start above that line at the top, and the page can run out
// before the last section reaches it.
export const currentSection = () => {
    const { scrollY, innerHeight } = window;
    if (scrollY <= 2) return TRACKED[0];
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) return TRACKED[TRACKED.length - 1];

    let current = TRACKED[0];
    for (const id of TRACKED) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= HEADER_HEIGHT + Math.min(innerHeight / 3, 240)) current = id;
    }
    return current;
};

const Header = () => {
    const [active, setActive] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef(null);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const section = currentSection();
                setActive(NAV_IDS.has(section) ? section : null);
            });
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return undefined;
        const close = (e) => {
            if (e.type === 'keydown' && e.key !== 'Escape') return;
            if (e.type === 'pointerdown' && headerRef.current?.contains(e.target)) return;
            setMenuOpen(false);
        };
        document.addEventListener('pointerdown', close);
        document.addEventListener('keydown', close);
        return () => {
            document.removeEventListener('pointerdown', close);
            document.removeEventListener('keydown', close);
        };
    }, [menuOpen]);

    const goTo = (e, id) => {
        e.preventDefault();
        setMenuOpen(false);
        document.getElementById(id)?.scrollIntoView();
        window.history.replaceState(null, '', `#${id}`);
    };

    const linkClass = (id) => (id === active ? 'text-ink' : 'text-muted hover:text-ink');

    return (
        <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-page">
            <div className="mx-auto flex h-[68px] max-w-site items-center justify-between gap-6 px-5 md:px-10">
                <a href="#top" onClick={(e) => goTo(e, 'top')} className="text-[15px] font-semibold text-ink">
                    Chandan Pathak
                </a>

                <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
                    {NAV_LINKS.map(({ name, id }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            onClick={(e) => goTo(e, id)}
                            aria-current={id === active ? 'location' : undefined}
                            className={`transition-colors duration-150 ${linkClass(id)}`}
                        >
                            {name}
                        </a>
                    ))}
                    <ThemeToggle />
                </nav>

                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="flex h-11 w-11 items-center justify-center rounded-md border border-line bg-field text-ink"
                    >
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>
            </div>

            {menuOpen && (
                <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-page px-5 pb-3 md:hidden">
                    <ul>
                        {NAV_LINKS.map(({ name, id }) => (
                            <li key={id} className="border-b border-line last:border-b-0">
                                <a
                                    href={`#${id}`}
                                    onClick={(e) => goTo(e, id)}
                                    aria-current={id === active ? 'location' : undefined}
                                    className={`flex min-h-[48px] items-center text-[15px] ${linkClass(id)}`}
                                >
                                    {name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
};

export default Header;
