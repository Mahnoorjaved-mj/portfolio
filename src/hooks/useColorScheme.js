import { useCallback, useEffect } from 'react'

const KEY = 'color-scheme'
const meta = () => document.querySelector('meta[name="color-scheme"]')
const systemScheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

function readStored() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

function apply(stored) {
  meta().content = stored ?? 'light dark'
}

/**
 * Two-state light/dark toggle on top of the system preference.
 * - No stored value: follow the OS.
 * - Toggling picks the opposite of what is currently shown. If that equals the
 *   OS preference the override is cleared, otherwise it is stored.
 * The visible icon/label are switched purely in CSS (see ThemeToggle).
 */
export function useColorScheme() {
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY || e.key === null) apply(readStored())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return useCallback(() => {
    const current = meta().content === 'light' || meta().content === 'dark' ? meta().content : systemScheme()
    const target = current === 'dark' ? 'light' : 'dark'
    const stored = target === systemScheme() ? null : target
    try {
      if (stored) localStorage.setItem(KEY, stored)
      else localStorage.removeItem(KEY)
    } catch {
      // Storage blocked: still switch for this visit.
    }
    apply(stored)
  }, [])
}
