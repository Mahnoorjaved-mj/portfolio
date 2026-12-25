import { useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/content.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import ThemeToggle from './ThemeToggle.jsx'

const sectionIds = ['top', ...nav.map((n) => n.id)]

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5 rounded-lg font-display font-semibold">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-lg bg-accent text-sm font-bold text-on-accent"
      >
        {profile.initials}
      </span>
      <span className="text-[0.95rem] tracking-tight group-hover:text-accent">{profile.name}</span>
    </a>
  )
}

export default function Navbar() {
  const active = useActiveSection(sectionIds)
  const menuRef = useRef(null)

  const linkClass = (id) =>
    `relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${
      active === id ? 'text-accent' : 'text-muted'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="flex items-center gap-2">
          {/* Wide screens: inline links */}
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={linkClass(item.id)}
                >
                  {item.label}
                  {active === item.id && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          {/* Narrow screens: native popover menu (Esc / click outside close it) */}
          <button
            type="button"
            popoverTarget="mobile-menu"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface md:hidden"
          >
            <Menu size={18} aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </button>
          <div
            id="mobile-menu"
            ref={menuRef}
            popover="auto"
            className="fixed inset-auto top-[4.5rem] right-4 m-0 w-[min(18rem,calc(100dvw-2rem))] rounded-2xl border border-line bg-surface p-2 text-ink shadow-xl backdrop:bg-black/20 md:hidden"
          >
            <div className="flex items-center justify-between px-3 py-2">
              <span className="eyebrow">Navigate</span>
              <button
                type="button"
                popoverTarget="mobile-menu"
                popoverTargetAction="hide"
                className="inline-flex size-9 items-center justify-center rounded-lg hover:text-accent"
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
                    aria-current={active === item.id ? 'true' : undefined}
                    onClick={() => menuRef.current?.hidePopover?.()}
                    className={`flex min-h-11 items-center rounded-lg px-3 text-base font-medium hover:bg-surface-2 ${
                      active === item.id ? 'text-accent' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  )
}
