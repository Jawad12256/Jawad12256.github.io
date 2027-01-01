// Kinetic "slot" text for the hero headline. Cycles:
//   name (emerald, glowing) held 3.5s
//   -> each role (white) held 0.7s, rolling up vertically
//   -> back to name, and repeat.
// Line height is fixed by the parent so the layout never jumps.
//
// Reduced motion: shows the static name only (no cycling), honouring
// prefers-reduced-motion.

import { useEffect, useRef, useState } from 'react';

const NAME_HOLD_MS = 3500;
const ROLE_HOLD_MS = 700;

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Build the cycle: [name, ...roles, (loops back to name)].
// index 0 is always the glowing name.
function KineticName({ name, roles }) {
    const sequence = [name, ...roles];
    const [index, setIndex] = useState(0);
    const timer = useRef(null);
    const reduced = useRef(false);

    useEffect(() => {
        reduced.current = prefersReducedMotion();
        if (reduced.current) {
            return undefined;
        }

        const tick = () => {
            setIndex((prev) => {
                const next = (prev + 1) % sequence.length;
                return next;
            });
        };

        // Schedule the next change based on where we currently are:
        // the name slot (index 0) holds longer than role slots.
        const scheduleFrom = (current) => {
            const delay = current === 0 ? NAME_HOLD_MS : ROLE_HOLD_MS;
            timer.current = setTimeout(() => {
                tick();
            }, delay);
        };

        scheduleFrom(index);
        return () => {
            if (timer.current) {
                clearTimeout(timer.current);
            }
        };
        // Re-run whenever index changes so each slot gets its own hold.
    }, [index, sequence.length]);

    const isName = index === 0;
    const text = sequence[index];

    // Reduced motion: render the plain glowing name, no animation.
    if (prefersReducedMotion()) {
        return <span className="kinetic kinetic--name">{name}</span>;
    }

    return (
        <span className="kinetic" aria-label={name}>
            {/* key forces a remount per slot so the roll-up animation
                re-triggers on every change. */}
            <span
                key={index}
                className={
                    'kinetic__slot' +
                    (isName ? ' kinetic__slot--name' : ' kinetic__slot--role')
                }
            >
                {text}
            </span>
        </span>
    );
}

export default KineticName;
