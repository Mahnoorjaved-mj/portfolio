import { Menu, X } from 'lucide-react'
import { useRef } from 'react'
import { nav, profile } from '../../data/content.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'

const SECTION_IDS = ['top', ...nav.map((item) => item.id)]
const MENU_ID = 'mobile-menu'

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5 rounded-lg font-display font-semibold">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-lg bg-accent text-sm font-bold text-on-accent shadow-sm"
      >
        {profile.initials}
      </span>
      <span className="text-[0.95rem] tracking-tight transition-colors group-hover:text-accent">
        {profile.name}
      </span>
    </a>
  )
}

export default function Header() {
  const active = useActiveSection(SECTION_IDS)
  const menuRef = useRef(null)
  const current = (id) => (active === id ? 'true' : undefined)

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="flex items-center gap-2">
          {/* Wide screens: inline links with an underline that grows on hover */}
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={current(item.id)}
                  className="group relative block rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-ink aria-[current=true]:text-accent"
                >
                  {item.label}
                  {/* Border (not background) so the indicator survives forced-colors mode */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-px origin-left border-b-2 border-accent transition-transform duration-300 motion-reduce:transition-none ${
                      active === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Narrow screens: native popover (Esc and click outside close it) */}
          <button
            type="button"
            popoverTarget={MENU_ID}
            aria-controls={MENU_ID}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface md:hidden"
          >
            <Menu size={18} aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </button>
          <div
            id={MENU_ID}
            ref={menuRef}
            popover="auto"
            className="fixed inset-auto top-[4.5rem] right-4 m-0 w-[min(18rem,calc(100dvw-2rem))] rounded-2xl border border-line bg-surface p-2 text-ink shadow-xl backdrop:bg-slate-900/20 md:hidden"
          >
            <div className="flex items-center justify-between px-3 py-2">
              <span className="eyebrow">Navigate</span>
              <button
                type="button"
                popoverTarget={MENU_ID}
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
                    aria-current={current(item.id)}
                    onClick={() => menuRef.current?.hidePopover?.()}
                    className="flex min-h-11 items-center rounded-lg border-s-2 border-transparent px-3 text-base font-medium hover:bg-surface-2 aria-[current=true]:border-accent aria-[current=true]:font-semibold aria-[current=true]:text-accent"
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
