import React from 'react';
import Section from './Section';
import { SkillList, EducationList } from './Skills';

const EXPERIENCE = [
    {
        role: 'Software Development Intern',
        company: 'Kodnest Technologies',
        period: 'Feb 2026 — present',
        points: [
            'Developed and tested Java backend modules across the full SDLC, applying OOP principles and REST API design.',
            'Designed MySQL schemas and optimised queries for application data.',
            'Used Git for version control and worked with the team on front-end integration (HTML, CSS, JavaScript).',
        ],
    },
];

const Experience = () => (
    <Section id="experience" label="Experience">
        {EXPERIENCE.map((job) => (
            <article key={`${job.company}-${job.role}`} className="flex flex-col gap-3 border-t border-line pt-5">
                <div className="flex flex-col-reverse gap-1 xl:flex-row xl:items-baseline xl:justify-between xl:gap-4">
                    <h3 className="text-[17px] font-semibold md:text-lg">
                        {job.role}
                        <span className="hidden font-normal text-muted xl:inline"> · </span>
                        <span className="block font-normal text-muted xl:inline">{job.company}</span>
                    </h3>
                    <p className="shrink-0 font-mono text-[13px] text-muted">{job.period}</p>
                </div>
                <ul className="list-disc space-y-1 pl-[18px] text-[15px] leading-[1.7] text-body">
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
            </article>
        ))}
        {/* On phones the sidebar has no room for these, so they follow the experience they go with */}
        <div className="mt-12 flex flex-col gap-10 lg:hidden">
            <SkillList className="flex" />
            <EducationList className="flex" />
        </div>
    </Section>
);

export default Experience;
