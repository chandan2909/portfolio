import React from 'react';
import { SkillList, EducationList } from './Skills';
import { RESUME_URL, GITHUB_URL, LINKEDIN_URL } from '../data/links';

const Sidebar = () => (
    <aside className="flex flex-col gap-8 lg:w-[340px] lg:shrink-0 lg:gap-10">
        <div className="flex flex-col gap-3">
            <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] lg:text-4xl">Chandan Pathak</h1>
            <p className="text-base text-body lg:text-[17px]">
                <span className="block">Backend developer</span>
                <span className="block">Java, Spring Boot, MySQL</span>
            </p>
        </div>
        <div className="flex flex-col gap-2.5">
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
