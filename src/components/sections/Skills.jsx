import { BarChart3, BookOpen, BrainCircuit, Code2, Database } from 'lucide-react'
import { skills } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

const ICONS = { chart: BarChart3, brain: BrainCircuit, code: Code2, database: Database }

export default function Skills() {
  const { coursework } = skills
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I use to go from data to decisions"
      intro="From cleaning and modelling raw data to the dashboards and apps people use to act on it."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.groups.map((group, i) => {
          const Icon = ICONS[group.icon] ?? Code2
          return (
            <Reveal key={group.title} delay={i * 0.06}>
              <div className="card card-hover flex h-full flex-col p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent text-on-accent">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{group.title}</h3>
                <p className="text-sm font-semibold text-mute">{group.items.length} tools</p>
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="chip-plain">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-5 flex flex-col gap-4 rounded-3xl border-2 border-dashed border-accent/60 bg-accent-tint p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-white text-accent-ink">
            <BookOpen size={19} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-bold">{coursework.title}</h3>
            <p className="text-sm text-soft">{coursework.note}</p>
          </div>
        </div>
        <ul role="list" className="flex flex-wrap gap-2" aria-label={coursework.title}>
          {coursework.items.map((item) => (
            <li key={item} className="chip-plain">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
