import { about } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function About() {
  return (
    <Section id="about" eyebrow="About" title={about.title} className="bg-surface-2">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="panel divide-y divide-line">
            {about.facts.map((fact) => (
              <div key={fact.label} className="px-5 py-4 sm:px-6">
                <dt className="label">{fact.label}</dt>
                <dd className="mt-1 text-[0.95rem] leading-6 font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
