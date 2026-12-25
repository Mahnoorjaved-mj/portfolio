import { BarChart3, BookOpen, BrainCircuit, Code2, Database } from 'lucide-react'
import { skills } from '../../data/content.js'
import Panel from '../ui/Panel.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

const ICONS = { chart: BarChart3, brain: BrainCircuit, code: Code2, database: Database }

export default function Skills() {
  const { coursework } = skills
  return (
    <Section id="skills" index="02" eyebrow="Skills" title="Tools I use to go from data to decisions">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.groups.map((group, i) => {
          const Icon = ICONS[group.icon] ?? Code2
          return (
            <Reveal key={group.title} delay={i * 0.05}>
              <Panel className="h-full" bodyClassName="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-3 text-lg font-semibold">
                    <span className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    {group.title}
                  </h3>
                  <span className="label">{group.items.length} tools</span>
                </div>
                <ul role="list" className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </Panel>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-4 rounded-2xl border border-dashed border-line p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-base font-semibold">
              <BookOpen size={18} aria-hidden="true" className="text-muted" />
              {coursework.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{coursework.note}</p>
          </div>
          <ul role="list" className="flex flex-wrap gap-2" aria-label={coursework.title}>
            {coursework.items.map((item) => (
              <li key={item} className="tag bg-transparent text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
