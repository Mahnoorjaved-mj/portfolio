// Light/dark override on top of the OS preference.
// The FOUC-preventing part lives inline in index.html; keep the storage key in sync with it.

export const STORAGE_KEY = 'color-scheme'

// Browser UI colours (address bar etc.); match --color-bg in src/styles/index.css.
const THEME_COLOR = { light: '#fbf8f9', dark: '#0f0a10' }

const schemeMeta = () => document.querySelector('meta[name="color-scheme"]')

export const systemScheme = () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

export function readStoredScheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function storeScheme(value) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value)
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage blocked: the switch still applies for this visit.
  }
}

/** Reflects the override (or `null` = follow the OS) in <meta name="color-scheme"> and theme-color. */
export function applyScheme(stored) {
  schemeMeta().content = stored ?? 'light dark'
  // theme-color only understands media queries, so pin both entries while an override is active.
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    const ownScheme = meta.media.includes('dark') ? 'dark' : 'light'
    meta.content = THEME_COLOR[stored ?? ownScheme]
  }
}

/** The scheme currently on screen. */
export function renderedScheme() {
  const content = schemeMeta().content
  return content === 'light' || content === 'dark' ? content : systemScheme()
}

/**
 * Two-state toggle: switch to the opposite of what is shown. If that matches the OS
 * preference, the user is undoing their override, so clear it instead of pinning it.
 */
export function toggleScheme() {
  const target = renderedScheme() === 'dark' ? 'light' : 'dark'
  const stored = target === systemScheme() ? null : target
  storeScheme(stored)
  applyScheme(stored)
}
