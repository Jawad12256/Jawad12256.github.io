// Brief, non-blocking startup animation. A mint "wireframe boot" overlay
// that draws in, flashes the wordmark, and fades out (~1.1s). Content is
// always rendered underneath and never gated by this overlay.
//
// Behaviour:
//   - Plays once per browser session (sessionStorage flag).
//   - Dismissible by any key / click / scroll / touch.
//   - prefers-reduced-motion: renders nothing (early return).
//   - After the first frame the overlay is pointer-events:none so it
//     never blocks interaction while fading.
//
// Isolated & removable: delete this file, its CSS block in
// components.css, and the <Intro /> mount in AppShell.jsx.

import { useEffect, useState } from 'react';

const SESSION_KEY = 'intro-played';
const DURATION_MS = 1100;

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Intro() {
    // Decide synchronously on first render so we never flash the overlay
    // for returning-in-session or reduced-motion visitors.
    const [active, setActive] = useState(() => {
        if (typeof window === 'undefined') {
            return false;
        }
        if (prefersReducedMotion()) {
            return false;
        }
        try {
            if (window.sessionStorage.getItem(SESSION_KEY)) {
                return false;
            }
        } catch (e) {
            /* ignore storage access failures */
        }
        return true;
    });

    useEffect(() => {
        if (!active) {
            return undefined;
        }

        try {
            window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch (e) {
            /* ignore */
        }

        const dismiss = () => setActive(false);

        const timer = setTimeout(dismiss, DURATION_MS);
        const opts = { once: true, passive: true };
        window.addEventListener('keydown', dismiss, opts);
        window.addEventListener('pointerdown', dismiss, opts);
        window.addEventListener('wheel', dismiss, opts);
        window.addEventListener('touchstart', dismiss, opts);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('keydown', dismiss);
            window.removeEventListener('pointerdown', dismiss);
            window.removeEventListener('wheel', dismiss);
            window.removeEventListener('touchstart', dismiss);
        };
    }, [active]);

    if (!active) {
        return null;
    }

    return (
        <div className="intro" aria-hidden="true">
            <div className="intro__scan" />
            <div className="intro__wordmark">
                JAWAD<span>.</span>
            </div>
        </div>
    );
}

export default Intro;
