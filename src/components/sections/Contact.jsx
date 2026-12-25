import { Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { contact } from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'

/** The email in large type with a "Copy email" button (falls back to selecting the text). */
function MailBox({ email }) {
  const mailRef = useRef(null)
  const timer = useRef(null)
  const [label, setLabel] = useState('Copy email')

  useEffect(() => () => clearTimeout(timer.current), [])

  const select = () => {
    const range = document.createRange()
    range.selectNodeContents(mailRef.current)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    setLabel('Selected, press Ctrl+C')
  }

  const copy = () => {
    if (!navigator.clipboard) return select()
    navigator.clipboard.writeText(email).then(() => {
      setLabel('Copied')
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setLabel('Copy email'), 1600)
    }, select)
  }

  return (
    <div className="mailbox">
      <code ref={mailRef}>{email}</code>
      <button type="button" className="copy" onClick={copy}>
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="sec">
      <div className="wrap">
        <Reveal className="cta">
          <div>
            <h2 className="h">Get in touch</h2>
            <p>{contact.intro}</p>
          </div>
          <div>
            <MailBox email={contact.email} />
            <div className="links">
              <a href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                Send an email
              </a>
              <ExternalLink href={contact.linkedin}>
                <LinkedinIcon size={18} />
                LinkedIn
              </ExternalLink>
              <ExternalLink href={contact.github}>
                <GithubIcon size={18} />
                GitHub
              </ExternalLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
