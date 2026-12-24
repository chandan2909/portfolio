import React from 'react';

// A page section in the main column: a small label, then the content.
const Section = ({ id, label, children, className = '' }) => (
    <section id={id} aria-labelledby={`${id}-heading`}>
        <h2 id={`${id}-heading`} className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
            {label}
        </h2>
        <div className={`mt-4 ${className}`}>{children}</div>
    </section>
);

export default Section;
