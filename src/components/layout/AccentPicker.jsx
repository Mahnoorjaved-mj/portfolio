import { RotateCcw } from 'lucide-react'
import { useEffect, useSyncExternalStore } from 'react'
import { applyAccent, clearAccent, DEFAULT_ACCENT, readStoredAccent, storeAccent } from '../../lib/accent.js'

// Tiny external store: the picked colour lives in memory and localStorage.
let current = null
const listeners = new Set()
const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const getSnapshot = () => current ?? readStoredAccent() ?? DEFAULT_ACCENT
const getServerSnapshot = () => DEFAULT_ACCENT
const setAccent = (hex) => {
  current = hex
  storeAccent(hex === DEFAULT_ACCENT ? null : hex)
  listeners.forEach((listener) => listener())
}

/**
 * Temporary colour wheel for trying accent colours live. The chosen hex is shown so it can be
 * shared; remove this component once the final colour is set in styles/index.css.
 */
export default function AccentPicker() {
  // Server renders the default; the stored colour takes over right after hydration.
  const color = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Keep the page's CSS variables in sync with the picked colour.
  useEffect(() => {
    if (color === DEFAULT_ACCENT) clearAccent()
    else applyAccent(color)
  }, [color])

  const pick = (event) => setAccent(event.target.value)

  return (
    <div className="flex items-center gap-1.5 rounded-xl bg-panel py-1 pr-1 pl-2">
      <label className="flex cursor-pointer items-center gap-2">
        <span className="sr-only">Accent colour</span>
        <input
          type="color"
          value={color}
          onInput={pick}
          onChange={pick}
          className="size-7 cursor-pointer rounded-md border-0 bg-transparent p-0"
        />
        <span className="font-mono text-xs font-semibold text-soft uppercase" aria-live="polite">
          {color}
        </span>
      </label>
      <button
        type="button"
        onClick={() => setAccent(DEFAULT_ACCENT)}
        className="inline-flex size-8 items-center justify-center rounded-lg text-soft hover:bg-white hover:text-ink"
      >
        <RotateCcw size={15} aria-hidden="true" />
        <span className="sr-only">Reset accent colour</span>
      </button>
    </div>
  )
}
