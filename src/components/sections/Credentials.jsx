import { Award, BadgeCheck, ExternalLink as ExternalLinkIcon, GraduationCap } from 'lucide-react'
import { awards, certifications, education } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

function CardLabel({ icon: Icon, children }) {
  return (
    <p className="flex items-center gap-2 eyebrow">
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
        <Reveal className="flex flex-col card p-6">
          <CardLabel icon={BadgeCheck}>Certification</CardLabel>
          {certifications.map((cert) => (
            <div key={cert.title} className="mt-4 flex flex-1 flex-col">
              <h3 className="text-xl font-semibold tracking-tight">{cert.title}</h3>
              <p className="mt-1 text-muted">{cert.issuer}</p>
              <p className="mt-1 font-mono text-xs text-muted">{cert.date}</p>
              {cert.verifyUrl && (
                <div className="mt-auto pt-6">
                  <ExternalLink href={cert.verifyUrl} className="btn-secondary btn-sm">
                    <ExternalLinkIcon size={16} aria-hidden="true" />
                    Verify certificate
                  </ExternalLink>
                </div>
              )}
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.05} className="card p-6">
          <CardLabel icon={GraduationCap}>Education</CardLabel>
          {education.map((entry) => (
            <div key={entry.degree} className="mt-4">
              <h3 className="text-xl font-semibold tracking-tight">{entry.degree}</h3>
              <p className="mt-1 text-muted">{entry.school}</p>
              <p className="mt-1 font-mono text-xs text-muted">{entry.dates}</p>
              <ul role="list" className="mt-4 flex flex-wrap gap-2">
                {entry.details.map((detail) => (
                  <li key={detail} className="tag">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="card p-6">
          <CardLabel icon={Award}>Award</CardLabel>
          {awards.map((award) => (
            <div key={award.title} className="mt-4">
              <h3 className="text-xl font-semibold tracking-tight">{award.title}</h3>
              <p className="mt-1 font-mono text-xs text-muted">{award.date}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
