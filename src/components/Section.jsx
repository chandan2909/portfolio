import React from 'react';

// A page section: a small label on the left, the content on the right. They stack on narrow screens.
// labelOffset: top padding that puts the label on the same baseline as the content's first line, whose size
// differs from section to section.
const Section = ({ id, label, children, className = '', labelOffset = 'md:pt-1' }) => (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-line py-14 md:py-[72px]">
        <div className="flex flex-col gap-5 md:flex-row md:gap-12">
            <h2 id={`${id}-heading`} className={`font-mono text-[13px] font-normal text-faint md:w-[180px] md:shrink-0 ${labelOffset}`}>
                {label}
            </h2>
            <div className={`min-w-0 flex-1 ${className}`}>{children}</div>
        </div>
    </section>
);

export default Section;
