import { Award, BadgeCheck, ExternalLink as ExternalLinkIcon, GraduationCap } from 'lucide-react'
import { awards, certifications, education } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'
import Panel from '../ui/Panel.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

function IconBadge({ icon: Icon }) {
  return (
    <span className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
      <Icon size={20} aria-hidden="true" />
    </span>
  )
}

export default function Credentials() {
  return (
    <Section id="credentials" index="04" eyebrow="Credentials" title="Certifications & education">
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal>
          <Panel title="certification" className="h-full" bodyClassName="flex h-full flex-col p-5 sm:p-6">
            <IconBadge icon={BadgeCheck} />
            {certifications.map((cert) => (
              <div key={cert.title} className="mt-4 flex flex-1 flex-col">
                <h3 className="text-xl font-semibold tracking-tight">{cert.title}</h3>
                <p className="mt-1 text-muted">{cert.issuer}</p>
                <p className="mt-2 label">{cert.date}</p>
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
          </Panel>
        </Reveal>

        <Reveal delay={0.05}>
          <Panel title="education" className="h-full" bodyClassName="p-5 sm:p-6">
            <IconBadge icon={GraduationCap} />
            {education.map((entry) => (
              <div key={entry.degree} className="mt-4">
                <h3 className="text-xl font-semibold tracking-tight">{entry.degree}</h3>
                <p className="mt-1 text-muted">{entry.school}</p>
                <p className="mt-2 label">{entry.dates}</p>
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {entry.details.map((detail) => (
                    <li key={detail} className="tag">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Panel>
        </Reveal>

        <Reveal delay={0.1}>
          <Panel title="award" className="h-full" bodyClassName="p-5 sm:p-6">
            <IconBadge icon={Award} />
            {awards.map((award) => (
              <div key={award.title} className="mt-4">
                <h3 className="text-xl font-semibold tracking-tight">{award.title}</h3>
                <p className="mt-2 label">{award.date}</p>
              </div>
            ))}
          </Panel>
        </Reveal>
      </div>
    </Section>
  )
}
