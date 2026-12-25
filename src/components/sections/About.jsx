import { about } from '../../data/content.js'
import Panel from '../ui/Panel.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={about.title}>
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Panel title="about.md" className="h-full" bodyClassName="p-6 sm:p-8">
            <div className="space-y-5 text-lg leading-relaxed text-muted sm:text-xl">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Panel>
        </Reveal>

        <Reveal delay={0.08}>
          <Panel title="profile" className="h-full">
            <dl className="divide-y divide-line">
              {about.facts.map((fact) => (
                <div key={fact.label} className="px-5 py-3.5">
                  <dt className="label">{fact.label}</dt>
                  <dd className="mt-1 text-[0.95rem] leading-6 font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </Reveal>
      </div>
    </Section>
  )
}
