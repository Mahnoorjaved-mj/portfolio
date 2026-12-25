import { Award, Building2, GraduationCap, MapPin, Target } from 'lucide-react'
import { about, profile } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

const ICONS = { 'Based in': MapPin, Studying: GraduationCap, University: Building2, CGPA: Target, Award }

export default function About() {
  return (
    <Section id="about" eyebrow="About" title={about.title} intro={profile.subheadline} className="band">
      <div className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <Reveal className="card p-7 sm:p-10">
          <div className="border-l-4 border-accent pl-6">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-soft sm:text-xl sm:leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="card divide-y divide-line px-6 py-2">
            {about.facts.map((fact) => {
              const Icon = ICONS[fact.label] ?? Target
              return (
                // dt and dd stay direct children of the group (valid definition list); the icon sits inside the dt.
                <div key={fact.label} className="relative py-4 pl-14">
                  <dt className="text-sm font-semibold text-mute">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 left-0 grid size-10 place-items-center rounded-2xl bg-accent-soft text-accent-ink"
                    >
                      <Icon size={19} />
                    </span>
                    {fact.label}
                  </dt>
                  <dd className="font-bold">{fact.value}</dd>
                </div>
              )
            })}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
