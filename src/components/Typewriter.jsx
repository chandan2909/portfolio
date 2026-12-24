import React, { useEffect, useState } from 'react';

const TYPE_MS = 65;
const DELETE_MS = 30;
const HOLD_MS = 3500;
const PAUSE_MS = 900;

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Types each line in turn, holds, deletes them last line first, then starts again.
// Screen readers get the full text once; the moving copy is hidden from them.
const Typewriter = ({ lines, className = '' }) => {
    const [still] = useState(prefersReducedMotion);
    const [shown, setShown] = useState(() => (still ? lines.map((line) => line.length) : lines.map(() => 0)));

    useEffect(() => {
        if (still) return undefined;
        let timer;
        let counts = lines.map(() => 0);
        let line = 0;
        let deleting = false;

        const step = () => {
            let delay = deleting ? DELETE_MS : TYPE_MS;
            if (!deleting) {
                if (counts[line] < lines[line].length) counts[line] += 1;
                else if (line < lines.length - 1) line += 1;
                else { deleting = true; delay = HOLD_MS; }
            } else if (counts[line] > 0) {
                counts[line] -= 1;
            } else if (line > 0) {
                line -= 1;
            } else {
                deleting = false;
                delay = PAUSE_MS;
            }
            counts = [...counts];
            setShown(counts);
            timer = setTimeout(step, delay);
        };
        timer = setTimeout(step, 400);
        return () => clearTimeout(timer);
    }, [lines, still]);

    // The caret sits on the last line that has text, or the first line when both are empty
    const caretLine = still ? -1 : Math.max(0, shown.reduce((last, count, i) => (count > 0 ? i : last), 0));

    return (
        <p className={className}>
            <span className="sr-only">{lines.join('. ')}</span>
            {lines.map((text, i) => (
                <span key={text} aria-hidden="true" className="block min-h-[1lh] whitespace-nowrap">
                    {text.slice(0, shown[i])}
                    {i === caretLine && <span className="typewriter-caret" />}
                </span>
            ))}
        </p>
    );
};

export default Typewriter;
