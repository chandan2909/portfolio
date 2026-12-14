import React from 'react';

export const RESUME_URL = 'https://chandanpathak.me/resume';
export const GITHUB_URL = 'https://github.com/chandan2909';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/chandanpathak291';

const Hero = () => (
    <section id="top" aria-labelledby="hero-heading" className="pb-14 pt-10 md:pb-24 md:pt-20">
        <p className="mb-5 flex items-center gap-2.5 font-mono text-xs text-faint md:mb-7 md:text-[13px]">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-ok" />
            Open to entry-level backend roles<span className="hidden sm:inline"> · Noida, India</span>
        </p>
        <h1 id="hero-heading" className="max-w-[820px] text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[52px] md:leading-[1.1] md:tracking-[-0.025em]">
            Backend developer working in Java, Spring Boot and MySQL.
        </h1>
        <p className="mt-5 max-w-[640px] text-base leading-[1.65] text-body md:mt-7 md:text-lg">
            I'm Chandan Pathak, an MCA graduate and Software Development Intern at Kodnest Technologies. I design
            MySQL schemas, secure APIs with Spring Security and JWT, and ship full-stack apps with a React front end.
        </p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 md:mt-10">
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
            <p className="mt-2.5 flex gap-6 text-[15px] sm:mt-0">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link">GitHub ↗</a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link">LinkedIn ↗</a>
            </p>
        </div>
    </section>
);

export default Hero;
