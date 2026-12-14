import React from 'react';

// A page section: a small label on the left, the content on the right. They stack on narrow screens.
const Section = ({ id, label, children, className = '' }) => (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-line py-14 md:py-[72px]">
        <div className="flex flex-col gap-5 md:flex-row md:gap-12">
            <h2 id={`${id}-heading`} className="font-mono text-[13px] font-normal text-faint md:w-[180px] md:shrink-0 md:pt-1">
                {label}
            </h2>
            <div className={`min-w-0 flex-1 ${className}`}>{children}</div>
        </div>
    </section>
);

export default Section;
