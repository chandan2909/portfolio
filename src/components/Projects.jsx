import React from 'react';
import Section from './Section';
import { PROJECTS } from '../data/projects';

const ExternalLink = ({ href, label, title }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`} className="link tap">
        {label} ↗
    </a>
);

const Links = ({ project }) => (
    <p className="flex shrink-0 flex-wrap gap-x-4 gap-y-1 text-sm">
        {project.links.map((link) => <ExternalLink key={link.href} {...link} title={project.title} />)}
    </p>
);

const Projects = () => {
    const featured = PROJECTS.filter((project) => project.featured);
    const others = PROJECTS.filter((project) => !project.featured);

    return (
        <Section id="projects" label="Projects">
            <ul className="border-b border-line">
                {featured.map((project) => (
                    <li key={project.id} className="flex flex-col gap-2 border-t border-line py-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <h3 className="text-lg font-semibold">{project.title}</h3>
                            <Links project={project} />
                        </div>
                        <p className="text-[15px] leading-[1.65] text-body [text-wrap:pretty]">{project.description}</p>
                        <p className="font-mono text-xs text-body">
                            <span className="sr-only">Built with </span>
                            {project.stack.join(' · ')}
                        </p>
                    </li>
                ))}
                {others.map((project) => (
                    <li key={project.id} className="flex flex-col gap-1 border-t border-line py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <h3 className="text-[15px] font-semibold">{project.title}</h3>
                            <Links project={project} />
                        </div>
                        <p className="text-[15px] leading-[1.6] text-muted">{project.description}</p>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export default Projects;
