import { Award, BadgeCheck, ExternalLink as ExternalLinkIcon, GraduationCap } from 'lucide-react'
import { awards, certifications, education } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

function CardHeader({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
        <Icon size={20} aria-hidden="true" />
      </span>
      <span className="label">{label}</span>
    </div>
  )
}

export default function Credentials() {
  return (
    <Section
      id="credentials"
      eyebrow="Credentials"
      title="Certifications & education"
      className="bg-surface-2"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal>
          <div className="panel flex h-full lift flex-col p-6">
            <CardHeader icon={BadgeCheck} label="Certification" />
            {certifications.map((cert) => (
              <div key={cert.title} className="mt-5 flex flex-1 flex-col">
                <h3 className="text-xl font-semibold tracking-tight">{cert.title}</h3>
                <p className="mt-1 text-muted">{cert.issuer}</p>
                <p className="mt-1 text-sm text-muted">{cert.date}</p>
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
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="panel h-full lift p-6">
            <CardHeader icon={GraduationCap} label="Education" />
            {education.map((entry) => (
              <div key={entry.degree} className="mt-5">
                <h3 className="text-xl font-semibold tracking-tight">{entry.degree}</h3>
                <p className="mt-1 text-muted">{entry.school}</p>
                <p className="mt-1 text-sm text-muted">{entry.dates}</p>
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {entry.details.map((detail) => (
                    <li key={detail} className="tag">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="panel h-full lift p-6">
            <CardHeader icon={Award} label="Award" />
            {awards.map((award) => (
              <div key={award.title} className="mt-5">
                <h3 className="text-xl font-semibold tracking-tight">{award.title}</h3>
                <p className="mt-1 text-sm text-muted">{award.date}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
