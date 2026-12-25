import Reveal from './Reveal.jsx'

/** Section with a centred heading: small lime label, title and optional intro. */
export default function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    // tabIndex -1 lets nav links move keyboard focus into the section.
    <section id={id} tabIndex={-1} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="chip">{eyebrow}</span>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-[1.1]">{title}</h2>
          {intro && <p className="mt-4 text-base text-soft sm:text-lg">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
