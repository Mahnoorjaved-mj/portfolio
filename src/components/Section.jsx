import Reveal from './Reveal.jsx'

/** Shared section wrapper: anchor target, numbered eyebrow and heading. */
export default function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  const headingId = `${id}-title`
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={headingId}
      className={`scroll-mt-20 py-20 sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">
            <span aria-hidden="true">{index} / </span>
            {eyebrow}
          </p>
          <h2 id={headingId} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </Reveal>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}
