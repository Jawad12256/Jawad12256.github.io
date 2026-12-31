import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import Glitch from './Glitch';

function Section({ id, eyebrow, title, children }) {
    const [ref, shown] = useReveal();

    // Stable per-section random offsets so the periodic title/eyebrow
    // glitches don't all fire in lockstep across sections.
    const delays = useRef({
        title: `${-(Math.random() * 6).toFixed(2)}s`,
        eyebrow: `${-(Math.random() * 6).toFixed(2)}s`
    });

    return (
        <section
            id={id}
            className={'section reveal' + (shown ? ' reveal--shown' : '')}
            ref={ref}
        >

            <div className="container">

                <Glitch
                    as="p"
                    mode="periodic"
                    className="section__eyebrow glitch--mini"
                    style={{ '--glitch-delay': delays.current.eyebrow }}
                >
                    {eyebrow}
                </Glitch>

                <Glitch
                    as="h2"
                    mode="periodic"
                    className="section__title"
                    style={{ '--glitch-delay': delays.current.title }}
                >
                    {title}
                </Glitch>

                <div className="section__content">
                    {children}
                </div>

            </div>

        </section>
    );
}

export default Section;
