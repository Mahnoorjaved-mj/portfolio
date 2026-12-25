// Static prerender: renders <App /> to HTML at build time and injects it into dist/index.html,
// so content (and the LCP heading) is in the first response instead of waiting for JavaScript.
// Run by `npm run build` after the client and SSR builds.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const indexPath = `${root}dist/index.html`
const ssrDir = `${root}dist-ssr`
const PLACEHOLDER = '<!--app-html-->'

const { render } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href)
const template = await readFile(indexPath, 'utf8')

if (!template.includes(PLACEHOLDER)) {
  throw new Error(`[prerender] ${PLACEHOLDER} not found in dist/index.html`)
}

await writeFile(indexPath, template.replace(PLACEHOLDER, render()))
await rm(ssrDir, { recursive: true, force: true })
console.log('[prerender] dist/index.html prerendered')
