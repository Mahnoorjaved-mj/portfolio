import { m } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import {
  awards,
  certifications,
  contact,
  education,
  highlights,
  profile,
  projects,
} from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import ProjectVisual from '../ui/ProjectVisual.jsx'

// Screens in the 3D stack: back, middle, front.
const STACK = ['StockSense', 'MarketLens', 'SellThru']
  .map((name) => projects.find((p) => p.name === name))
  .filter(Boolean)

// Frames rise into place one after another (same markup on server and client;
// reduced-motion users get the final state from the data-motion-fade rule).
const rise = (delay) => ({
  'data-motion-fade': '',
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] },
})

function Stage() {
  const { heroCallout } = profile
  return (
    <div className="stage" aria-hidden="true">
      <div className="rig">
        {/* Outer element holds the CSS 3D position; the inner one animates, so the two transforms never clash. */}
        {STACK.map((project, i) => (
          <div key={project.name} className={`layer w${i + 1}`}>
            <m.div {...rise(i * 0.08)}>
              <ProjectVisual project={project} eager sizes="(max-width: 900px) 90vw, 520px" />
            </m.div>
          </div>
        ))}
        <div className="callout">
          <m.div {...rise(0.3)}>
            <b>{heroCallout.title}</b>
            {heroCallout.text}
          </m.div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <>
      <section id="top" tabIndex={-1} className="hero">
        <div className="wrap">
          {/* The h1 is the LCP element, so the text column is not animated in. */}
          <div>
            <span className="pill-tag">
              <MapPin size={15} aria-hidden="true" />
              {profile.location}
            </span>
            <h1 className="h">{profile.name}</h1>
            <p className="role">{profile.headline}</p>
            <p className="lede">{profile.summary}</p>

            <div className="row">
              <a href="#projects" className="btn go">
                View projects
                <ArrowRight size={17} aria-hidden="true" className="nudge" />
              </a>
              <a href={profile.cvUrl} download={profile.cvFileName} className="btn line">
                <Download size={17} aria-hidden="true" />
                Download CV
              </a>
            </div>

            <ul role="list" className="social" aria-label="Profiles">
              <li>
                <ExternalLink href={contact.github}>
                  <GithubIcon size={18} />
                  GitHub
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={contact.linkedin}>
                  <LinkedinIcon size={18} />
                  LinkedIn
                </ExternalLink>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Mail size={18} aria-hidden="true" />
                  Email
                </a>
              </li>
            </ul>

            <dl className="stats">
              {highlights.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <b>{item.value}</b>
                    <span>{item.caption}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Stage />
        </div>
      </section>

      {/* Credentials strip */}
      <div className="strip">
        <div className="wrap">
          <p>Credentials</p>
          <ul role="list">
            {education.map((e) => (
              <li key={e.school}>
                {e.school}
                <small>{e.degree}</small>
              </li>
            ))}
            {certifications.map((c) => (
              <li key={c.title}>
                Microsoft
                <small>{c.title}</small>
              </li>
            ))}
            {awards.map((a) => (
              <li key={a.title}>
                Chancellor's Award
                <small>{a.date}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
