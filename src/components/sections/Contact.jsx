import { Check, Copy, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { contact } from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'

/** Copies the email address; falls back to selecting it when the clipboard API is unavailable. */
function CopyEmail({ email, targetRef }) {
  const timer = useRef(null)
  const [copied, setCopied] = useState(false)
  const [label, setLabel] = useState('Copy email')

  useEffect(() => () => clearTimeout(timer.current), [])

  const select = () => {
    const range = document.createRange()
    range.selectNodeContents(targetRef.current)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    setLabel('Selected, press Ctrl+C')
  }

  const copy = () => {
    if (!navigator.clipboard) return select()
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true)
      setLabel('Copied')
      clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        setCopied(false)
        setLabel('Copy email')
      }, 1600)
    }, select)
  }

  return (
    <button type="button" onClick={copy} className="btn btn-outline">
      {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">{label}</span>
    </button>
  )
}

const iconLink =
  'inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink no-underline transition-colors hover:border-accent hover:bg-accent-soft'

export default function Contact() {
  const emailRef = useRef(null)
  return (
    <section id="contact" tabIndex={-1} className="band py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-accent-soft via-accent-tint to-white px-6 py-14 text-center shadow-[var(--shadow-card)] sm:px-12 sm:py-20">
          {/* Lime glow in the corners */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-accent/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 size-64 rounded-full bg-accent/25 blur-3xl"
          />

          <div className="relative">
            <span className="chip bg-white">Contact</span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">Get in touch</h2>
            <p className="mx-auto mt-4 max-w-xl text-soft sm:text-lg">{contact.intro}</p>

            <p
              ref={emailRef}
              className="mt-8 text-xl font-extrabold tracking-tight break-all select-all sm:text-3xl"
            >
              {contact.email}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`mailto:${contact.email}`} className="btn btn-lime">
                <Mail size={18} aria-hidden="true" />
                Send an email
              </a>
              <CopyEmail email={contact.email} targetRef={emailRef} />
            </div>

            <ul role="list" className="mt-8 flex justify-center gap-3" aria-label="Profiles">
              <li>
                <ExternalLink href={contact.linkedin} className={iconLink}>
                  <LinkedinIcon size={19} />
                  <span className="sr-only">LinkedIn</span>
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={contact.github} className={iconLink}>
                  <GithubIcon size={19} />
                  <span className="sr-only">GitHub</span>
                </ExternalLink>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
