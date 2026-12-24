import React from 'react';
import { Glass } from 'glisse';
import { useDarkMode } from '../hooks/useDarkMode';

// The CP mark in a glass squircle, top left on desktop, level with the navigation bar
const SiteLogo = () => {
    const isDark = useDarkMode();
    return (
    <a
        data-theme={isDark ? 'dark' : 'light'}
        href="#top"
        aria-label="Chandan Pathak, back to top"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }); }}
        className="site-logo fixed top-6 z-[100000] hidden lg:block"
    >
        <Glass className="site-logo-glass flex items-center justify-center rounded-[15px]">
            <img src="/assets/logo-cp.png" alt="" width="30" height="30" className="h-[30px] w-[30px]" />
        </Glass>
    </a>
    );
};

export default SiteLogo;
