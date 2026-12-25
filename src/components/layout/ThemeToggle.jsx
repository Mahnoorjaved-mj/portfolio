import { Moon, Sun } from 'lucide-react'
import { useColorScheme } from '../../hooks/useColorScheme.js'

export default function ThemeToggle() {
  const toggle = useColorScheme()
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
    >
      {/* Both states are in the markup; CSS shows the one matching the rendered theme. */}
      <span className="contents dark:hidden">
        <Moon size={18} aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:contents">
        <Sun size={18} aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  )
}
