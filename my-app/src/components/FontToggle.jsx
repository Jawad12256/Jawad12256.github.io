// TEMPORARY dev-only control for the A/B heading-font decision.
// Flips html[data-font] between "a" (JetBrains Mono everywhere) and
// "b" (Chakra Petch display face for headings). Choice persists in
// localStorage so refreshes keep it while comparing.
//
// REMOVE ENTIRELY once the owner picks (Spec task T7): delete this file,
// its CSS block in components.css, and the mount in AppShell.jsx.

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'font-ab';
const DEFAULT = 'b'; // start on Option B (Chakra Petch) so it's visible

function applyFont(value) {
    document.documentElement.setAttribute('data-font', value);
}

function FontToggle() {
    const [font, setFont] = useState(() => {
        if (typeof window === 'undefined') {
            return DEFAULT;
        }
        return window.localStorage.getItem(STORAGE_KEY) || DEFAULT;
    });

    useEffect(() => {
        applyFont(font);
        try {
            window.localStorage.setItem(STORAGE_KEY, font);
        } catch (e) {
            /* ignore storage failures (private mode etc.) */
        }
    }, [font]);

    return (
        <div className="font-toggle" role="group" aria-label="Heading font A/B (dev toggle)">
            <span className="font-toggle__label">FONT · dev</span>
            <button
                type="button"
                className={
                    'font-toggle__btn' +
                    (font === 'a' ? ' font-toggle__btn--on' : '')
                }
                onClick={() => setFont('a')}
            >
                A · Mono
            </button>
            <button
                type="button"
                className={
                    'font-toggle__btn' +
                    (font === 'b' ? ' font-toggle__btn--on' : '')
                }
                onClick={() => setFont('b')}
            >
                B · Chakra
            </button>
        </div>
    );
}

export default FontToggle;
