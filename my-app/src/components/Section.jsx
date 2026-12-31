import { useReveal } from '../hooks/useReveal';
import Glitch from './Glitch';

function Section({ id, eyebrow, title, children }) {
    const [ref, shown] = useReveal();

    return (
        <section
            id={id}
            className={'section reveal' + (shown ? ' reveal--shown' : '')}
            ref={ref}
        >

            <div className="container">

                <Glitch
                    as="p"
                    mode="on-reveal"
                    active={shown}
                    className="section__eyebrow"
                >
                    {eyebrow}
                </Glitch>

                <Glitch
                    as="h2"
                    mode="on-reveal"
                    active={shown}
                    className="section__title"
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
