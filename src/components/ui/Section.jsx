import Reveal from './Reveal.jsx'

/** Shared section wrapper: anchor target, numbered eyebrow and heading. */
export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  return (
    // tabIndex -1 lets nav links move keyboard focus into the section.
    <section id={id} tabIndex={-1} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">
            <span aria-hidden="true">{index} / </span>
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </Reveal>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}
