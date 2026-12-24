import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Glass, TabBar } from 'glisse';
import ThemeToggle from './ThemeToggle';
import { useDarkMode } from '../hooks/useDarkMode';

// Every section, in page order. The profile sits at the top of the page, beside the sidebar.
const NAV_ITEMS = [
    { name: 'Profile', id: 'top' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
];

const icon = (paths) => (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths}
    </svg>
);

const SECTION_ICONS = {
    top: icon(<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>),
    experience: icon(<><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>),
    projects: icon(<><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>),
    contact: icon(<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>),
};

// Phones show the sections in one strip: the current one opens out with its name and sits in the middle, the
// rest fold down to icons either side of it.
const STRIP_ITEMS = NAV_ITEMS;
const STRIP_ICON_WIDTH = 40;
// How much of the next item stays in view when the strip has to slide
const STRIP_PEEK = 28;

// Darker greys than the rest of the page: the bar floats over everything.
const STRIP_ITEM_ACTIVE = 'bg-black/10 text-ink dark:bg-white/15';

// Every section, in page order.
const TRACKED_SECTIONS = NAV_ITEMS.map((item) => item.id);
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

// Folded items are all the same width, so where the strip has to sit follows from the open item's label alone.
const SectionStrip = ({ active, goTo }) => {
    const viewportRef = useRef(null);
    const labelRefs = useRef({});
    const swipeRef = useRef(null);
    const [offset, setOffset] = useState(0);
    // Which edges have items cut off under them: none, start, end or both
    const [cutEdges, setCutEdges] = useState(null);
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
        // When every item fits, they share the bar's whole width and nothing moves. When they don't, the strip
        // slides only as far as it takes to show the open item and a peek of the next one, never past its ends.
        const fit = () => {
            const viewport = viewportRef.current;
            if (!viewport) return;
            const width = viewport.clientWidth;
            const openWidth = STRIP_ICON_WIDTH + (labelRefs.current[STRIP_ITEMS[index].id]?.scrollWidth ?? 0);
            const trackWidth = (STRIP_ITEMS.length - 1) * STRIP_ICON_WIDTH + openWidth;
            if (trackWidth <= width) {
                setOffset(0);
                setCutEdges(null);
                return;
            }
            const openRight = index * STRIP_ICON_WIDTH + openWidth;
            const peek = index < STRIP_ITEMS.length - 1 ? STRIP_PEEK : 0;
            const next = Math.min(0, Math.max(width - trackWidth, width - openRight - peek));
            const start = next < 0;
            const end = next + trackWidth > width;
            setOffset(next);
            setCutEdges(start && end ? 'both' : start ? 'start' : 'end');
        };
        fit();
        document.fonts?.ready.then(fit);
        window.addEventListener('resize', fit);
        return () => window.removeEventListener('resize', fit);
    }, [index]);

    return (
        <Glass className="site-nav-strip rounded-full p-1.5">
            <div
                ref={viewportRef}
                className="site-nav-strip-viewport h-10 overflow-hidden rounded-full"
                data-cut={cutEdges || undefined}
                onPointerDown={startSwipe}
                onPointerUp={endSwipe}
                onPointerCancel={() => { swipeRef.current = null; }}
            >
                <ul className="site-nav-strip-track flex h-full min-w-full" style={{ transform: `translateX(${offset}px)` }}>
                    {STRIP_ITEMS.map((item) => {
                        const isActive = item.id === STRIP_ITEMS[index].id;
                        return (
                            <li key={item.id} className="flex shrink-0 grow">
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
                                    className={`site-nav-strip-item flex h-10 w-full items-center justify-center rounded-full ${
                                        isActive ? STRIP_ITEM_ACTIVE : 'text-muted hover:text-ink'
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

// Glisse draws every tab through this, so a tab scrolls smoothly to its section instead of jumping.
// A press reaches here twice: Glisse's own click, then the browser's, which Glisse cancels and this skips.
const NavTab = ({ href, 'aria-current': current, draggable, children, ...props }) => {
    const goTo = useContext(NavTabContext);
    const id = href.slice(1);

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
    const trackScrollRef = useRef(() => {});
    const isDark = useDarkMode();
    const isDesktop = useIsDesktop();
    const [active, setActive] = useState('top');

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

    const goTo = useMemo(() => (id) => {
        setActive(id);
        trackScrollRef.current(id);
        if (id === 'top') window.scrollTo({ top: 0 });
        else document.getElementById(id)?.scrollIntoView();
    }, []);

    const tabs = NAV_ITEMS.map((item) => ({ value: item.id, href: `#${item.id}`, label: item.name }));

    return (
        <nav
            data-theme={isDark ? 'dark' : 'light'}
            className="site-nav fixed bottom-6 left-1/2 z-[100000] flex w-max -translate-x-1/2 items-stretch gap-1.5 lg:bottom-auto lg:left-auto lg:top-6 lg:translate-x-0"
            aria-label="Main navigation"
        >
            {isDesktop ? (
                <NavTabContext.Provider value={goTo}>
                    {/* The nav already names this landmark. */}
                    <TabBar role="none" items={tabs} value={active} link={NavTab} />
                </NavTabContext.Provider>
            ) : (
                <SectionStrip active={active} goTo={goTo} />
            )}

            <Glass className="rounded-full flex items-center px-2">
                <ThemeToggle bare />
            </Glass>
        </nav>
    );
};

export default Navbar;
