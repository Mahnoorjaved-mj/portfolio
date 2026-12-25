import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { imagetools } from 'vite-imagetools'
import seoPlugin from './scripts/vite-plugin-seo.js'
import * as content from './src/data/content.js'

// Site-wide response headers from vercel.json, reused by `npm run preview` so the
// production CSP and security headers can be tested locally.
const vercelHeaders = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')).headers
const globalHeaders = Object.fromEntries(
  vercelHeaders.find((rule) => rule.source === '/(.*)').headers.map(({ key, value }) => [key, value]),
)

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // VITE_SITE_URL (optional override) wins, then `site.url` from content.js.
  const siteUrl = (env.VITE_SITE_URL || content.site.url || '').replace(/\/+$/, '')

  return {
    plugins: [react(), tailwindcss(), imagetools(), seoPlugin({ siteUrl, content })],
    preview: { headers: globalHeaders },
  }
})
