import { m } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { contact, highlights, profile, projects } from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import ProjectVisual from '../ui/ProjectVisual.jsx'

const stockSense = projects.find((p) => p.name === 'StockSense')
const stat = (label) => highlights.find((h) => h.label === label)

// Bento tiles rise in one after another. Same markup on server and client;
// reduced-motion users get the final state from the data-motion-fade rule.
const rise = (delay) => ({
  'data-motion-fade': '',
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

const iconLink =
  'inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink no-underline transition-colors hover:border-accent hover:bg-accent-soft'

/** Small decorative forecast chart: actual line, dashed forecast and a confidence band. */
function MiniChart() {
  const actual = 'M4 70 L24 62 L44 66 L64 50 L84 54 L104 36 L124 42'
  const forecast = 'M124 42 L144 34 L164 26'
  return (
    <svg viewBox="0 0 168 84" className="mt-3 h-auto w-full" aria-hidden="true">
      {[20, 42, 64].map((y) => (
        <line key={y} x1="0" x2="168" y1={y} y2={y} stroke="var(--color-line)" />
      ))}
      <path d="M124 42 L144 26 L164 14 L164 40 L144 44 Z" fill="var(--color-accent)" opacity="0.3" />
      <m.path
        d={actual}
        fill="none"
        stroke="var(--color-accent-ink)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        data-motion-draw=""
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay: 0.4, ease: 'easeInOut' }}
      />
      <path
        d={forecast}
        fill="none"
        stroke="var(--color-accent-ink)"
        strokeWidth="3"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <circle
        cx="124"
        cy="42"
        r="4.5"
        fill="var(--color-accent)"
        stroke="var(--color-accent-ink)"
        strokeWidth="2"
      />
    </svg>
  )
}

function Bento() {
  const lstm = stat('LSTM models')
  const platforms = stat('Platforms')
  const cert = stat('Certified')
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Real project screenshot */}
      <m.figure className="card col-span-2 p-3" {...rise(0)}>
        <ProjectVisual project={stockSense} eager sizes="(max-width: 1024px) 92vw, 520px" />
        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1">
          <span className="font-bold">{stockSense.name}</span>
          <span className="chip">{stockSense.tagline}</span>
        </figcaption>
      </m.figure>

      {lstm && (
        <m.div
          className="rounded-3xl bg-accent p-5 text-on-accent shadow-[var(--shadow-card)]"
          {...rise(0.1)}
        >
          <p className="text-4xl font-extrabold tracking-tight">{lstm.value}</p>
          <p className="mt-1 text-sm font-semibold">{lstm.caption}</p>
        </m.div>
      )}

      <m.div className="card p-5" {...rise(0.18)}>
        <p className="text-sm font-bold">Forecasting</p>
        <MiniChart />
      </m.div>

      {platforms && (
        <m.div className="card p-5" {...rise(0.26)}>
          <p className="text-4xl font-extrabold tracking-tight">{platforms.value}</p>
          <p className="mt-1 text-sm font-semibold text-soft">{platforms.caption}</p>
        </m.div>
      )}

      {cert && (
        <m.div className="rounded-3xl bg-ink p-5 text-white shadow-[var(--shadow-card)]" {...rise(0.34)}>
          <p className="text-2xl font-extrabold tracking-tight text-accent sm:text-3xl">{cert.value}</p>
          <p className="mt-1 text-sm font-semibold text-white/80">{cert.caption}</p>
        </m.div>
      )}
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} className="relative -mt-20 overflow-hidden pt-20">
      <div className="glow-hero pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-x relative grid items-start gap-12 pt-10 pb-20 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-14 lg:pb-24">
        {/* The h1 is the LCP element, so the text column is not animated in. */}
        <div>
          <h1 className="text-5xl font-extrabold sm:text-6xl lg:text-7xl lg:leading-[1.02]">
            {profile.name}
          </h1>
          <p className="mt-5 text-xl font-bold sm:text-2xl">
            <span className="marker">{profile.headline}</span>
          </p>
          <p className="mt-3 font-semibold text-accent-ink">{profile.subheadline}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-soft sm:text-lg">{profile.summary}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#projects" className="btn btn-lime">
              View projects
              <ArrowRight size={18} aria-hidden="true" className="nudge" />
            </a>
            <a href={profile.cvUrl} download={profile.cvFileName} className="btn btn-outline">
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <ul role="list" className="flex gap-3" aria-label="Profiles">
              <li>
                <ExternalLink href={contact.github} className={iconLink}>
                  <GithubIcon size={19} />
                  <span className="sr-only">GitHub</span>
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={contact.linkedin} className={iconLink}>
                  <LinkedinIcon size={19} />
                  <span className="sr-only">LinkedIn</span>
                </ExternalLink>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={iconLink}>
                  <Mail size={19} aria-hidden="true" />
                  <span className="sr-only">Email</span>
                </a>
              </li>
            </ul>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3 py-1.5 text-sm font-semibold text-soft shadow-sm">
              <span aria-hidden="true" className="relative flex size-2.5">
                <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
                <span className="relative size-2.5 rounded-full bg-accent ring-2 ring-accent-ink/30" />
              </span>
              {profile.location}
            </p>
          </div>
        </div>

        <Bento />
      </div>
    </section>
  )
}
