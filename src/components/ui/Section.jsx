import Reveal from './Reveal.jsx'

/** Shared section wrapper: anchor target, eyebrow, heading and optional intro. */
export default function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    // tabIndex -1 lets nav links move keyboard focus into the section.
    <section id={id} tabIndex={-1} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 eyebrow">
            <span aria-hidden="true" className="h-px w-8 bg-accent" />
            {eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
        </Reveal>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}
