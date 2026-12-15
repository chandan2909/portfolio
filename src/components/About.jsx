import React from 'react';
import Section from './Section';

const EXPERIENCE = [
    {
        role: 'Software Development Intern',
        company: 'Kodnest Technologies',
        period: 'Feb 2026 — Present',
        points: [
            'Developed and tested Java backend modules across the full SDLC, applying OOP principles and REST API design.',
            'Designed MySQL schemas and optimised queries for application data.',
            'Used Git for version control and worked with the team on front-end integration (HTML, CSS, JavaScript).',
        ],
    },
];

const About = () => (
    <>
        <Section id="about" label="About" labelOffset="md:pt-[5px]" className="max-w-[680px] space-y-[18px] text-base leading-[1.7] text-body md:text-[17px]">
            <p>
                I work mostly on the server side: modelling data in MySQL, writing Spring Boot services around it, and
                keeping them secure with Spring Security, BCrypt and JWT. On the front end I use React to put those
                APIs in front of people.
            </p>
            <p>
                I care about the fundamentals — object-oriented design, data structures and algorithms, and the full
                development lifecycle — because they are what keep code reliable as it grows. I'm looking for an
                entry-level role on a team that ships backend software.
            </p>
        </Section>

        <Section id="experience" label="Experience" labelOffset="md:pt-[6px]" className="space-y-10">
            {EXPERIENCE.map((job) => (
                <article key={`${job.company}-${job.role}`}>
                    <div className="flex flex-col-reverse gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <h3 className="text-[17px] font-semibold md:text-lg">
                            {job.role}
                            {/* On phones the company gets its own line, so the dot never hangs at a line end */}
                            <span className="hidden font-normal text-muted sm:inline"> · </span>
                            <span className="block font-normal text-muted sm:inline">{job.company}</span>
                        </h3>
                        <p className="shrink-0 font-mono text-xs text-faint md:text-[13px]">{job.period}</p>
                    </div>
                    <ul className="mt-4 max-w-[680px] list-disc space-y-1 pl-[18px] text-[15px] leading-[1.7] text-body md:text-base">
                        {job.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                </article>
            ))}
        </Section>
    </>
);

export default About;
