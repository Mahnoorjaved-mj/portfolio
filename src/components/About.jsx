import { about } from '../data/content.js'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={about.title}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="card divide-y divide-line">
            {about.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-4 px-5 py-4 sm:px-6">
                <dt className="font-mono text-xs leading-6 tracking-wide text-muted uppercase">{f.label}</dt>
                <dd className="text-[0.95rem] leading-6 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
