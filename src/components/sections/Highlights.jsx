import { highlights } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'

// Decorative mini bars per tile (shape only, no data meaning).
const SPARKS = [
  [3, 5, 4, 7, 9],
  [4, 6, 5, 8, 7],
  [6, 5, 7, 6, 8],
  [2, 4, 6, 7, 9],
]

function Spark({ values }) {
  const max = Math.max(...values)
  return (
    <svg viewBox="0 0 40 24" className="h-6 w-10" aria-hidden="true">
      {values.map((v, i) => {
        const h = (v / max) * 22
        return (
          <rect
            key={i}
            x={i * 8 + 1}
            y={24 - h}
            width="5"
            height={h}
            rx="1.5"
            fill="var(--color-accent)"
            opacity={0.2 + (i / values.length) * 0.8}
          />
        )
      })}
    </svg>
  )
}

/** KPI strip under the hero. Values come from content.js and must be real. */
export default function Highlights() {
  return (
    <ul role="list" className="mt-14 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-4" aria-label="Highlights">
      {highlights.map((item, i) => (
        <Reveal as="li" key={item.label} delay={0.1 + i * 0.08}>
          <div className="panel flex h-full lift flex-col p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="label">{item.label}</span>
              <Spark values={SPARKS[i % SPARKS.length]} />
            </div>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1 text-sm text-muted">{item.caption}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  )
}
