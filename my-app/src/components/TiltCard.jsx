// Interactive 3D tilt-on-hover photo card (vanilla JS, no library).
// On pointer move over the card it tilts toward the cursor via
// perspective + rotateX/rotateY, with a subtle inner parallax shift.
// rAF-throttled; listeners cleaned up on unmount; disabled for
// touch/coarse pointers and under prefers-reduced-motion.

import { useEffect, useRef } from 'react';

// TWEAK: max tilt in degrees and inner parallax shift in px.
const MAX_TILT = 8;
const PARALLAX = 10;

const canTilt = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function TiltCard({ src, alt }) {
    const cardRef = useRef(null);
    const innerRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;
        const inner = innerRef.current;
        if (!card || !inner || !canTilt()) {
            return undefined;
        }

        let raf = null;
        let pending = null;

        const apply = () => {
            raf = null;
            if (!pending) {
                return;
            }
            const { rx, ry, px, py } = pending;
            card.style.transform =
                `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
            inner.style.transform = `translate(${px}px, ${py}px)`;
        };

        const onMove = (e) => {
            const rect = card.getBoundingClientRect();
            // -0.5..0.5 relative to the card centre.
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            pending = {
                ry: nx * MAX_TILT * 2, // left/right -> rotateY
                rx: -ny * MAX_TILT * 2, // up/down -> rotateX (inverted)
                px: nx * PARALLAX,
                py: ny * PARALLAX
            };
            if (raf === null) {
                raf = window.requestAnimationFrame(apply);
            }
        };

        const reset = () => {
            pending = null;
            if (raf !== null) {
                window.cancelAnimationFrame(raf);
                raf = null;
            }
            card.style.transform =
                'perspective(1000px) rotateX(0deg) rotateY(0deg)';
            inner.style.transform = 'translate(0, 0)';
        };

        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', reset);

        return () => {
            card.removeEventListener('pointermove', onMove);
            card.removeEventListener('pointerleave', reset);
            if (raf !== null) {
                window.cancelAnimationFrame(raf);
            }
        };
    }, []);

    return (
        <div className="tilt-card" ref={cardRef}>
            <div className="tilt-card__inner" ref={innerRef}>
                <img src={src} alt={alt} />
            </div>
        </div>
    );
}

export default TiltCard;
