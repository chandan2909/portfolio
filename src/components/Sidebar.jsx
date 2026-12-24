import React from 'react';
import { SkillList, EducationList } from './Skills';
import Typewriter from './Typewriter';
import { RESUME_URL, GITHUB_URL, LINKEDIN_URL } from '../data/links';

const SUBTITLE = ['Backend developer', 'Java, Spring\u00A0Boot, MySQL'];

const Sidebar = () => (
    <aside className="flex flex-col gap-8 lg:w-[340px] lg:shrink-0 lg:gap-10 xl:w-[400px]">
        <div className="flex flex-col gap-3 lg:gap-4">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] lg:text-[40px] xl:text-[48px]">Chandan Pathak</h1>
            <Typewriter lines={SUBTITLE} className="text-[17px] leading-[1.45] text-body lg:text-xl" />
        </div>
        <div className="flex max-w-[340px] flex-col gap-2.5">
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Download résumé
            </a>
            <div className="flex gap-2.5">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1">GitHub ↗</a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1">LinkedIn ↗</a>
            </div>
        </div>
        <SkillList className="hidden lg:flex" />
        <EducationList className="hidden lg:flex" />
    </aside>
);

export default Sidebar;
