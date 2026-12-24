import React from 'react';
import { GITHUB_URL, LINKEDIN_URL } from '../data/links';

const Footer = () => (
    <footer className="border-t border-line">
        <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-3 px-5 pb-28 pt-7 font-mono lg:pb-7 text-[13px] text-faint md:px-10">
            <p>© {new Date().getFullYear()} Chandan Pathak</p>
            <p className="flex gap-5">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="tap hover:text-ink">GitHub</a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="tap hover:text-ink">LinkedIn</a>
            </p>
        </div>
    </footer>
);

export default Footer;
