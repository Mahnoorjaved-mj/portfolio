import { about, profile } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function About() {
  return (
    <Section id="about" title={about.title} intro={profile.subheadline} className="sec-panel">
      <Reveal>
        <dl className="facts">
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}
