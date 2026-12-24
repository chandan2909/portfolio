import React from 'react';
import { useDarkMode } from '../hooks/useDarkMode';

// The theme (dark unless the visitor chose light) is applied by the inline script in index.html, before first paint.
// bare: a round icon button with no border, for inside the glass navigation bar.
const ThemeToggle = ({ className = '', bare = false }) => {
    const isDark = useDarkMode();

    const toggleTheme = (e) => {
        const next = !document.documentElement.classList.contains('dark');
        const apply = () => {
            document.documentElement.classList.toggle('dark', next);
            localStorage.setItem('theme', next ? 'dark' : 'light');
            document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#151514' : '#FAFAF9');
        };
        if (!document.startViewTransition || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            apply();
            return;
        }
        // The new theme spreads out from the button in a growing circle
        const box = e.currentTarget.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        document.startViewTransition(apply).ready.then(() => {
            document.documentElement.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 650, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
            );
        });
    };

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`flex h-11 w-11 items-center justify-center transition-colors duration-150 lg:h-9 lg:w-9 ${bare
                ? 'rounded-full text-ink hover:bg-black/5 dark:hover:bg-white/10'
                : 'rounded-md border border-line bg-field text-ink hover:border-line-strong'} ${className}`}
        >
            {isDark ? (
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
            ) : (
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
            )}
        </button>
    );
};

export default ThemeToggle;
