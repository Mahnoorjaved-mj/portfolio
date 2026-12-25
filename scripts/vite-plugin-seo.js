import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

/**
 * Build-time SEO and hardening for the single-page portfolio:
 * - replaces __SITE_URL__ in index.html (Open Graph needs absolute URLs)
 * - injects JSON-LD structured data (WebSite, ProfilePage, Person) and a canonical link
 * - emits robots.txt and sitemap.xml
 * - preloads the hero heading font (the LCP element)
 * - fails the build if an inline script's hash is missing from the CSP in vercel.json
 *
 * @param {{ siteUrl: string, content: typeof import('../src/data/content.js') }} options
 */
export default function seoPlugin({ siteUrl, content }) {
  const { profile, contact, education, skills, certifications, awards } = content
  const url = siteUrl ? `${siteUrl}/` : ''
  const id = (name) => `${url}#${name}`

  // Linked structured data: a ProfilePage about the Person, on the WebSite. All facts come from content.js.
  const person = {
    '@type': 'Person',
    ...(url && { '@id': id('person'), url, image: `${siteUrl}/og-image.png` }),
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.summary,
    email: `mailto:${contact.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
    affiliation: education.map((entry) => ({ '@type': 'CollegeOrUniversity', name: entry.school })),
    knowsAbout: skills.groups.flatMap((group) => group.items),
    award: awards.map((a) => `${a.title} (${a.date})`),
    hasCredential: certifications.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.title,
      credentialCategory: 'certificate',
      recognizedBy: { '@type': 'Organization', name: 'Microsoft' },
      ...(c.verifyUrl && { url: c.verifyUrl }),
    })),
    sameAs: [contact.linkedin, contact.github],
  }
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': url
      ? [
          {
            '@type': 'WebSite',
            '@id': id('website'),
            url,
            name: profile.name,
            inLanguage: 'en',
            publisher: { '@id': id('person') },
          },
          {
            '@type': 'ProfilePage',
            '@id': id('profile'),
            url,
            name: `${profile.name} | ${profile.headline}`,
            inLanguage: 'en',
            isPartOf: { '@id': id('website') },
            mainEntity: { '@id': id('person') },
            dateModified: new Date().toISOString(),
          },
          person,
        ]
      : [person],
  }

  let isBuild = false

  return [
    {
      name: 'portfolio-seo',
      configResolved(config) {
        isBuild = config.command === 'build' && !config.build.ssr
      },
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          checkInlineScriptHashes(html, isBuild)

          let out = html.replaceAll('__SITE_URL__', siteUrl)
          // A relative og:url is invalid; omit it until the site URL is known.
          if (!url) out = out.replace(/\s*<meta property="og:url"[^>]*>/, '')

          const tags = [
            {
              tag: 'script',
              attrs: { type: 'application/ld+json' },
              children: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
              injectTo: 'head',
            },
          ]
          if (url) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' })
          return { html: out, tags }
        },
      },
      generateBundle() {
        if (!isBuild) return
        const robots = ['User-agent: *', 'Allow: /', ...(url ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : [])]
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` })
        if (url) {
          const lastmod = new Date().toISOString().slice(0, 10)
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: [
              '<?xml version="1.0" encoding="UTF-8"?>',
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
              `  <url><loc>${url}</loc><lastmod>${lastmod}</lastmod></url>`,
              '</urlset>',
              '',
            ].join('\n'),
          })
        }
      },
    },
    {
      // Runs after Vite has hashed the assets, so the font file name is known.
      name: 'portfolio-font-preload',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler(_html, ctx) {
          const font = Object.keys(ctx.bundle ?? {}).find((file) =>
            /plus-jakarta-sans-latin-wght-normal.*\.woff2$/.test(file),
          )
          if (!font) return []
          return [
            {
              tag: 'link',
              attrs: { rel: 'preload', href: `/${font}`, as: 'font', type: 'font/woff2', crossorigin: '' },
              injectTo: 'head-prepend',
            },
          ]
        },
      },
    },
  ]
}

/** Every classic inline <script> must be allow-listed by hash in the CSP, or the browser blocks it. */
function checkInlineScriptHashes(html, failOnMismatch) {
  const csp = readCsp()
  if (!csp) return
  const inlineScripts = [
    ...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g),
  ]
  for (const [, body] of inlineScripts) {
    const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`
    if (!csp.includes(hash)) {
      const message = `[portfolio-seo] Inline script in index.html is not allowed by the CSP in vercel.json. Add ${hash} to script-src.`
      if (failOnMismatch) throw new Error(message)
      console.warn(message)
    }
  }
}

function readCsp() {
  try {
    const { headers = [] } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
    return headers
      .flatMap((rule) => rule.headers)
      .find((header) => header.key.toLowerCase() === 'content-security-policy')?.value
  } catch {
    return undefined
  }
}
