import { useEffect } from 'react'
import { applyScheme, readStoredScheme, STORAGE_KEY, toggleScheme } from '../lib/colorScheme.js'

/** Keeps the colour-scheme override in sync (theme-color, other tabs) and returns the toggle action. */
export function useColorScheme() {
  useEffect(() => {
    applyScheme(readStoredScheme())

    const onStorage = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) applyScheme(readStoredScheme())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return toggleScheme
}
