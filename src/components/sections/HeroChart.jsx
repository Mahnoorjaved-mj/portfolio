import { m } from 'framer-motion'

// Decorative "actual vs forecast" chart. Purely illustrative: no real data or numbers.
const actual = [
  [20, 222],
  [48, 210],
  [76, 214],
  [104, 196],
  [132, 200],
  [160, 182],
  [188, 118],
  [216, 176],
  [244, 160],
  [272, 150],
  [300, 136],
]
const forecast = [
  [300, 136],
  [340, 124],
  [380, 116],
  [420, 102],
  [460, 92],
]
const band = [
  [300, 136],
  [340, 112],
  [380, 96],
  [420, 74],
  [460, 56],
  [460, 128],
  [420, 130],
  [380, 136],
  [340, 136],
  [300, 136],
]
const bars = [34, 28, 40, 30, 46, 38, 52, 44, 50, 58, 54]

const toPath = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')

// Same props on server and client (no hydration mismatch); reduced-motion users get
// the final state through the data-motion-* rules in styles/index.css.
const draw = {
  'data-motion-draw': '',
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { duration: 1.4, ease: 'easeInOut' },
}
const fade = (delay) => ({
  'data-motion-fade': '',
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, delay },
})

export default function HeroChart() {
  return (
    <div
      className="relative overflow-hidden card p-4 shadow-[0_24px_60px_-32px] shadow-accent/50 sm:p-6"
      aria-hidden="true"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </div>
        <div className="flex items-center gap-4 font-mono text-[0.6875rem] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded bg-accent" /> actual
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0 w-4 border-t-2 border-dashed border-accent" /> forecast
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full border-2 border-accent" /> anomaly
          </span>
        </div>
      </div>

      <svg viewBox="0 0 480 300" className="mt-4 block h-auto w-full">
        <defs>
          <linearGradient id="hc-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[60, 120, 180, 240].map((y) => (
          <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="var(--color-line)" strokeWidth="1" />
        ))}

        {bars.map((h, i) => (
          <rect
            key={i}
            x={actual[i][0] - 7}
            y={290 - h}
            width="14"
            height={h}
            rx="3"
            fill="var(--color-chart-2)"
            opacity="0.35"
          />
        ))}

        <m.path d={`${toPath(actual)} L300 290 L20 290 Z`} fill="url(#hc-area)" {...fade(0.6)} />
        <m.path d={`${toPath(band)} Z`} fill="var(--color-accent)" fillOpacity="0.14" {...fade(1.2)} />

        <line
          x1="300"
          x2="300"
          y1="20"
          y2="290"
          stroke="var(--color-muted)"
          strokeDasharray="3 5"
          strokeWidth="1"
        />

        <m.path
          d={toPath(actual)}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...draw}
        />
        <m.path
          d={toPath(forecast)}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="3"
          strokeDasharray="7 7"
          strokeLinecap="round"
          {...fade(1.3)}
        />

        <m.g {...fade(1)}>
          <circle
            cx="188"
            cy="118"
            r="12"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            opacity="0.5"
          />
          <circle
            cx="188"
            cy="118"
            r="5"
            fill="var(--color-surface)"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
          />
        </m.g>
        <circle cx="300" cy="136" r="5" fill="var(--color-accent)" />
      </svg>
    </div>
  )
}
