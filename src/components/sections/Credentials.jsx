import { ArrowUpRight, Award, BadgeCheck, GraduationCap } from 'lucide-react'
import { awards, certifications, education } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

// Chronological timeline: degree, award, certification.
const items = [
  ...education.map((e) => ({
    key: e.degree,
    icon: GraduationCap,
    when: e.dates,
    title: e.degree,
    sub: e.school,
    details: e.details,
  })),
  ...awards.map((a) => ({ key: a.title, icon: Award, when: a.date, title: a.title })),
  ...certifications.map((c) => ({
    key: c.title,
    icon: BadgeCheck,
    when: c.date,
    title: c.title,
    sub: c.issuer,
    verifyUrl: c.verifyUrl,
  })),
]

export default function Credentials() {
  return (
    <Section
      id="credentials"
      eyebrow="Credentials"
      title="Education & certifications"
      intro="Final-year Computer Science, recognised for academic excellence, and Microsoft certified in Power BI data modelling."
    >
      <ol className="relative mx-auto max-w-3xl border-l-2 border-accent/60 pl-8 sm:pl-12">
        {items.map((item, i) => {
          const Icon = item.icon
          return (
            <li key={item.key} className={`relative ${i < items.length - 1 ? 'pb-10' : ''}`}>
              <span
                aria-hidden="true"
                className="absolute top-5 -left-[53px] grid size-10 place-items-center rounded-full border-4 border-white bg-accent text-on-accent shadow-[var(--shadow-card)] sm:-left-[69px]"
              >
                <Icon size={17} />
              </span>
              <Reveal delay={i * 0.06} className="card card-hover p-6">
                <p className="text-sm font-bold text-accent-ink">{item.when}</p>
                <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
                {item.sub && <p className="mt-1 text-soft">{item.sub}</p>}
                {item.details && (
                  <ul role="list" className="mt-4 flex flex-wrap gap-2">
                    {item.details.map((detail) => (
                      <li key={detail} className="chip">
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
                {item.verifyUrl && (
                  <ExternalLink href={item.verifyUrl} className="btn btn-outline btn-sm mt-5">
                    Verify certificate
                    <ArrowUpRight size={16} aria-hidden="true" className="nudge" />
                  </ExternalLink>
                )}
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
