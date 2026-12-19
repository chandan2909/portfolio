import React from 'react';

export const RESUME_URL = 'https://chandanpathak.me/resume';
export const GITHUB_URL = 'https://github.com/chandan2909';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/chandanpathak291';

const Hero = () => (
    <section id="top" aria-labelledby="hero-heading" className="pb-14 pt-6 md:pb-24 md:pt-12 lg:pt-20">
        <h1 id="hero-heading" className="max-w-[820px] text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] [text-wrap:balance] min-[360px]:text-[32px] md:text-[44px] md:leading-[1.1] md:tracking-[-0.025em] lg:text-[52px]">
            Backend developer working in Java, Spring{'\u00A0'}Boot and MySQL.
        </h1>
        <p className="mt-5 max-w-[640px] text-base leading-[1.65] text-body [text-wrap:pretty] md:mt-7 md:text-lg">
            I'm Chandan Pathak, an MCA graduate and Software Development Intern at Kodnest Technologies. I design
            MySQL schemas, secure APIs with Spring Security and JWT, and ship full‑stack apps with a React front end.
        </p>
        <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 md:mt-10">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Download résumé
                </a>
                <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView(); }}
                    className="btn-secondary"
                >
                    Get in touch
                </a>
            </div>
            <p className="flex gap-6 text-[15px]">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link tap">GitHub ↗</a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link tap">LinkedIn ↗</a>
            </p>
        </div>
    </section>
);

export default Hero;
