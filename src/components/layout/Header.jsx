import { Menu, X } from 'lucide-react'
import { useRef } from 'react'
import { contact, nav, profile } from '../../data/content.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import { GithubIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import AccentPicker from './AccentPicker.jsx'

const SECTION_IDS = ['top', ...nav.map((item) => item.id)]
const MENU_ID = 'mobile-menu'
const links = nav.filter((item) => item.id !== 'contact')

export default function Header() {
  const active = useActiveSection(SECTION_IDS)
  const menuRef = useRef(null)
  const current = (id) => (active === id ? 'true' : undefined)

  return (
    <header className="top">
      <div className="wrap">
        <a href="#top" className="brand">
          {profile.name}
        </a>

        <div className="flex items-center gap-3">
          <AccentPicker />
          <nav aria-label="Primary">
            {/* Wide screens */}
            <ul className="menu max-md:hidden">
              {links.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} aria-current={current(item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <ExternalLink href={contact.github} className="icon">
                  <GithubIcon size={20} />
                  <span className="sr-only">GitHub</span>
                </ExternalLink>
              </li>
              <li>
                <a href="#contact" aria-current={current('contact')} className="cta-link">
                  Contact
                </a>
              </li>
            </ul>

            {/* Narrow screens: native popover (Esc and click outside close it) */}
            <button
              type="button"
              popoverTarget={MENU_ID}
              aria-controls={MENU_ID}
              className="inline-flex size-11 items-center justify-center rounded-xl bg-panel md:hidden"
            >
              <Menu size={20} aria-hidden="true" />
              <span className="sr-only">Menu</span>
            </button>
            <div
              id={MENU_ID}
              ref={menuRef}
              popover="auto"
              className="fixed inset-auto top-[4.5rem] right-4 m-0 w-[min(18rem,calc(100dvw-2rem))] rounded-2xl bg-white p-2 text-ink shadow-[var(--shadow)] backdrop:bg-black/20 md:hidden"
            >
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-semibold text-mute">Menu</span>
                <button
                  type="button"
                  popoverTarget={MENU_ID}
                  popoverTargetAction="hide"
                  className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-panel"
                >
                  <X size={18} aria-hidden="true" />
                  <span className="sr-only">Close menu</span>
                </button>
              </div>
              <ul>
                {nav.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={current(item.id)}
                      onClick={() => menuRef.current?.hidePopover?.()}
                      className="flex min-h-11 items-center rounded-lg border-s-2 border-transparent px-3 font-semibold text-soft no-underline hover:bg-panel aria-[current=true]:border-accent aria-[current=true]:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
