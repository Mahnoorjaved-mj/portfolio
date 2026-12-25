import { contact, profile } from '../../data/content.js'
import ExternalLink from '../ui/ExternalLink.jsx'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name} ·{' '}
          {profile.headline}, {profile.location}
        </p>
        <nav aria-label="Footer">
          <ExternalLink href={contact.github}>GitHub</ExternalLink>
          <ExternalLink href={contact.linkedin}>LinkedIn</ExternalLink>
          <a href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  )
}
