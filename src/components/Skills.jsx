import React from 'react';
import Section from './Section';
import { SKILL_GROUPS, EDUCATION } from '../data/skills';

const Skills = () => (
    <>
        <Section id="skills" label="Skills" labelOffset="md:pt-[3px]">
            <dl className="grid grid-cols-1 gap-x-10 gap-y-6 text-[15px] leading-relaxed sm:grid-cols-2">
                {SKILL_GROUPS.map(({ category, skills }) => (
                    <div key={category}>
                        <dt className="font-semibold">{category}</dt>
                        <dd className="mt-1 text-body">{skills.join(', ')}</dd>
                    </div>
                ))}
            </dl>
        </Section>

        <Section id="education" label="Education" labelOffset="md:pt-[2px]">
            <ul className="text-[15px]">
                {EDUCATION.map((item) => (
                    <li key={item.degree} className="flex flex-col-reverse gap-1.5 border-b border-line py-4 first:pt-0 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <div>
                            <p className="font-semibold">{item.degree}</p>
                            <p className="text-muted">
                                {item.school}
                                {/* On phones the grade gets its own line, so a long school name never splits from it */}
                                <span className="hidden sm:inline"> · </span>
                                <span className="block sm:inline">{item.result}</span>
                            </p>
                        </div>
                        {item.years && <p className="shrink-0 font-mono text-xs text-faint md:text-[13px]">{item.years}</p>}
                    </li>
                ))}
            </ul>
        </Section>
    </>
);

export default Skills;
