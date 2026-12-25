import { ArrowUpRight } from 'lucide-react'
import { awards, certifications, education } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function Credentials() {
  return (
    <Section
      id="credentials"
      title="Certifications & education"
      intro="Final-year Computer Science, with a Microsoft certification in Power BI data modelling."
      className="sec-panel"
    >
      <div className="ways">
        {certifications.map((cert) => (
          <Reveal key={cert.title}>
            <article>
              <p className="lab">Certification · {cert.date}</p>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              {cert.verifyUrl && (
                <div className="mt-auto pt-6">
                  <ExternalLink href={cert.verifyUrl} className="btn line sm">
                    Verify certificate
                    <ArrowUpRight size={16} aria-hidden="true" className="nudge" />
                  </ExternalLink>
                </div>
              )}
            </article>
          </Reveal>
        ))}
        {education.map((entry) => (
          <Reveal key={entry.degree} delay={0.06}>
            <article>
              <p className="lab">Education · {entry.dates}</p>
              <h3>{entry.degree}</h3>
              <p>{entry.school}</p>
              <ul role="list" className="mt-4 flex flex-wrap gap-2">
                {entry.details.map((detail) => (
                  <li key={detail} className="chip">
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
        {awards.map((award) => (
          <Reveal key={award.title} delay={0.12}>
            <article>
              <p className="lab">Award · {award.date}</p>
              <h3>{award.title}</h3>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
