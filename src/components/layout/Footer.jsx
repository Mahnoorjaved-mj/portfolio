import { contact, profile } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-mute sm:flex-row">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name} ·{' '}
          {profile.location}
        </p>
        <nav aria-label="Footer" className="flex gap-5 font-semibold">
          <ExternalLink href={contact.github} className="text-soft no-underline hover:text-ink">
            GitHub
          </ExternalLink>
          <ExternalLink href={contact.linkedin} className="text-soft no-underline hover:text-ink">
            LinkedIn
          </ExternalLink>
          <a href="#top" className="text-soft no-underline hover:text-ink">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  )
}
