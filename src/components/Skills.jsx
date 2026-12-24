import React from 'react';
import { SKILL_GROUPS, EDUCATION } from '../data/skills';

const Label = ({ children }) => (
    <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-muted">{children}</h2>
);

// Skills and education sit in the sidebar on wide screens and under Experience on phones; the page shows one
// copy at a time, so each takes a className that hides it where the other is shown.
export const SkillList = ({ className = '' }) => (
    <div className={`flex-col gap-3.5 ${className}`}>
        <Label>Skills</Label>
        <dl className="flex flex-col gap-3 text-sm leading-[1.55]">
            {SKILL_GROUPS.map(({ category, skills }) => (
                <div key={category}>
                    <dt className="text-muted">{category}</dt>
                    <dd>{skills.join(', ')}</dd>
                </div>
            ))}
        </dl>
    </div>
);

export const EducationList = ({ className = '' }) => (
    <div className={`flex-col gap-3.5 ${className}`}>
        <Label>Education</Label>
        <ul className="flex flex-col gap-3.5 text-sm leading-normal">
            {EDUCATION.map((item) => (
                <li key={item.degree}>
                    <p className="font-semibold">{item.degree}</p>
                    <p className="text-muted">{[item.school, item.years?.replace(/ /g, '\u00A0'), item.result].filter(Boolean).join('\u00A0· ')}</p>
                </li>
            ))}
        </ul>
    </div>
);
