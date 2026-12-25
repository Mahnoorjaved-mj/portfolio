// Live accent colour picker support (temporary tool for choosing the final brand colour).
// From one picked colour it derives the shades the design needs and keeps text readable.

export const DEFAULT_ACCENT = '#4f46e5'
const STORAGE_KEY = 'accent-color'

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`
const mix = (rgb, target, amount) => rgb.map((v, i) => v + (target[i] - v) * amount)

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
const WHITE = [255, 255, 255]
const INK = [15, 17, 21]

function toHsl([r, g, b]) {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h / 6, s, l]
}

function fromHsl([h, s, l]) {
  if (s === 0) return [l * 255, l * 255, l * 255]
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  const channel = (t) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  return [channel(h + 1 / 3), channel(h), channel(h - 1 / 3)].map((v) => v * 255)
}

/** Lowers lightness (keeping hue and saturation) until the colour reaches 4.5:1 against white. */
function readableShade(rgb) {
  const [h, s, l] = toHsl(rgb)
  let shade = rgb
  for (let lightness = l; lightness > 0.05 && contrast(shade, WHITE) < 4.5; lightness -= 0.02) {
    shade = fromHsl([h, s, lightness])
  }
  return shade
}

/** Applies a picked colour to the whole site through CSS custom properties. */
export function applyAccent(hex) {
  const rgb = toRgb(hex)
  const ink = readableShade(rgb)
  // Light colours keep their exact shade on buttons with dark text; dark colours get white text.
  const isLight = contrast(rgb, INK) >= contrast(rgb, WHITE)
  const [h, s] = toHsl(rgb)
  const root = document.documentElement.style
  root.setProperty('--color-accent', hex)
  root.setProperty('--color-accent-ink', toHex(ink))
  root.setProperty('--color-accent-deep', toHex(mix(ink, [0, 0, 0], 0.2)))
  root.setProperty('--color-accent-tint', toHex(mix(rgb, WHITE, 0.85)))
  root.setProperty('--color-button', isLight ? hex : toHex(ink))
  root.setProperty(
    '--color-button-hover',
    toHex(isLight ? mix(rgb, [0, 0, 0], 0.08) : mix(ink, [0, 0, 0], 0.2)),
  )
  root.setProperty('--color-on-button', isLight ? toHex(fromHsl([h, Math.min(s, 0.6), 0.14])) : '#ffffff')
}

export function clearAccent() {
  const root = document.documentElement.style
  for (const name of [
    '--color-accent',
    '--color-accent-ink',
    '--color-accent-deep',
    '--color-accent-tint',
    '--color-button',
    '--color-button-hover',
    '--color-on-button',
  ]) {
    root.removeProperty(name)
  }
}

export function readStoredAccent() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return /^#[0-9a-f]{6}$/i.test(value ?? '') ? value : null
  } catch {
    return null
  }
}

export function storeAccent(hex) {
  try {
    if (hex) localStorage.setItem(STORAGE_KEY, hex)
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage blocked: the colour still applies for this visit.
  }
}
