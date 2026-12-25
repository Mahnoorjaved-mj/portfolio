import Reveal from './Reveal.jsx'

/** Section with the reference header layout: title on the left, short description on the right. */
export default function Section({ id, title, intro, children, className = '' }) {
  return (
    // tabIndex -1 lets nav links move keyboard focus into the section.
    <section id={id} tabIndex={-1} className={`sec ${className}`}>
      <div className="wrap">
        <Reveal className="sh">
          <h2 className="h">{title}</h2>
          {intro && <p>{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
