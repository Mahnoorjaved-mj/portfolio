import { Menu, X } from 'lucide-react'
import { useRef } from 'react'
import { nav, profile } from '../../data/content.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'

const SECTION_IDS = ['top', ...nav.map((item) => item.id)]
const MENU_ID = 'mobile-menu'
const links = nav.filter((item) => item.id !== 'contact')

export default function Header() {
  const active = useActiveSection(SECTION_IDS)
  const menuRef = useRef(null)
  const current = (id) => (active === id ? 'true' : undefined)

  return (
    <header className="sticky top-3 z-40 px-3 sm:top-4">
      {/* Floating pill bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-line bg-white/85 py-2 pr-2 pl-3 shadow-[var(--shadow-card)] backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2.5 rounded-full font-bold no-underline">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full bg-accent text-sm font-extrabold text-on-accent"
          >
            {profile.initials}
          </span>
          <span className="tracking-tight">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1">
          <ul className="flex items-center gap-1 max-md:hidden">
            {links.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={current(item.id)}
                  className="block rounded-full px-4 py-2 text-sm font-semibold text-soft no-underline transition-colors hover:bg-accent-tint hover:text-ink aria-[current=true]:bg-accent-soft aria-[current=true]:text-on-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" aria-current={current('contact')} className="btn btn-lime btn-sm ml-1">
                Contact
              </a>
            </li>
          </ul>

          {/* Narrow screens: native popover (Esc and click outside close it) */}
          <button
            type="button"
            popoverTarget={MENU_ID}
            aria-controls={MENU_ID}
            className="inline-flex size-11 items-center justify-center rounded-full bg-accent-tint md:hidden"
          >
            <Menu size={20} aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </button>
          <div
            id={MENU_ID}
            ref={menuRef}
            popover="auto"
            className="fixed inset-auto top-20 right-4 m-0 w-[min(18rem,calc(100dvw-2rem))] rounded-3xl border border-line bg-white p-2 text-ink shadow-[var(--shadow-lift)] backdrop:bg-black/20 md:hidden"
          >
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm font-semibold text-mute">Menu</span>
              <button
                type="button"
                popoverTarget={MENU_ID}
                popoverTargetAction="hide"
                className="inline-flex size-10 items-center justify-center rounded-full hover:bg-accent-tint"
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
                    className="flex min-h-11 items-center rounded-2xl border-s-4 border-transparent px-3 font-semibold text-soft no-underline hover:bg-accent-tint aria-[current=true]:border-accent aria-[current=true]:text-ink"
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
