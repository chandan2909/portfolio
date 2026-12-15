import React from 'react';
import Section from './Section';
import { PROJECTS } from '../data/projects';

const ExternalLink = ({ href, label, title, className = 'link' }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`} className={`tap ${className}`}>
        {label} ↗
    </a>
);

const Stack = ({ items, className = '' }) => (
    <p className={`font-mono text-xs text-faint md:text-[12.5px] ${className}`}>
        <span className="sr-only">Built with </span>
        {items.join(' · ')}
    </p>
);

const FeaturedProject = ({ project }) => (
    <article className="flex flex-col gap-5 sm:flex-row sm:gap-8">
        <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            width="1200"
            height="630"
            className="aspect-[1200/630] w-full shrink-0 self-start rounded-lg border border-line bg-field object-cover sm:w-[44%] sm:max-w-[360px]"
        />
        <div className="min-w-0 flex-1">
            <h3 className="text-[19px] font-semibold md:text-xl">{project.title}</h3>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-body">{project.description}</p>
            <Stack items={project.stack} className="mt-3.5" />
            <p className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1 text-[15px] md:text-sm">
                {project.links.map((link) => (
                    <ExternalLink key={link.href} {...link} title={project.title} />
                ))}
            </p>
        </div>
    </article>
);

const Projects = () => {
    const featured = PROJECTS.filter((project) => project.featured);
    const others = PROJECTS.filter((project) => !project.featured);

    return (
        <Section id="projects" label="Selected projects" labelOffset="md:pt-[7px]" className="space-y-11 md:space-y-14">
            {featured.map((project) => <FeaturedProject key={project.id} project={project} />)}

            {others.length > 0 && (
                <div>
                    <h3 className="mb-1 font-mono text-[13px] font-normal text-faint">Also</h3>
                    <ul>
                        {others.map((project) => (
                            <li key={project.id} className="flex flex-col gap-1 border-b border-line py-4 text-[15px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                                <p>
                                    <ExternalLink {...project.links[0]} label={project.title} title={project.links[0].label} className="font-medium text-ink underline-offset-4 hover:underline" />
                                    <span className="text-muted"> — {project.description}</span>
                                </p>
                                <Stack items={project.stack} className="shrink-0" />
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </Section>
    );
};

export default Projects;
