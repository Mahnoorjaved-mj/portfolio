import { ArrowUp } from 'lucide-react'
import { contact, profile } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}. Built with React
          &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <ExternalLink href={contact.github} className="hover:text-accent">
            GitHub
          </ExternalLink>
          <ExternalLink href={contact.linkedin} className="hover:text-accent">
            LinkedIn
          </ExternalLink>
          <a href="#top" className="inline-flex items-center gap-1 hover:text-accent">
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
