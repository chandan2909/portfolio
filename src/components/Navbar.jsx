import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Glass, TabBar } from 'glisse';
import ThemeToggle from './ThemeToggle';
import { GITHUB_URL, LINKEDIN_URL } from './Hero';
import { useDarkMode } from '../hooks/useDarkMode';

// These sections sit next to each other on the page, so they share one nav item.
const ABOUT_LINKS = [
    { name: 'About me', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Skills', id: 'skills' },
    { name: 'Education', id: 'education' },
];

const NAV_ITEMS = [
    { name: 'Home', id: 'top' },
    { name: 'About', id: 'about', links: ABOUT_LINKS },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
];

const icon = (paths) => (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths}
    </svg>
);

const SECTION_ICONS = {
    top: icon(<><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>),
    about: icon(<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>),
    experience: icon(<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>),
    skills: icon(<><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>),
    education: icon(<><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>),
    projects: icon(<><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>),
    contact: icon(<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>),
};

// Phones show every section in one strip: the current one opens out with its name and sits in the middle, the
// rest fold down to icons either side of it.
const STRIP_ITEMS = [
    { id: 'top', name: 'Home' },
    ...ABOUT_LINKS.map((link) => ({ ...link, name: link.id === 'about' ? 'About' : link.name })),
    { id: 'projects', name: 'Work' },
    { id: 'contact', name: 'Contact' },
];
const STRIP_ICON_WIDTH = 40;

// Darker greys than the rest of the page: the bar floats over everything, including black panels.
const MENU_ITEM_ACTIVE = 'bg-black/10 text-ink dark:bg-white/15';
const MENU_ITEM_INACTIVE = 'text-muted hover:bg-black/5 hover:text-ink dark:hover:bg-white/10';
const SOCIAL_LINK = `flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-150 ${MENU_ITEM_INACTIVE}`;

// Every section, in page order.
const TRACKED_SECTIONS = ['top', 'about', 'experience', 'skills', 'education', 'projects', 'contact'];
const DESKTOP_QUERY = '(min-width: 1024px)';
// With no scroll events for this long, a scroll started from the nav has finished.
const SCROLL_SETTLE_MS = 150;

// The section whose top has passed a line a third of the way down the screen, but no more than 240px below the
// bar, so short sections on very tall screens aren't skipped. The ends of the page decide themselves: on tall
// screens the next section can start above that line at the top, and the page can run out before the last
// section reaches it.
export const currentSection = () => {
    const navbarHeight = 80;
    const { scrollY, innerHeight } = window;
    if (scrollY <= 2) return TRACKED_SECTIONS[0];
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) return TRACKED_SECTIONS[TRACKED_SECTIONS.length - 1];

    let current = TRACKED_SECTIONS[0];
    for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= navbarHeight + Math.min(innerHeight / 3, 240)) current = id;
    }
    return current;
};

const Chevron = ({ className }) => (
    <svg aria-hidden="true" className={`w-2.5 h-2.5 transition-transform duration-150 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9" />
    </svg>
);


// Folded items are all the same width, so where the strip has to sit follows from the open item's label alone.
const SectionStrip = ({ active, goTo }) => {
    const viewportRef = useRef(null);
    const labelRefs = useRef({});
    const swipeRef = useRef(null);
    const [offset, setOffset] = useState(0);
    const index = Math.max(0, STRIP_ITEMS.findIndex((item) => item.id === active));

    // A sideways swipe steps to the section either side, for the ones that have slid out of sight.
    const startSwipe = (e) => {
        swipeRef.current = { x: e.clientX, y: e.clientY, swiped: false };
    };
    const endSwipe = (e) => {
        const swipe = swipeRef.current;
        if (!swipe) return;
        const dx = e.clientX - swipe.x;
        if (Math.abs(dx) < 30 || Math.abs(dx) < Math.abs(e.clientY - swipe.y)) return;
        swipe.swiped = true;
        const next = STRIP_ITEMS[Math.min(STRIP_ITEMS.length - 1, Math.max(0, index + (dx < 0 ? 1 : -1)))];
        if (next.id !== STRIP_ITEMS[index].id) goTo(next.id);
    };

    useLayoutEffect(() => {
        const centre = () => {
            const viewport = viewportRef.current;
            if (!viewport) return;
            const openWidth = STRIP_ICON_WIDTH + (labelRefs.current[STRIP_ITEMS[index].id]?.scrollWidth ?? 0);
            setOffset(viewport.clientWidth / 2 - (index * STRIP_ICON_WIDTH + openWidth / 2));
        };
        centre();
        document.fonts?.ready.then(centre);
        window.addEventListener('resize', centre);
        return () => window.removeEventListener('resize', centre);
    }, [index]);

    return (
        <Glass className="site-nav-strip rounded-full p-1.5">
            <div
                ref={viewportRef}
                className="site-nav-strip-viewport h-10 overflow-hidden rounded-full"
                onPointerDown={startSwipe}
                onPointerUp={endSwipe}
                onPointerCancel={() => { swipeRef.current = null; }}
            >
                <ul className="site-nav-strip-track flex h-full" style={{ transform: `translateX(${offset}px)` }}>
                    {STRIP_ITEMS.map((item) => {
                        const isActive = item.id === STRIP_ITEMS[index].id;
                        return (
                            <li key={item.id} className="flex shrink-0">
                                <a
                                    href={`#${item.id}`}
                                    aria-current={isActive ? 'true' : undefined}
                                    data-active={isActive || undefined}
                                    draggable={false}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (!swipeRef.current?.swiped) goTo(item.id);
                                        swipeRef.current = null;
                                    }}
                                    className={`site-nav-strip-item flex h-10 items-center rounded-full ${
                                        isActive ? MENU_ITEM_ACTIVE : 'text-muted hover:text-ink'
                                    }`}
                                >
                                    <span className="flex w-10 shrink-0 justify-center">{SECTION_ICONS[item.id]}</span>
                                    <span className="site-nav-strip-label grid">
                                        <span className="min-w-0 overflow-hidden">
                                            <span ref={(el) => { labelRefs.current[item.id] = el; }} className="block w-max whitespace-nowrap pr-4 text-[13px] font-medium">
                                                {item.name}
                                            </span>
                                        </span>
                                    </span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </Glass>
    );
};

const NavTabContext = createContext(null);

// Glisse draws every tab through this, which lets About be a menu button instead of a link.
// A press reaches here twice: Glisse's own click, then the browser's, which Glisse cancels.
// Skipping the cancelled one stops the menu opening and closing again on the same press.
const NavTab = ({ href, 'aria-current': current, draggable, children, ...props }) => {
    const { menuOpen, toggleMenu, goTo } = useContext(NavTabContext);
    const id = href.slice(1);

    if (NAV_ITEMS.find((item) => item.id === id)?.links) {
        return (
            <button
                {...props}
                type="button"
                aria-expanded={menuOpen}
                onClick={(e) => { if (!e.defaultPrevented) toggleMenu(); }}
            >
                {children}
            </button>
        );
    }

    return (
        <a
            {...props}
            href={href}
            draggable={draggable}
            aria-current={current ? 'true' : undefined}
            onClick={(e) => {
                if (e.defaultPrevented) return;
                e.preventDefault();
                goTo(id);
            }}
        >
            {children}
        </a>
    );
};

const useIsDesktop = () => {
    const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP_QUERY).matches);

    useEffect(() => {
        const query = window.matchMedia(DESKTOP_QUERY);
        const handleChange = (e) => setIsDesktop(e.matches);
        query.addEventListener('change', handleChange);
        return () => query.removeEventListener('change', handleChange);
    }, []);

    return isDesktop;
};

const Navbar = () => {
    const navRef = useRef(null);
    const trackScrollRef = useRef(() => {});
    const isDark = useDarkMode();
    const isDesktop = useIsDesktop();
    const [active, setActive] = useState('top');
    const [menuOpen, setMenuOpen] = useState(false);

    const activeTab = NAV_ITEMS.find((item) => (item.links ? item.links.some((link) => link.id === active) : item.id === active))?.id ?? null;

    // The menu belongs to the desktop bar; phones list its sections in the strip.
    useEffect(() => {
        if (!isDesktop) setMenuOpen(false);
    }, [isDesktop]);

    useEffect(() => {
        if (!menuOpen) return undefined;

        const handlePointerDown = (e) => {
            if (!navRef.current?.contains(e.target)) setMenuOpen(false);
        };
        const handleKeyDown = (e) => {
            if (e.key !== 'Escape') return;
            setMenuOpen(false);
            navRef.current?.querySelector('[aria-expanded]')?.focus();
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuOpen]);

    useEffect(() => {
        let settleTimer = 0;
        let scrollingToTarget = null;

        const updateActive = () => setActive(currentSection());

        // Once a scroll from the nav ends, the section chosen stays selected if it is on screen. Near the end of
        // the page it may not reach the line currentSection() uses, as the page runs out first.
        const waitForScrollToSettle = () => {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
                const top = document.getElementById(scrollingToTarget)?.getBoundingClientRect().top;
                if (top !== undefined && top >= 0 && top < window.innerHeight) setActive(scrollingToTarget);
                else updateActive();
                scrollingToTarget = null;
            }, SCROLL_SETTLE_MS);
        };

        // The page scrolls smoothly, so without this the selection would spring through every section it passes.
        const handleScroll = () => {
            if (scrollingToTarget) waitForScrollToSettle();
            else updateActive();
        };

        trackScrollRef.current = (id) => {
            scrollingToTarget = id;
            waitForScrollToSettle();
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        updateActive();
        return () => {
            clearTimeout(settleTimer);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const tabContext = useMemo(() => ({
        menuOpen,
        toggleMenu: () => setMenuOpen((open) => !open),
        goTo: (id) => {
            setMenuOpen(false);
            setActive(id);
            trackScrollRef.current(id);
            document.getElementById(id)?.scrollIntoView();
        },
    }), [menuOpen]);

    // The menu comes after the whole bar in the page, so Tab is steered to reach it straight after About.
    const handleMenuTab = (e) => {
        if (!menuOpen || e.key !== 'Tab') return;

        const trigger = navRef.current.querySelector('[aria-expanded]');
        const links = [...navRef.current.querySelectorAll('.site-nav-menu a')];
        const focused = document.activeElement;
        let next = null;

        if (e.shiftKey && focused === links[0]) next = trigger;
        else if (!e.shiftKey && focused === trigger) next = links[0];
        else if (!e.shiftKey && focused === links[links.length - 1]) next = trigger.nextElementSibling;

        if (next) {
            e.preventDefault();
            next.focus();
        }
    };

    const tabs = NAV_ITEMS.map((item) => ({
        value: item.id,
        href: `#${item.id}`,
        label: item.links ? (
            <span className="inline-flex items-center gap-1">
                {item.name}
                <Chevron className={menuOpen ? 'rotate-180' : ''} />
            </span>
        ) : item.name,
    }));

    return (
        <nav
            ref={navRef}
            data-theme={isDark ? 'dark' : 'light'}
            className="site-nav fixed bottom-6 lg:bottom-auto lg:top-6 left-1/2 -translate-x-1/2 z-[100000] w-max flex items-stretch gap-1.5"
            aria-label="Main navigation"
            onKeyDown={handleMenuTab}
        >
            {isDesktop ? (
                <NavTabContext.Provider value={tabContext}>
                    {/* The nav already names this landmark. */}
                    <TabBar role="none" items={tabs} value={menuOpen ? 'about' : activeTab} link={NavTab} />

                    {/* Outside the bar: glass inside glass can't blur the page behind it. Always in the page so it
                        can slide open and shut like an accordion; while shut it is hidden from screen readers and
                        can't be tabbed into. */}
                    <div
                        className="site-nav-menu absolute top-full mt-3 w-44 p-1.5 flex flex-col gap-0.5 glass-menu rounded-2xl"
                        data-open={menuOpen || undefined}
                        aria-hidden={!menuOpen}
                        {...(!menuOpen && { inert: '' })}
                    >
                        {ABOUT_LINKS.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                aria-current={link.id === active ? 'true' : undefined}
                                onClick={(e) => { e.preventDefault(); tabContext.goTo(link.id); }}
                                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
                                    link.id === active ? MENU_ITEM_ACTIVE : MENU_ITEM_INACTIVE
                                }`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </NavTabContext.Provider>
            ) : (
                <SectionStrip active={active} goTo={tabContext.goTo} />
            )}

            <Glass className="rounded-full flex items-center gap-1 px-2">
                <ThemeToggle bare />
                {isDesktop && (
                    <>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK} aria-label="Visit GitHub profile">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </a>
                        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK} aria-label="Visit LinkedIn profile">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </a>
                    </>
                )}
            </Glass>
        </nav>
    );
};

export default Navbar;
