// Reusable CSS-first glitch wrapper. Renders its text with two
// pseudo-element copies (::before/::after) driven from data-text, which
// the CSS offsets with clip-path + transform + coloured text-shadow to
// produce the slice/tear effect. No layout shift (pseudo-elements are
// absolutely positioned within the element box).
//
// Intensity/cadence are tuned via CSS variables in components.css
// (.glitch { --glitch-* }). Everything is gated off under
// prefers-reduced-motion.
//
// Modes:
//   mode="periodic"  -> bursts on an infrequent, randomised loop.
//   mode="on-reveal" -> one burst when `active` flips true (wire to the
//                       section reveal observer).
//
// `children` must be a plain string so it can mirror into data-text.

function Glitch({
    children,
    as: Tag = 'span',
    mode = 'periodic',
    active = false,
    className = '',
    style,
    ...rest
}) {
    const text = typeof children === 'string' ? children : '';

    const classes = [
        'glitch',
        mode === 'periodic' ? 'glitch--periodic' : 'glitch--on-reveal',
        mode === 'on-reveal' && active ? 'glitch--burst' : '',
        className
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Tag
            className={classes}
            data-text={text}
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
}

export default Glitch;
