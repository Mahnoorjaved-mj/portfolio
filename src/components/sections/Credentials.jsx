import { Award, BadgeCheck, ExternalLink, GraduationCap } from 'lucide-react'
import { awards, certifications, education } from '../data/content.js'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

function CardHeading({ icon: Icon, children }) {
  return (
    <p className="eyebrow flex items-center gap-2">
      <Icon size={16} aria-hidden="true" />
      {children}
    </p>
  )
}

export default function Credentials() {
  return (
    <Section
      id="credentials"
      index="04"
      eyebrow="Credentials"
      title="Certifications & education"
      className="border-y border-line bg-surface-2/50"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="card flex flex-col p-6">
          <CardHeading icon={BadgeCheck}>Certification</CardHeading>
          {certifications.map((c) => (
            <div key={c.title} className="mt-4 flex flex-1 flex-col">
              <h3 className="text-xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-1 text-muted">{c.issuer}</p>
              <p className="mt-1 font-mono text-xs text-muted">{c.date}</p>
              {c.verifyUrl && (
                <div className="mt-auto pt-6">
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm">
                    <ExternalLink size={16} aria-hidden="true" />
                    Verify certificate
                    <span className="sr-only"> (opens Coursera in a new tab)</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.05} className="card p-6">
          <CardHeading icon={GraduationCap}>Education</CardHeading>
          {education.map((e) => (
            <div key={e.degree} className="mt-4">
              <h3 className="text-xl font-semibold tracking-tight">{e.degree}</h3>
              <p className="mt-1 text-muted">{e.school}</p>
              <p className="mt-1 font-mono text-xs text-muted">{e.dates}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {e.details.map((d) => (
                  <li key={d} className="tag">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="card p-6">
          <CardHeading icon={Award}>Award</CardHeading>
          {awards.map((a) => (
            <div key={a.title} className="mt-4">
              <h3 className="text-xl font-semibold tracking-tight">{a.title}</h3>
              <p className="mt-1 font-mono text-xs text-muted">{a.date}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
