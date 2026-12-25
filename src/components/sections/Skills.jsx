import { skills } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

export default function Skills() {
  const { coursework } = skills
  return (
    <Section
      id="skills"
      title="Tools I use to go from data to decisions"
      intro="From cleaning and modelling raw data to the dashboards and apps people use to act on it."
    >
      <div className="tiles">
        {skills.groups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.06}>
            <div className="tile" style={{ '--c': group.color }}>
              <div className="tile-top">
                <span className="dot" aria-hidden="true" />
                <span className="n">{group.items.length} tools</span>
              </div>
              <h3>{group.title}</h3>
              <ul role="list" className="mt-1 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="tool">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-3.5 flex flex-col gap-4 rounded-[18px] border border-dashed border-line p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-bold tracking-tight">{coursework.title}</h3>
          <p className="mt-1 text-[15px] text-soft">{coursework.note}</p>
        </div>
        <ul role="list" className="flex flex-wrap gap-2" aria-label={coursework.title}>
          {coursework.items.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
